import { randomUUID } from "crypto";
import { getFirestoreFromEnv } from "@/lib/data/firestore-store";
import { getStore } from "@/lib/data";

/**
 * Firestore helpers for /api/v2/* routes so Vercel + Firestore deployments
 * support chambers, family members, support tickets, hospital dashboard,
 * feature flags, platform settings, and admin hospital verification without
 * returning 503 MODULE_DISABLED.
 *
 * Every query uses at most ONE indexed equality filter and sorts/filters in JS
 * so no unlisted composite indexes are required.
 */

export function v2Fs() {
  return getFirestoreFromEnv();
}

export type V2FamilyMemberDto = {
  id: string;
  name: string;
  relation: string;
  age: number | null;
  gender: string | null;
  phone: string | null;
  createdAt: string;
};

export type V2ChamberDto = {
  id: string;
  name: string;
  address: string;
  city: string;
  area: string | null;
  phone: string | null;
  isActive: boolean;
  createdAt: string;
};

export type V2SupportTicketDto = {
  id: string;
  subject: string;
  message: string;
  category: string;
  status: string;
  priority: string;
  reply: string | null;
  createdAt: string;
  updatedAt: string;
  requesterName: string;
  requesterEmail: string | null;
};

export type V2HospitalProfileDto = {
  id: string;
  name: string;
  slug: string;
  city: string;
  address: string | null;
  phone: string | null;
  about: string | null;
  website: string | null;
  verificationStatus: string;
  verificationNote: string | null;
};

export async function fsListFamilyMembers(
  userId: string
): Promise<V2FamilyMemberDto[]> {
  const snap = await v2Fs()
    .collection("family_members")
    .where("userId", "==", userId)
    .get();
  return snap.docs
    .map((d) => {
      const data = d.data() as Record<string, unknown>;
      return {
        id: d.id,
        name: String(data.name ?? ""),
        relation: String(data.relation ?? "OTHER"),
        age: typeof data.age === "number" ? data.age : null,
        gender: typeof data.gender === "string" ? data.gender : null,
        phone: typeof data.phone === "string" ? data.phone : null,
        createdAt: String(data.createdAt ?? ""),
      };
    })
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt));
}

export async function fsCreateFamilyMember(
  userId: string,
  input: {
    name: string;
    relation: string;
    age?: number;
    gender?: string;
    phone?: string;
  }
): Promise<V2FamilyMemberDto> {
  const id = randomUUID();
  const createdAt = new Date().toISOString();
  const doc = {
    userId,
    name: input.name,
    relation: input.relation,
    age: input.age ?? null,
    gender: input.gender ?? null,
    phone: input.phone ?? null,
    createdAt,
  };
  await v2Fs().collection("family_members").doc(id).set(doc);
  return {
    id,
    name: doc.name,
    relation: doc.relation,
    age: doc.age,
    gender: doc.gender,
    phone: doc.phone,
    createdAt,
  };
}

export async function fsUpdateFamilyMember(
  userId: string,
  id: string,
  patch: Partial<{
    name: string;
    relation: string;
    age: number;
    gender: string;
    phone: string;
  }>
): Promise<V2FamilyMemberDto | null> {
  const ref = v2Fs().collection("family_members").doc(id);
  const snap = await ref.get();
  if (!snap.exists) return null;
  const existing = snap.data() as Record<string, unknown>;
  if (existing.userId !== userId) return null;

  const updates: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(patch)) {
    if (v !== undefined) updates[k] = v;
  }
  if (Object.keys(updates).length > 0) {
    await ref.update(updates);
  }
  const merged = { ...existing, ...updates };
  return {
    id,
    name: String(merged.name ?? ""),
    relation: String(merged.relation ?? "OTHER"),
    age: typeof merged.age === "number" ? merged.age : null,
    gender: typeof merged.gender === "string" ? merged.gender : null,
    phone: typeof merged.phone === "string" ? merged.phone : null,
    createdAt: String(merged.createdAt ?? ""),
  };
}

export async function fsDeleteFamilyMember(
  userId: string,
  id: string
): Promise<boolean> {
  const ref = v2Fs().collection("family_members").doc(id);
  const snap = await ref.get();
  if (!snap.exists) return false;
  if ((snap.data() as Record<string, unknown>).userId !== userId) return false;
  await ref.delete();
  return true;
}

