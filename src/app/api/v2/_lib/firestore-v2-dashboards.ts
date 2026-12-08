import { randomUUID } from "crypto";
import { getStore, storeKind } from "@/lib/data";
import { fsReadMeta, v2Fs, type V2HospitalProfileDto } from "./firestore-v2";

/**
 * Firestore backend handlers for /api/v2/hospital/* and /api/v2/admin/*
 * so hospital & admin dashboards run without 503 MODULE_DISABLED on Vercel +
 * Firestore deployments.
 */

function dhakaToday(): string {
  return new Date(Date.now() + 6 * 3600_000).toISOString().slice(0, 10);
}

function dhakaDayBoundsIso(dateStr: string): { startIso: string; endIso: string } {
  const start = new Date(`${dateStr}T00:00:00+06:00`);
  const end = new Date(start.getTime() + 24 * 3600_000);
  return { startIso: start.toISOString(), endIso: end.toISOString() };
}

export async function fsHospitalOverview(hospital: V2HospitalProfileDto) {
  const fs = v2Fs();
  const [branchesSnap, deptsSnap, allDoctors] = await Promise.all([
    fs.collection("hospital_branches").where("hospitalId", "==", hospital.id).get(),
    fs.collection("hospital_departments").where("hospitalId", "==", hospital.id).get(),
    getStore().listDoctors({}),
  ]);
  const doctors = allDoctors.filter((d) => d.hospitalId === hospital.id);
  const apptsByDoctor = await Promise.all(
    doctors.map((d) => getStore().listAppointmentsByDoctor(d.id))
  );
  const appts = apptsByDoctor
    .flat()
    .sort((a, b) => b.slotStart.localeCompare(a.slotStart));

  const { startIso, endIso } = dhakaDayBoundsIso(dhakaToday());
  const todaysAppointments = appts.filter(
    (a) =>
      a.slotStart >= startIso &&
      a.slotStart < endIso &&
      ["PENDING_APPROVAL", "CONFIRMED", "COMPLETED"].includes(a.status)
  ).length;

  return {
    hospital: {
      id: hospital.id,
      name: hospital.name,
      slug: hospital.slug,
      city: hospital.city,
      verificationStatus: hospital.verificationStatus,
    },
    stats: {
      branchCount: branchesSnap.size,
      departmentCount: deptsSnap.size,
      doctorCount: doctors.length,
      verifiedDoctors: doctors.filter((d) => d.verificationStatus === "VERIFIED")
        .length,
      pendingDoctors: doctors.filter((d) =>
        ["PENDING", "UNDER_REVIEW", "MORE_INFO"].includes(d.verificationStatus)
      ).length,
      todaysAppointments,
      totalAppointments: appts.length,
      pendingApprovals: appts.filter((a) => a.status === "PENDING_APPROVAL")
        .length,
      completedAppointments: appts.filter((a) => a.status === "COMPLETED")
        .length,
    },
    recentAppointments: appts.slice(0, 8).map((a) => ({
      id: a.id,
      referenceCode: a.referenceCode,
      patientName: a.patientName,
      doctorName: a.doctor.name,
      chamberName: a.chamberName ?? null,
      status: a.status,
      paymentStatus: a.paymentStatus,
      slotStart: a.slotStart,
      fee: a.fee,
      currency: a.currency,
    })),
  };
}

export async function fsListBranches(hospitalId: string) {
  const snap = await v2Fs()
    .collection("hospital_branches")
    .where("hospitalId", "==", hospitalId)
    .get();
  return snap.docs
    .map((d) => {
      const data = d.data() as Record<string, unknown>;
      return {
        id: d.id,
        name: String(data.name ?? ""),
        address: String(data.address ?? ""),
        city: String(data.city ?? ""),
        phone: typeof data.phone === "string" ? data.phone : null,
        isMain: data.isMain === true,
        createdAt: String(data.createdAt ?? ""),
      };
    })
    .sort(
      (a, b) =>
        Number(b.isMain) - Number(a.isMain) ||
        a.createdAt.localeCompare(b.createdAt)
    );
}

export async function fsCreateBranch(
  hospitalId: string,
  input: {
    name: string;
    address: string;
    city: string;
    phone?: string;
    isMain?: boolean;
  }
) {
  const id = randomUUID();
  const createdAt = new Date().toISOString();
  const doc = {
    hospitalId,
    name: input.name,
    address: input.address,
    city: input.city,
    phone: input.phone ?? null,
    isMain: input.isMain ?? false,
    createdAt,
  };
  await v2Fs().collection("hospital_branches").doc(id).set(doc);
  return { id, ...doc };
}

