import { z } from "zod";
import { getStore, storeKind } from "@/lib/data";
import { fsListChambers } from "@/app/api/v2/_lib/firestore-v2";
import { FeeModuleUnavailableError } from "@/lib/data/types";
import { db } from "@/lib/db";
import { fail, handleRouteError, ok } from "@/lib/api";
import { cached, publicCacheHeaders } from "@/lib/cache";
import { CURRENCY, type VerificationStatus } from "@/lib/constants";
import { getSlotsForDate } from "@/lib/slots";
import { addDays, dhakaDateString, formatDateLabel } from "@/lib/time";
import type { DoctorDetail } from "@/lib/types";

export const dynamic = "force-dynamic";

/**
 * GET /api/v1/doctors/[slug] — public doctor profile detail.
 * REJECTED / MORE_INFO profiles are hidden from the public API (404).
 */

const HIDDEN_STATUSES = ["REJECTED", "MORE_INFO"];

const slugSchema = z.string().trim().min(1).max(120);

/**
 * First Dhaka-local date (today..+13) with a bookable slot.
 * Same N+1 MVP tradeoff as the list route (see src/app/api/v1/doctors/route.ts):
 * fine for one profile per request; move to a precomputed cache at scale.
 */
async function computeNextAvailableLabel(
  doctorId: string
): Promise<string | null> {
  let dateStr = dhakaDateString();
  for (let offset = 0; offset < 14; offset++) {
    const slots = await getSlotsForDate(doctorId, dateStr);
    if (slots.some((slot) => !slot.taken && !slot.past)) {
      if (offset === 0) return "Today";
      if (offset === 1) return "Tomorrow";
      return formatDateLabel(dateStr);
    }
    dateStr = addDays(dateStr, 1);
  }
  return null;
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const parsedSlug = slugSchema.safeParse(slug);
    if (!parsedSlug.success) {
      return fail("Doctor not found", 404, "NOT_FOUND");
    }

    const store = getStore();
    // Whole-response cache per slug: detail assembly (rules + fees +
    // next-available N+1 + chambers) is dozens of reads — cache 60s.
    const detail = await cached(`v1:doctor:${slug}`, 60_000, async () => {
    const row = await store.getDoctorBySlug(parsedSlug.data);

    if (!row || HIDDEN_STATUSES.includes(row.verificationStatus)) {
      return null;
    }

    // Active weekly rules, sorted by day then start time (contract order).
    const rules = await store.listAvailabilityRules(row.id);

    // Doctor-wise fee structure (docs/FEE_SYSTEM.md). The fee module is
    // gated per store (data-residency gate) — fall back to null there and
    // let the UI render the legacy single-fee display.
    let feeStructure: DoctorDetail["feeStructure"] = null;
    try {
      const settings = await store.getFeeSettings(row.id);
      feeStructure = {
        newPatientFee: settings.newPatientFee,
        returningPatientFee: settings.returningPatientFee,
        returningValidityValue: settings.returningValidityValue,
        returningValidityUnit: settings.returningValidityUnit as "DAYS" | "MONTHS",
        followUpEnabled: settings.followUpEnabled,
        followUpFee: settings.followUpFee,
        followUpValidityValue: settings.followUpValidityValue,
        followUpValidityUnit: settings.followUpValidityUnit as "DAYS" | "MONTHS",
        version: settings.version,
        updatedAt: settings.updatedAt,
      };
    } catch (err) {
      if (!(err instanceof FeeModuleUnavailableError)) throw err;
    }

    const ratingCount = row.reviewRatings.length;
    const ratingAvg =
      ratingCount > 0
        ? Math.round(
            (row.reviewRatings.reduce((sum, rating) => sum + rating, 0) /
              ratingCount) *
              10
          ) / 10
        : null;

    const detail: DoctorDetail = {
      id: row.id,
      slug: row.slug,
      name: row.name,
      photoUrl: row.photoUrl,
      city: row.city,
      verificationStatus: row.verificationStatus as VerificationStatus,
      experienceYears: row.experienceYears,
      consultationFee: row.consultationFee,
      currency: CURRENCY.BDT,
      supportsVideo: row.supportsVideo,
      requiresApproval: row.requiresApproval,
      specialties: row.specialties.map((s) => ({
        name: s.name,
        slug: s.slug,
      })),
      hospitalName: row.hospital?.name ?? null,
      languages: (row.languages ?? "")
        .split(",")
        .map((code) => code.trim())
        .filter(Boolean),
      ratingAvg,
      ratingCount,
      nextAvailableLabel: await computeNextAvailableLabel(row.id),
      bio: row.bio,
      followUpFee: row.followUpFee,
      videoConsultFee: row.videoConsultFee,
      regNumber: row.regNumber,
      chamberAddress: row.chamberAddress,
      verifiedAt: row.verifiedAt,
      country: row.country,
      feeStructure,
      hospital: row.hospital
        ? {
            name: row.hospital.name,
            slug: row.hospital.slug,
            city: row.hospital.city,
            address: row.hospital.address,
          }
        : null,
      weeklySchedule: rules
        .filter((rule) => rule.isActive)
        .map((rule) => ({
          dayOfWeek: rule.dayOfWeek,
          startMinute: rule.startMinute,
          endMinute: rule.endMinute,
        })),
      // Active practice locations (Chamber model, master prompt §3.17).
      // Read from Firestore `chambers` collection when on Firestore, or Prisma
      // `db.chamber` locally, so doctors' managed chambers appear on both.
      chambers:
        storeKind() !== "prisma"
          ? await fsListChambers(row.id)
              .then((rows) =>
                rows
                  .filter((c) => c.isActive)
                  .map((c) => ({
                    id: c.id,
                    name: c.name,
                    address: c.address,
                    city: c.city,
                    area: c.area,
                    phone: c.phone,
                  }))
              )
              .catch(() => [])
          : await db.chamber
              .findMany({
                where: { doctorId: row.id, isActive: true },
                orderBy: { createdAt: "asc" },
              })
              .then((rows) =>
                rows.map((c) => ({
                  id: c.id,
                  name: c.name,
                  address: c.address,
                  city: c.city,
                  area: c.area,
                  phone: c.phone,
                }))
              )
              .catch(() => []),
    };

    return detail;
    });

    if (!detail) {
      return fail("Doctor not found", 404, "NOT_FOUND");
    }

    return ok(detail, { headers: publicCacheHeaders(60) });
  } catch (err) {
    return handleRouteError(err);
  }
}