export async function fsListChambers(
  doctorId: string
): Promise<V2ChamberDto[]> {
  const snap = await v2Fs()
    .collection("chambers")
    .where("doctorId", "==", doctorId)
    .get();
  return snap.docs
    .map((d) => {
      const data = d.data() as Record<string, unknown>;
      return {
        id: typeof data.id === "string" ? data.id : d.id,
        name: String(data.name ?? ""),
        address: String(data.address ?? ""),
        city: String(data.city ?? ""),
        area: typeof data.area === "string" ? data.area : null,
        phone: typeof data.phone === "string" ? data.phone : null,
        isActive: data.isActive !== false,
        createdAt: String(data.createdAt ?? ""),
      };
    })
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt));
}

export async function fsCreateChamber(
  doctorId: string,
  actorId: string,
  input: {
    name: string;
    address: string;
    city: string;
    area?: string;
    phone?: string;
  }
): Promise<V2ChamberDto> {
  const id = randomUUID();
  const createdAt = new Date().toISOString();
  const doc = {
    id,
    doctorId,
    name: input.name,
    address: input.address,
    city: input.city,
    area: input.area ?? null,
    phone: input.phone ?? null,
    isActive: true,
    createdAt,
  };
  await v2Fs().collection("chambers").doc(id).set(doc);
  await getStore().createAuditLog({
    actorId,
    action: "CHAMBER_ADDED",
    entity: "Chamber",
    entityId: id,
    meta: JSON.stringify({ name: doc.name, city: doc.city }),
  });
  return {
    id,
    name: doc.name,
    address: doc.address,
    city: doc.city,
    area: doc.area,
    phone: doc.phone,
    isActive: true,
    createdAt,
  };
}

export async function fsUpdateChamber(
  doctorId: string,
  id: string,
  patch: Partial<{
    name: string;
    address: string;
    city: string;
    area: string;
    phone: string;
    isActive: boolean;
  }>
): Promise<V2ChamberDto | null> {
  const ref = v2Fs().collection("chambers").doc(id);
  const snap = await ref.get();
  if (!snap.exists) return null;
  const existing = snap.data() as Record<string, unknown>;
  if (existing.doctorId !== doctorId) return null;

  const updates: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(patch)) {
    if (v !== undefined) updates[k] = v;
  }
  if (Object.keys(updates).length > 0) {
    await ref.update(updates);
  }
  const merged = { ...existing, ...updates };
  return {
    id,
    name: String(merged.name ?? ""),
    address: String(merged.address ?? ""),
    city: String(merged.city ?? ""),
    area: typeof merged.area === "string" ? merged.area : null,
    phone: typeof merged.phone === "string" ? merged.phone : null,
    isActive: merged.isActive !== false,
    createdAt: String(merged.createdAt ?? ""),
  };
}

export async function fsDeleteChamber(
  doctorId: string,
  id: string
): Promise<"not_found" | "in_use" | "deleted"> {
  const ref = v2Fs().collection("chambers").doc(id);
  const snap = await ref.get();
  if (!snap.exists) return "not_found";
  if ((snap.data() as Record<string, unknown>).doctorId !== doctorId) {
    return "not_found";
  }

  const nowMs = Date.now();
  const appts = await getStore().listAppointmentsByDoctor(doctorId);
  const hasUpcoming = appts.some(
    (a) =>
      a.chamberId === id &&
      (a.status === "PENDING_APPROVAL" || a.status === "CONFIRMED") &&
      new Date(a.slotStart).getTime() >= nowMs
  );
  if (hasUpcoming) return "in_use";

  const rulesSnap = await v2Fs()
    .collection("availability_rules")
    .where("doctorId", "==", doctorId)
    .get();
  const batch = v2Fs().batch();
  for (const r of rulesSnap.docs) {
    if ((r.data() as Record<string, unknown>).chamberId === id) {
      batch.update(r.ref, { chamberId: null });
    }
  }
  batch.delete(ref);
  await batch.commit();
  return "deleted";
}