export async function fsUpdateBranch(
  hospitalId: string,
  id: string,
  patch: Partial<{
    name: string;
    address: string;
    city: string;
    phone: string;
    isMain: boolean;
  }>
) {
  const ref = v2Fs().collection("hospital_branches").doc(id);
  const snap = await ref.get();
  if (!snap.exists) return null;
  const existing = snap.data() as Record<string, unknown>;
  if (existing.hospitalId !== hospitalId) return null;
  const updates: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(patch)) {
    if (v !== undefined) updates[k] = v;
  }
  if (Object.keys(updates).length > 0) await ref.update(updates);
  const merged = { ...existing, ...updates };
  return {
    id,
    name: String(merged.name ?? ""),
    address: String(merged.address ?? ""),
    city: String(merged.city ?? ""),
    phone: typeof merged.phone === "string" ? merged.phone : null,
    isMain: merged.isMain === true,
    createdAt: String(merged.createdAt ?? ""),
  };
}

export async function fsDeleteBranch(
  hospitalId: string,
  id: string
): Promise<"not_found" | "main_branch" | "deleted"> {
  const ref = v2Fs().collection("hospital_branches").doc(id);
  const snap = await ref.get();
  if (!snap.exists) return "not_found";
  const data = snap.data() as Record<string, unknown>;
  if (data.hospitalId !== hospitalId) return "not_found";
  if (data.isMain === true) return "main_branch";
  await ref.delete();
  return "deleted";
}

export async function fsListDepartments(hospitalId: string) {
  const snap = await v2Fs()
    .collection("hospital_departments")
    .where("hospitalId", "==", hospitalId)
    .get();
  return snap.docs
    .map((d) => {
      const data = d.data() as Record<string, unknown>;
      return {
        id: d.id,
        name: String(data.name ?? ""),
        about: typeof data.about === "string" ? data.about : null,
        createdAt: String(data.createdAt ?? ""),
      };
    })
    .sort((a, b) => a.name.localeCompare(b.name));
}

export async function fsCreateDepartment(
  hospitalId: string,
  input: { name: string; about?: string }
) {
  const id = randomUUID();
  const createdAt = new Date().toISOString();
  const doc = {
    hospitalId,
    name: input.name,
    about: input.about ?? null,
    createdAt,
  };
  await v2Fs().collection("hospital_departments").doc(id).set(doc);
  return { id, ...doc };
}

export async function fsUpdateDepartment(
  hospitalId: string,
  id: string,
  patch: Partial<{ name: string; about: string }>
) {
  const ref = v2Fs().collection("hospital_departments").doc(id);
  const snap = await ref.get();
  if (!snap.exists) return null;
  const existing = snap.data() as Record<string, unknown>;
  if (existing.hospitalId !== hospitalId) return null;
  const updates: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(patch)) {
    if (v !== undefined) updates[k] = v;
  }
  if (Object.keys(updates).length > 0) await ref.update(updates);
  const merged = { ...existing, ...updates };
  return {
    id,
    name: String(merged.name ?? ""),
    about: typeof merged.about === "string" ? merged.about : null,
    createdAt: String(merged.createdAt ?? ""),
  };
}

export async function fsDeleteDepartment(hospitalId: string, id: string) {
  const ref = v2Fs().collection("hospital_departments").doc(id);
  const snap = await ref.get();
  if (!snap.exists) return false;
  if ((snap.data() as Record<string, unknown>).hospitalId !== hospitalId) {
    return false;
  }
  await ref.delete();
  return true;
}

export async function fsHospitalDoctors(hospitalId: string) {
  const allDoctors = await getStore().listDoctors({ order: "createdAtDesc" });
  const doctors = allDoctors.filter((d) => d.hospitalId === hospitalId);
  const apptCounts = await Promise.all(
    doctors.map((d) =>
      getStore()
        .listAppointmentsByDoctor(d.id)
        .then((rows) => rows.length)
    )
  );
  return doctors.map((d, idx) => ({
    id: d.id,
    slug: d.slug,
    name: d.name,
    email: d.email,
    city: d.city,
    verificationStatus: d.verificationStatus,
    experienceYears: d.experienceYears,
    specialties: d.specialties.map((s) => s.name),
    appointmentCount: apptCounts[idx] ?? 0,
    reviewCount: d.reviewRatings.length,
  }));
}

export async function fsHospitalAppointments(
  hospitalId: string,
  status?: string
) {
  const allDoctors = await getStore().listDoctors({});
  const doctors = allDoctors.filter((d) => d.hospitalId === hospitalId);
  const apptsByDoc = await Promise.all(
    doctors.map((d) => getStore().listAppointmentsByDoctor(d.id))
  );
  return apptsByDoc
    .flat()
    .filter((a) => (status ? a.status === status : true))
    .sort((a, b) => b.slotStart.localeCompare(a.slotStart))
    .slice(0, 100)
    .map((a) => ({
      id: a.id,
      referenceCode: a.referenceCode,
      patientName: a.patientName,
      patientPhone: a.patientPhone,
      doctorName: a.doctor.name,
      chamberName: a.chamberName ?? null,
      status: a.status,
      paymentStatus: a.paymentStatus,
      patientType: a.patientType ?? null,
      slotStart: a.slotStart,
      slotEnd: a.slotEnd,
      fee: a.fee,
      currency: a.currency,
      createdAt: a.createdAt,
    }));
}

