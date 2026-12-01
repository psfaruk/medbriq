import { ok, fail, handleRouteError } from "@/lib/api";
import { getCurrentUser } from "@/lib/auth";
import { ROLES } from "@/lib/constants";
import { getStore } from "@/lib/data";
import { adminContentList } from "../../content/_lib/publications";

export const dynamic = "force-dynamic";

/** Verified-doctor queue for Health Library medical review. */
export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) return fail("Sign in required.", 401, "UNAUTHORIZED");
    if (user.role !== ROLES.DOCTOR || user.verificationStatus !== "VERIFIED") {
      return fail("Verified doctor access is required.", 403, "VERIFIED_DOCTOR_REQUIRED");
    }
    const doctor = await getStore().getDoctorByUserId(user.id);
    if (!doctor || doctor.verificationStatus !== "VERIFIED" || !doctor.regNumber?.trim()) {
      return fail("A verified doctor profile and registration number are required.", 403, "VERIFIED_DOCTOR_REQUIRED");
    }
    const items = (await adminContentList())
      .filter((item) => item.status === "MEDICAL_REVIEW")
      .map(({ key, title, category, editorReviewer, publishedAt, updatedAt }) => ({
        key, title, category, editorReviewer, publishedAt, updatedAt,
      }));
    return ok({
      items,
      reviewer: { name: doctor.name, registrationNumber: doctor.regNumber },
      notice: "Medical review is an independent professional decision. Read the referenced sources and record only reviews you personally completed.",
    });
  } catch (error) {
    return handleRouteError(error);
  }
}