export async function fsListSupportTickets(
  user: { id: string; role: string }
): Promise<V2SupportTicketDto[]> {
  const fs = v2Fs();
  const snap =
    user.role === "ADMIN"
      ? await fs.collection("support_tickets").get()
      : await fs
          .collection("support_tickets")
          .where("userId", "==", user.id)
          .get();

  const userIds = Array.from(
    new Set(
      snap.docs
        .map((d) => (d.data() as Record<string, unknown>).userId)
        .filter((v): v is string => typeof v === "string" && v.length > 0)
    )
  );
  const userMap = new Map<string, { name: string; email: string }>();
  await Promise.all(
    userIds.map(async (uid) => {
      const uSnap = await fs.collection("users").doc(uid).get();
      if (uSnap.exists) {
        const u = uSnap.data() as Record<string, unknown>;
        userMap.set(uid, {
          name: String(u.name ?? ""),
          email: String(u.email ?? ""),
        });
      }
    })
  );

  const items = snap.docs.map((d) => {
    const data = d.data() as Record<string, unknown>;
    const uid = typeof data.userId === "string" ? data.userId : "";
    const u = userMap.get(uid);
    const email = typeof data.email === "string" ? data.email : null;
    return {
      id: d.id,
      subject: String(data.subject ?? ""),
      message: String(data.message ?? ""),
      category: String(data.category ?? "GENERAL"),
      status: String(data.status ?? "OPEN"),
      priority: String(data.priority ?? "NORMAL"),
      reply: typeof data.reply === "string" ? data.reply : null,
      createdAt: String(data.createdAt ?? ""),
      updatedAt: String(data.updatedAt ?? data.createdAt ?? ""),
      requesterName: u?.name || email || "Guest",
      requesterEmail: u?.email || email,
    };
  });

  if (user.role === "ADMIN") {
    return items.sort(
      (a, b) =>
        a.status.localeCompare(b.status) ||
        b.createdAt.localeCompare(a.createdAt)
    );
  }
  return items.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function fsCreateSupportTicket(
  user: { id: string; name: string; email: string },
  input: { subject: string; message: string; category?: string }
): Promise<V2SupportTicketDto> {
  const id = randomUUID();
  const now = new Date().toISOString();
  const doc = {
    userId: user.id,
    email: user.email,
    subject: input.subject,
    message: input.message,
    category: input.category ?? "GENERAL",
    status: "OPEN",
    priority: "NORMAL",
    reply: null,
    createdAt: now,
    updatedAt: now,
  };
  await v2Fs().collection("support_tickets").doc(id).set(doc);
  return {
    id,
    subject: doc.subject,
    message: doc.message,
    category: doc.category,
    status: doc.status,
    priority: doc.priority,
    reply: null,
    createdAt: now,
    updatedAt: now,
    requesterName: user.email || "Guest",
    requesterEmail: user.email,
  };
}

export async function fsUpdateSupportTicket(
  id: string,
  patch: Partial<{ status: string; priority: string; reply: string }>
): Promise<V2SupportTicketDto | null> {
  const fs = v2Fs();
  const ref = fs.collection("support_tickets").doc(id);
  const snap = await ref.get();
  if (!snap.exists) return null;
  const existing = snap.data() as Record<string, unknown>;
  const updates: Record<string, unknown> = {
    updatedAt: new Date().toISOString(),
  };
  for (const [k, v] of Object.entries(patch)) {
    if (v !== undefined) updates[k] = v;
  }
  await ref.update(updates);
  const merged = { ...existing, ...updates };
  const uid = typeof merged.userId === "string" ? merged.userId : "";
  let requesterName =
    typeof merged.email === "string" ? merged.email : "Guest";
  let requesterEmail =
    typeof merged.email === "string" ? merged.email : null;
  if (uid) {
    const uSnap = await fs.collection("users").doc(uid).get();
    if (uSnap.exists) {
      const u = uSnap.data() as Record<string, unknown>;
      requesterName = String(u.name ?? requesterName);
      requesterEmail = typeof u.email === "string" ? u.email : requesterEmail;
    }
  }
  return {
    id,
    subject: String(merged.subject ?? ""),
    message: String(merged.message ?? ""),
    category: String(merged.category ?? "GENERAL"),
    status: String(merged.status ?? "OPEN"),
    priority: String(merged.priority ?? "NORMAL"),
    reply: typeof merged.reply === "string" ? merged.reply : null,
    createdAt: String(merged.createdAt ?? ""),
    updatedAt: String(merged.updatedAt ?? ""),
    requesterName,
    requesterEmail,
  };
}

const DEFAULT_FLAGS = [
  {
    key: "telehealth",
    enabled: false,
    description:
      "Video consultations — disabled until DGHS telemedicine compliance review passes.",
  },
  {
    key: "onlinePayments",
    enabled: false,
    description:
      "Online payments — disabled pending payment-provider and regulatory approval.",
  },
  {
    key: "patientRecords",
    enabled: true,
    description: "Patient visit history and family member profiles.",
  },
  {
    key: "reviews",
    enabled: true,
    description: "Doctor reviews and ratings.",
  },
];

const DEFAULT_SETTINGS = [
  { key: "commissionPercent", value: "10" },
  { key: "defaultCurrency", value: "BDT" },
  { key: "defaultCountry", value: "BD" },
];

const DEFAULT_COUNTRIES = [
  {
    id: "BD",
    code: "BD",
    name: "Bangladesh",
    currency: "BDT",
    phoneCode: "+880",
    isActive: true,
  },
];

export async function fsReadMeta() {
  const fs = v2Fs();
  const [flagsSnap, settingsSnap, countriesSnap] = await Promise.all([
    fs.collection("feature_flags").get(),
    fs.collection("platform_settings").get(),
    fs.collection("countries").get(),
  ]);

  const epochIso = new Date(0).toISOString();
  const flagMap = new Map(
    DEFAULT_FLAGS.map((f) => [
      f.key,
      { key: f.key, enabled: f.enabled, description: f.description as string | null, updatedAt: epochIso },
    ])
  );
  for (const d of flagsSnap.docs) {
    const data = d.data() as Record<string, unknown>;
    const prev = flagMap.get(d.id);
    flagMap.set(d.id, {
      key: d.id,
      enabled: data.enabled === true,
      description:
        typeof data.description === "string"
          ? data.description
          : (prev?.description ?? null),
      updatedAt: String(data.updatedAt ?? epochIso),
    });
  }
  const flagDetails = Array.from(flagMap.values()).sort((a, b) =>
    a.key.localeCompare(b.key)
  );

  const settingsMap = new Map(
    DEFAULT_SETTINGS.map((s) => [
      s.key,
      { key: s.key, value: s.value, updatedAt: epochIso },
    ])
  );
  for (const d of settingsSnap.docs) {
    const data = d.data() as Record<string, unknown>;
    settingsMap.set(d.id, {
      key: d.id,
      value: typeof data.value === "string" ? data.value : "",
      updatedAt: String(data.updatedAt ?? epochIso),
    });
  }
  const settingsRows = Array.from(settingsMap.values()).sort((a, b) =>
    a.key.localeCompare(b.key)
  );

  const countries =
    countriesSnap.empty
      ? DEFAULT_COUNTRIES
      : countriesSnap.docs
          .map((d) => {
            const data = d.data() as Record<string, unknown>;
            return {
              id: d.id,
              code: String(data.code ?? d.id),
              name: String(data.name ?? ""),
              currency: String(data.currency ?? "BDT"),
              phoneCode: String(data.phoneCode ?? "+880"),
              isActive: data.isActive !== false,
            };
          })
          .sort((a, b) => a.name.localeCompare(b.name));

  return {
    flags: Object.fromEntries(flagDetails.map((f) => [f.key, f.enabled])),
    flagDetails,
    settings: Object.fromEntries(settingsRows.map((s) => [s.key, s.value])),
    settingsRows,
    countries,
  };
}

export async function fsGetHospitalProfileByUserId(
  userId: string
): Promise<V2HospitalProfileDto | null> {
  const snap = await v2Fs()
    .collection("hospitals")
    .where("userId", "==", userId)
    .limit(1)
    .get();
  if (snap.empty) return null;
  const d = snap.docs[0];
  const data = d.data() as Record<string, unknown>;
  return {
    id: d.id,
    name: String(data.name ?? ""),
    slug: String(data.slug ?? ""),
    city: String(data.city ?? ""),
    address: typeof data.address === "string" ? data.address : null,
    phone: typeof data.phone === "string" ? data.phone : null,
    about: typeof data.about === "string" ? data.about : null,
    website: typeof data.website === "string" ? data.website : null,
    verificationStatus: String(data.verificationStatus ?? "PENDING"),
    verificationNote:
      typeof data.verificationNote === "string" ? data.verificationNote : null,
  };
}