export async function fsHospitalRevenue(hospitalId: string) {
  const allDoctors = await getStore().listDoctors({});
  const doctors = allDoctors.filter((d) => d.hospitalId === hospitalId);
  const [commissionStr, apptsByDoc] = await Promise.all([
    getStore().getPlatformSetting("commissionPercent"),
    Promise.all(doctors.map((d) => getStore().listAppointmentsByDoctor(d.id))),
  ]);
  const commissionPercent = Number(commissionStr ?? "10");
  const completed = apptsByDoc
    .flat()
    .filter((a) => a.status === "COMPLETED")
    .sort((a, b) => b.slotStart.localeCompare(a.slotStart));

  const gross = completed.reduce((sum, a) => sum + a.fee, 0);
  const commission = Math.round((gross * commissionPercent) / 100);
  const byMonth = new Map<
    string,
    { month: string; revenue: number; visits: number }
  >();
  for (const a of completed) {
    const month = a.slotStart.slice(0, 7);
    const entry = byMonth.get(month) ?? { month, revenue: 0, visits: 0 };
    entry.revenue += a.fee;
    entry.visits += 1;
    byMonth.set(month, entry);
  }

  return {
    commissionPercent,
    totals: {
      completedVisits: completed.length,
      grossRevenue: gross,
      commission,
      netRevenue: gross - commission,
      currency: "BDT",
    },
    monthly: Array.from(byMonth.values())
      .sort((a, b) => a.month.localeCompare(b.month))
      .slice(-6),
    payments: completed.slice(0, 25).map((a) => ({
      id: a.id,
      referenceCode: a.referenceCode,
      doctorName: a.doctor.name,
      patientName: a.patientName,
      fee: a.fee,
      currency: a.currency,
      paymentStatus: a.paymentStatus,
      method: null,
      txnRef: null,
      slotStart: a.slotStart,
    })),
  };
}

export async function fsUpdateHospitalProfile(
  hospitalId: string,
  patch: Partial<{
    name: string;
    about: string;
    phone: string;
    website: string;
    address: string;
    city: string;
  }>
): Promise<V2HospitalProfileDto> {
  const fs = v2Fs();
  const ref = fs.collection("hospitals").doc(hospitalId);
  const snap = await ref.get();
  if (!snap.exists) throw new Error("Hospital not found.");
  const updates: Record<string, unknown> = {
    updatedAt: new Date().toISOString(),
  };
  for (const [k, v] of Object.entries(patch)) {
    if (v !== undefined) updates[k] = v;
  }
  await ref.update(updates);
  const merged = { ...(snap.data() as Record<string, unknown>), ...updates };
  return {
    id: hospitalId,
    name: String(merged.name ?? ""),
    slug: String(merged.slug ?? ""),
    city: String(merged.city ?? ""),
    address: typeof merged.address === "string" ? merged.address : null,
    phone: typeof merged.phone === "string" ? merged.phone : null,
    about: typeof merged.about === "string" ? merged.about : null,
    website: typeof merged.website === "string" ? merged.website : null,
    verificationStatus: String(merged.verificationStatus ?? "PENDING"),
    verificationNote:
      typeof merged.verificationNote === "string"
        ? merged.verificationNote
        : null,
  };
}

export async function fsAdminHospitals() {
  const fs = v2Fs();
  const [hospitalsSnap, doctorsSnap, branchesSnap, usersSnap] =
    await Promise.all([
      fs.collection("hospitals").get(),
      fs.collection("doctors").get(),
      fs.collection("hospital_branches").get(),
      fs.collection("users").get(),
    ]);

  const usersById = new Map(
    usersSnap.docs.map((u) => [u.id, u.data() as Record<string, unknown>])
  );
  const doctorCounts = new Map<string, number>();
  for (const d of doctorsSnap.docs) {
    const hid = (d.data() as Record<string, unknown>).hospitalId;
    if (typeof hid === "string") {
      doctorCounts.set(hid, (doctorCounts.get(hid) ?? 0) + 1);
    }
  }
  const branchCounts = new Map<string, number>();
  for (const b of branchesSnap.docs) {
    const hid = (b.data() as Record<string, unknown>).hospitalId;
    if (typeof hid === "string") {
      branchCounts.set(hid, (branchCounts.get(hid) ?? 0) + 1);
    }
  }

  return hospitalsSnap.docs
    .map((h) => {
      const data = h.data() as Record<string, unknown>;
      const uid = typeof data.userId === "string" ? data.userId : null;
      const mgr = uid ? usersById.get(uid) : undefined;
      return {
        id: h.id,
        name: String(data.name ?? ""),
        slug: String(data.slug ?? ""),
        city: String(data.city ?? ""),
        address: typeof data.address === "string" ? data.address : null,
        phone: typeof data.phone === "string" ? data.phone : null,
        verificationStatus: String(data.verificationStatus ?? "PENDING"),
        verificationNote:
          typeof data.verificationNote === "string"
            ? data.verificationNote
            : null,
        managerName: typeof mgr?.name === "string" ? mgr.name : null,
        managerEmail: typeof mgr?.email === "string" ? mgr.email : null,
        doctorCount: doctorCounts.get(h.id) ?? 0,
        branchCount: branchCounts.get(h.id) ?? 0,
      };
    })
    .sort((a, b) => a.name.localeCompare(b.name));
}

export async function fsAdminDecideHospital(
  adminId: string,
  id: string,
  status: string,
  note?: string
) {
  const fs = v2Fs();
  const ref = fs.collection("hospitals").doc(id);
  const snap = await ref.get();
  if (!snap.exists) return null;
  const existing = snap.data() as Record<string, unknown>;
  const now = new Date().toISOString();
  const updates = {
    verificationStatus: status,
    verificationNote: note ?? null,
    verifiedAt: status === "VERIFIED" ? now : null,
    updatedAt: now,
  };
  await ref.update(updates);

  const store = getStore();
  await store.createAuditLog({
    actorId: adminId,
    action: `HOSPITAL_${status}`,
    entity: "Hospital",
    entityId: id,
    meta: JSON.stringify({ note: note ?? null }),
  });

  if (typeof existing.userId === "string" && existing.userId.length > 0) {
    await store.createNotification({
      userId: existing.userId,
      type: "HOSPITAL_VERIFICATION_UPDATE",
      title: "Verification update",
      body: `Your hospital verification status is now ${status}.`,
      meta: JSON.stringify({ hospitalId: id }),
    });
  }

  return { id, ...existing, ...updates };
}

export async function fsAdminSystemHealth() {
  const fs = v2Fs();
  const started = Date.now();
  const [usersSnap, doctorsSnap, hospitalsSnap, apptsSnap, ticketsSnap, flagsSnap] =
    await Promise.all([
      fs.collection("users").get(),
      fs.collection("doctors").get(),
      fs.collection("hospitals").get(),
      fs.collection("appointments").get(),
      fs.collection("support_tickets").get(),
      fs.collection("feature_flags").get(),
    ]);
  const dbLatencyMs = Date.now() - started;

  return {
    status: "healthy",
    dbLatencyMs,
    dataStore: storeKind(),
    runtime: {
      node: process.version,
      platform: process.platform,
      uptimeSeconds: Math.round(process.uptime()),
    },
    counts: {
      users: usersSnap.size,
      doctors: doctorsSnap.size,
      hospitals: hospitalsSnap.size,
      appointments: apptsSnap.size,
      payments: 0,
      tickets: ticketsSnap.size,
      flags: flagsSnap.size,
    },
  };
}

export async function fsAdminSetFlag(
  adminId: string,
  key: string,
  enabled: boolean
) {
  const now = new Date().toISOString();
  await v2Fs()
    .collection("feature_flags")
    .doc(key)
    .set({ enabled, updatedBy: adminId, updatedAt: now }, { merge: true });
  await getStore().createAuditLog({
    actorId: adminId,
    action: "FEATURE_FLAG_UPDATED",
    entity: "FeatureFlag",
    entityId: key,
    meta: JSON.stringify({ key, enabled }),
  });
  return { id: key, key, enabled, updatedBy: adminId, updatedAt: now };
}

export async function fsAdminSetPlatformSetting(
  adminId: string,
  key: string,
  value: string
) {
  const now = new Date().toISOString();
  await getStore().setPlatformSetting(key, value, adminId);
  await getStore().createAuditLog({
    actorId: adminId,
    action: "PLATFORM_SETTING_UPDATED",
    entity: "PlatformSetting",
    entityId: key,
    meta: JSON.stringify({ key, value }),
  });
  return { id: key, key, value, updatedBy: adminId, updatedAt: now };
}

export async function fsAdminFlags() {
  const meta = await fsReadMeta();
  return meta.flagDetails;
}

export async function fsAdminPlatform() {
  const meta = await fsReadMeta();
  return {
    settings: meta.settingsRows,
    countries: meta.countries,
  };
}
