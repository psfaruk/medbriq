import { createHash, randomUUID } from "crypto";
import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getFirestore, type Firestore } from "firebase-admin/firestore";
import { cached, invalidateMemoryCache } from "@/lib/cache";
import { FEE_DEFAULTS } from "@/lib/constants";
import { canonicalPhone, normalizePhone } from "@/lib/phone";
import type {
  ActiveOtpCode,
  AdminUserRecord,
  AppointmentPatch,
  AppointmentRecord,
  AuditLogRecord,
  AuthUser,
  AuthUserWithCredentials,
  AvailabilityRuleRecord,
  ApplyDoctorInput,
  ApplyHospitalInput,
  CreateAppointmentInput,
  CreateAuditLogInput,
  CreateDoctorAccountInput,
  CreateNotificationInput,
  CreateOtpCodeInput,
  CreatePatientUserInput,
  CreatePhoneUserInput,
  CreateReviewInput,
  DataStore,
  DoctorProfilePatch,
  DoctorRecord,
  FeeSettingsHistoryRecord,
  FeeSettingsRecord,
  HospitalContextRecord,
  HospitalRecord,
  ListDoctorsOptions,
  ModerationReviewRecord,
  NewAvailabilityRule,
  NotificationRecord,
  PatientLookup,
  PatientVisitRecord,
  ReferenceMeta,
  ReviewRecord,
  SearchDoctorsFilters,
  SessionRecord,
  SpecialtyRecord,
  UpdateAppointmentOptions,
  UpdateFeeSettingsInput,
  UpsertGoogleUserInput,
  UserProfilePatch,
} from "./types";
import {
  ReferenceCodeCollisionError,
  SlotConflictError,
  StatusTransitionError,
  isSlotBlockingStatus,
} from "./types";

/**
 * Find Medi Doctor production data store — Firebase Firestore (firebase-admin v14).
 *
 * Collection modeling (docs/database.md §8):
 *   users/{uuid}              {email, passwordHash, name, phone, role, status, provider, phoneVerified, avatarUrl, createdAt, updatedAt}
 *   sessions/{token}          token IS the doc id → unique by construction
 *   specialties/{uuid}        {name, nameBn, slug, icon}
 *   hospitals/{uuid}          {name, slug, city, address, phone, about}
 *   doctors/{uuid}            profile scalars + hospitalId + specialtyIds: string[]
 *   availability_rules/{doctorId}_{dayOfWeek}_{startMinute}   → mirrors @@unique([doctorId, dayOfWeek, startMinute])
 *   appointments/{doctorId}_{slotStartISO}                    → THE double-booking guard, mirrors @@unique([doctorId, slotStart]).
 *                             The stable logical id lives INSIDE the doc (`id` field) so it survives reschedule.
 *   fee_settings/{doctorId}   per-doctor fee configuration (doc id IS the doctorId — unique by construction)
 *   fee_history/{uuid}        one immutable row per fee-settings version (auditable defaults + changes)
 *   patient_visits/{appointmentId}  → mirrors @@unique([appointmentId]) — one row per completed appointment
 *   reviews/{doctorId}_{patientId}                            → mirrors @@unique([doctorId, patientId])
 *   otp_codes/{uuid}          {phone, codeHash, purpose, attempts, consumed, expiresAt, createdAt}
 *   notifications/{uuid}      {userId, type, title, body, meta, readAt, createdAt}
 *   audit_logs/{uuid}         {actorId, action, entity, entityId, meta, createdAt}
 *
 * TRADEOFF (deliberate, demo-scale): Firestore composite indexes are NOT
 * available for this project, so list/search methods use at most ONE indexed
 * equality / array-contains filter (e.g. where('doctorId','==',x)) and do the
 * remaining filtering, sorting and pagination in JavaScript. With the demo
 * dataset (12 doctors / 17 users / a handful of appointments and reviews) this
 * costs a few dozen document reads per request. At real scale this must move
 * to composite indexes + denormalized counters (see docs/database.md §8).
 *
 * All timestamps are stored as ISO-8601 UTC strings — consistent, sortable,
 * and identical to the JSON the API already returns.
 */

// ─────────────────────── Firestore bootstrap ───────────────────────

/**
 * Read + parse FIREBASE_SERVICE_ACCOUNT. Returns null when the variable is
 * absent or not valid JSON (callers fall back to the local Prisma store).
 */
export function parseServiceAccountEnv(): object | null {
  const raw = process.env.FIREBASE_SERVICE_ACCOUNT;
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as unknown;
    return parsed !== null && typeof parsed === "object" ? (parsed as object) : null;
  } catch (err) {
    console.error(
      "[mfmd-store] FIREBASE_SERVICE_ACCOUNT is set but is not valid JSON — falling back to Prisma/SQLite.",
      err instanceof Error ? err.message : err
    );
    return null;
  }
}

/**
 * Initialize (or reuse) the admin app and return the Firestore client for the
 * named database. The database id comes from FIREBASE_DATABASE_ID (default
 * "default"). NOTE: `admin.firestore()` / `admin.credential.cert` do not exist
 * in firebase-admin v14 — use the modular imports below.
 */
export function getFirestoreFromEnv(): Firestore {
  const serviceAccount = parseServiceAccountEnv();
  if (!serviceAccount) {
    throw new Error(
      "FIREBASE_SERVICE_ACCOUNT is not set or invalid — cannot initialize the Firestore store."
    );
  }
  const app = getApps().length
    ? getApps()[0]
    : initializeApp({
        credential: cert(serviceAccount as Parameters<typeof cert>[0]),
      });
  // NOTE: the admin SDK names the default database "(default)" — a literal
  // "default" targets a *different* (non-existent) database id and every
  // query fails with NOT_FOUND. Keep the parens in the fallback.
  const databaseId = process.env.FIREBASE_DATABASE_ID || "(default)";
  // preferRest is a runtime-only optimization the v14 typings do not
  // expose; REST transport still applies where supported without the arg.
  return getFirestore(app, databaseId);
}

/** Firestore status-code classification (ALREADY_EXISTS = 6) for create() guards. */
function isAlreadyExistsError(err: unknown): boolean {
  const e = err as { code?: number | string; message?: string };
  return (
    e?.code === 6 ||
    e?.code === "ALREADY_EXISTS" ||
    (typeof e?.message === "string" && e.message.toLowerCase().includes("already exists"))
  );
}

// ─────────────────────── Document shapes ───────────────────────

type UserDoc = {
  email: string;
  passwordHash: string;
  name: string;
  phone?: string | null;
  role: string;
  status?: string;
  provider?: string;
  phoneVerified?: boolean;
  avatarUrl?: string | null;
  createdAt: string;
  updatedAt: string;
};

type SpecialtyDoc = {
  name: string;
  nameBn?: string | null;
  slug: string;
  icon?: string | null;
};

type HospitalDoc = {
  name: string;
  slug: string;
  city: string;
  address?: string | null;
};

type DoctorDoc = {
  userId: string;
  slug: string;
  bio?: string | null;
  experienceYears: number;
  consultationFee: number;
  followUpFee: number;
  videoConsultFee?: number | null;
  regNumber?: string | null;
  verificationStatus: string;
  verificationNote?: string | null;
  verifiedAt?: string | null;
  city: string;
  country?: string;
  chamberAddress?: string | null;
  languages?: string | null;
  supportsVideo?: boolean;
  requiresApproval?: boolean;
  photoUrl?: string | null;
  hospitalId?: string | null;
  specialtyIds?: string[];
  createdAt: string;
  updatedAt: string;
};

type AppointmentDoc = {
  id: string; // stable logical id (survives reschedule)
  referenceCode: string;
  doctorId: string;
  chamberId?: string | null;
  chamberName?: string | null;
  patientId?: string | null;
  patientName: string;
  patientPhone: string;
  patientAge?: number | null;
  patientGender?: string | null;
  notes?: string | null;
  slotStart: string;
  slotEnd: string;
  type: string;
  status: string;
  bookingMode: string;
  fee: number;
  currency: string;
  doctorNote?: string | null;
  consultationNote?: string | null;
  // ── Separated status axes (docs/ARCHITECTURE_CORRECTIONS.md #12) ──
  paymentStatus?: string;
  consultationStatus?: string;
  refundStatus?: string;
  // ── Pricing snapshot (docs/FEE_SYSTEM.md §3) ──
  patientType?: string | null;
  feeSettingsVersion?: number | null;
  pricingBasis?: string | null;
  pricedAt?: string | null;
  idempotencyKey?: string | null;
  createdAt: string;
  updatedAt: string;
};

type AvailabilityRuleDoc = {
  doctorId: string;
  dayOfWeek: number;
  startMinute: number;
  endMinute: number;
  isActive: boolean;
  createdAt: string;
};

type ReviewDoc = {
  doctorId: string;
  patientId: string;
  rating: number;
  comment?: string | null;
  createdAt: string;
};

type AuditLogDoc = {
  actorId?: string | null;
  action: string;
  entity: string;
  entityId?: string | null;
  meta?: string | null;
  createdAt: string;
};

type OtpCodeDoc = {
  phone: string;
  codeHash: string;
  purpose: string;
  attempts: number;
  consumed: boolean;
  expiresAt: string;
  createdAt: string;
};

type NotificationDoc = {
  userId: string;
  type: string;
  title: string;
  body: string;
  meta?: string | null;
  readAt?: string | null;
  createdAt: string;
};

type FeeSettingsDoc = {
  doctorId: string;
  newPatientFee: number;
  returningPatientFee: number;
  returningValidityValue: number;
  returningValidityUnit: string; // DAYS | MONTHS
  followUpEnabled: boolean;
  followUpFee: number;
  followUpValidityValue: number;
  followUpValidityUnit: string; // DAYS | MONTHS
  version: number;
  updatedAt: string;
};

type FeeHistoryDoc = {
  doctorId: string;
  version: number;
  newPatientFee: number;
  returningPatientFee: number;
  returningValidityValue: number;
  returningValidityUnit: string;
  followUpEnabled: boolean;
  followUpFee: number;
  followUpValidityValue: number;
  followUpValidityUnit: string;
  changeReason?: string | null;
  changedBy?: string | null;
  createdAt: string;
};

type PatientVisitDoc = {
  doctorId: string;
  appointmentId: string;
  patientId?: string | null;
  patientPhone: string;
  slotStart: string;
  completedAt: string;
  qualifying: boolean;
  paymentStatusAtCompletion: string;
  recordedAt: string;
};

/** Doc id of an appointment = the (doctorId, slotStart) uniqueness guard. */
function appointmentDocId(doctorId: string, slotStartIso: string): string {
  return `${doctorId}_${slotStartIso}`;
}

// ─────────────────────── The store ───────────────────────

export class FirestoreStore implements DataStore {
  private client: Firestore | null = null;

  private get fs(): Firestore {
    if (!this.client) this.client = getFirestoreFromEnv();
    return this.client;
  }

  /**
   * Directory context: whole small collections read once per call so doctor
   * records can be "joined" in memory (Firestore has no server-side joins and
   * this project has no composite indexes). Demo-scale tradeoff — see header.
   *
   * PERF: cached in-process for 30s (same cache the public API routes use).
   * Without this, every directory/search/profile read re-fetched the entire
   * users + specialties + hospitals + reviews collections (4 collection
   * reads per request). Mutating methods below invalidate the entry so edits
   * appear immediately on the same instance; cross-instance staleness is
   * bounded by the short TTL.
   */
  private async loadDirectoryContext() {
    const ctx = await cached("store:directory-context", 30_000, async () => {
      const [usersSnap, specialtiesSnap, hospitalsSnap, reviewsSnap] =
        await Promise.all([
          this.fs.collection("users").get(),
          this.fs.collection("specialties").get(),
          this.fs.collection("hospitals").get(),
          this.fs.collection("reviews").get(),
        ]);
      const users = new Map<string, UserDoc>();
      for (const doc of usersSnap.docs) users.set(doc.id, doc.data() as UserDoc);
      const specialties = new Map<string, SpecialtyDoc>();
      for (const doc of specialtiesSnap.docs)
        specialties.set(doc.id, doc.data() as SpecialtyDoc);
      const hospitals = new Map<string, HospitalDoc>();
      for (const doc of hospitalsSnap.docs)
        hospitals.set(doc.id, doc.data() as HospitalDoc);
      const reviewRatingsByDoctor = new Map<string, number[]>();
      for (const doc of reviewsSnap.docs) {
        const review = doc.data() as ReviewDoc;
        const list = reviewRatingsByDoctor.get(review.doctorId) ?? [];
        list.push(review.rating);
        reviewRatingsByDoctor.set(review.doctorId, list);
      }
      return { users, specialties, hospitals, reviewRatingsByDoctor };
    });
    return ctx;
  }

  /** Directory-facing data changed (users/doctors/specialties/hospitals/
   *  reviews) — drop the cached join context and the public route caches. */
  private invalidateDirectory(): void {
    invalidateMemoryCache("store:directory-context");
    invalidateMemoryCache("v1:doctors");
    invalidateMemoryCache("v1:doctor:");
    invalidateMemoryCache("v1:specialties");
    invalidateMemoryCache("v1:hospitals");
    invalidateMemoryCache("v1:meta");
  }

  private assembleDoctorRecord(
    id: string,
    doc: DoctorDoc,
    ctx: Awaited<ReturnType<FirestoreStore["loadDirectoryContext"]>>
  ): DoctorRecord {
    const user = ctx.users.get(doc.userId);
    const specialties = (doc.specialtyIds ?? [])
      .map((specialtyId) => ctx.specialties.get(specialtyId))
      .filter((s): s is SpecialtyDoc => s !== undefined)
      .map((s) => ({ name: s.name, slug: s.slug }));
    const hospital = doc.hospitalId
      ? ctx.hospitals.get(doc.hospitalId)
      : undefined;
    return {
      id,
      userId: doc.userId,
      slug: doc.slug,
      bio: doc.bio ?? null,
      experienceYears: doc.experienceYears ?? 0,
      consultationFee: doc.consultationFee,
      followUpFee: doc.followUpFee ?? 0,
      videoConsultFee: doc.videoConsultFee ?? null,
      regNumber: doc.regNumber ?? null,
      verificationStatus: doc.verificationStatus,
      verificationNote: doc.verificationNote ?? null,
      verifiedAt: doc.verifiedAt ?? null,
      city: doc.city,
      country: doc.country ?? "Bangladesh",
      chamberAddress: doc.chamberAddress ?? null,
      languages: doc.languages ?? null,
      supportsVideo: doc.supportsVideo ?? false,
      requiresApproval: doc.requiresApproval ?? true,
      photoUrl: doc.photoUrl ?? null,
      hospitalId: doc.hospitalId ?? null,
      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt,
      name: user?.name ?? "",
      email: user?.email ?? "",
      phone: user?.phone ?? null,
      specialties,
      hospital: hospital
        ? {
            name: hospital.name,
            slug: hospital.slug,
            city: hospital.city,
            address: hospital.address ?? null,
          }
        : null,
      reviewRatings: ctx.reviewRatingsByDoctor.get(id) ?? [],
    };
  }

  /** Doctor join for a single appointment (≤4 reads). */
  private async loadDoctorJoin(doctorId: string): Promise<AppointmentRecord["doctor"]> {
    const doctorSnap = await this.fs.collection("doctors").doc(doctorId).get();
    if (!doctorSnap.exists) {
      throw new Error(`Doctor profile ${doctorId} not found (data integrity).`);
    }
    const doctor = doctorSnap.data() as DoctorDoc;
    const specialtySnaps = await Promise.all(
      (doctor.specialtyIds ?? []).map((specialtyId) =>
        this.fs.collection("specialties").doc(specialtyId).get()
      )
    );
    const userSnap = await this.fs.collection("users").doc(doctor.userId).get();
    const user = userSnap.exists ? (userSnap.data() as UserDoc) : undefined;
    return {
      userId: doctor.userId,
      slug: doctor.slug,
      city: doctor.city,
      consultationFee: doctor.consultationFee,
      requiresApproval: doctor.requiresApproval ?? true,
      name: user?.name ?? "",
      specialties: specialtySnaps
        .filter((snap) => snap.exists)
        .map((snap) => (snap.data() as SpecialtyDoc).name),
    };
  }

  private assembleAppointmentRecord(
    doc: AppointmentDoc
  ): Omit<AppointmentRecord, "doctor"> & { doctorId: string } {
    return {
      id: doc.id,
      referenceCode: doc.referenceCode,
      doctorId: doc.doctorId,
      chamberId: doc.chamberId ?? null,
      chamberName: doc.chamberName ?? null,
      patientId: doc.patientId ?? null,
      patientName: doc.patientName,
      patientPhone: doc.patientPhone,
      patientAge: doc.patientAge ?? null,
      patientGender: doc.patientGender ?? null,
      notes: doc.notes ?? null,
      slotStart: doc.slotStart,
      slotEnd: doc.slotEnd,
      type: doc.type,
      status: doc.status,
      bookingMode: doc.bookingMode,
      fee: doc.fee,
      currency: doc.currency,
      doctorNote: doc.doctorNote ?? null,
      consultationNote: doc.consultationNote ?? null,
      paymentStatus: doc.paymentStatus ?? "NOT_REQUIRED",
      consultationStatus: doc.consultationStatus ?? "NOT_STARTED",
      refundStatus: doc.refundStatus ?? "NONE",
      patientType: doc.patientType ?? null,
      feeSettingsVersion: doc.feeSettingsVersion ?? null,
      pricingBasis: doc.pricingBasis ?? null,
      pricedAt: doc.pricedAt ?? null,
      idempotencyKey: doc.idempotencyKey ?? null,
      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt,
    };
  }

  /** Fetch one appointment doc by its stable logical id. */
  private async getAppointmentDoc(id: string) {
    const snap = await this.fs
      .collection("appointments")
      .where("id", "==", id)
      .limit(1)
      .get();
    if (snap.empty) return null;
    return { ref: snap.docs[0].ref, data: snap.docs[0].data() as AppointmentDoc };
  }

  private async withDoctorJoin(doc: AppointmentDoc): Promise<AppointmentRecord> {
    const join = await this.loadDoctorJoin(doc.doctorId);
    return { ...this.assembleAppointmentRecord(doc), doctor: join };
  }

  // ── Auth / users / sessions ──────────────────────────────────────

  async findUserByEmail(email: string): Promise<AuthUserWithCredentials | null> {
    const snap = await this.fs
      .collection("users")
      .where("email", "==", email)
      .limit(1)
      .get();
    if (snap.empty) return null;
    const doc = snap.docs[0];
    const user = doc.data() as UserDoc;
    // Resolve the 1:1 doctor profile (single indexed equality).
    const profileSnap = await this.fs
      .collection("doctors")
      .where("userId", "==", doc.id)
      .limit(1)
      .get();
    const profile = profileSnap.empty
      ? null
      : (profileSnap.docs[0].data() as DoctorDoc);
    return {
      id: doc.id,
      email: user.email,
      passwordHash: user.passwordHash,
      name: user.name,
      phone: user.phone ?? null,
      role: user.role,
      status: user.status ?? "ACTIVE",
      provider: user.provider ?? "credentials",
      phoneVerified: user.phoneVerified ?? false,
      avatarUrl: user.avatarUrl ?? null,
      doctorSlug: profile?.slug ?? null,
      verificationStatus: profile?.verificationStatus ?? null,
    };
  }

  async getUserById(id: string): Promise<AuthUser | null> {
    const snap = await this.fs.collection("users").doc(id).get();
    if (!snap.exists) return null;
    const user = snap.data() as UserDoc;
    // Resolve the 1:1 doctor profile (single indexed equality).
    const profileSnap = await this.fs
      .collection("doctors")
      .where("userId", "==", id)
      .limit(1)
      .get();
    const profile = profileSnap.empty
      ? null
      : (profileSnap.docs[0].data() as DoctorDoc);
    return {
      id: snap.id,
      email: user.email,
      name: user.name,
      phone: user.phone ?? null,
      role: user.role,
      status: user.status ?? "ACTIVE",
      provider: user.provider ?? "credentials",
      phoneVerified: user.phoneVerified ?? false,
      avatarUrl: user.avatarUrl ?? null,
      doctorSlug: profile?.slug ?? null,
      verificationStatus: profile?.verificationStatus ?? null,
    };
  }

  async findUserByPhone(phone: string): Promise<AuthUserWithCredentials | null> {
    const normalized = canonicalPhone(phone);
    // ONE indexed equality on a canonical-ish phone; fallback full-scan compare
    // normalized (phones are stored as given — demo-scale, see header tradeoff).
    let snap = await this.fs
      .collection("users")
      .where("phone", "==", phone)
      .get();
    if (snap.empty) {
      const all = await this.fs.collection("users").get();
      snap = {
        empty: all.empty,
        docs: all.docs.filter(
          (d) => canonicalPhone((d.data() as UserDoc).phone ?? "") === normalized
        ),
      } as typeof snap;
    }
    if (snap.empty || snap.docs.length === 0) return null;
    // Deterministic preference when (legacy) duplicate phones exist: an
    // ACTIVE, phone-verified account wins — OTP login and password reset
    // then operate on a predictable account instead of doc order.
    const ranked = [...snap.docs].sort((a, b) => {
      const score = (doc: typeof a) => {
        const u = doc.data() as UserDoc;
        return (u.phoneVerified ? 2 : 0) + ((u.status ?? "ACTIVE") === "ACTIVE" ? 1 : 0);
      };
      return score(b) - score(a);
    });
    const doc = ranked[0];
    return this.findUserByEmail((doc.data() as UserDoc).email);
  }

  private async getUserDocRef(id: string) {
    const ref = this.fs.collection("users").doc(id);
    const snap = await ref.get();
    if (!snap.exists) throw new Error(`User ${id} not found.`);
    return { ref, data: snap.data() as UserDoc };
  }

  private async toAuthUserById(id: string): Promise<AuthUser> {
    const { data } = await this.getUserDocRef(id);
    const profileSnap = await this.fs
      .collection("doctors")
      .where("userId", "==", id)
      .limit(1)
      .get();
    const profile = profileSnap.empty
      ? null
      : (profileSnap.docs[0].data() as DoctorDoc);
    return {
      id,
      email: data.email,
      name: data.name,
      phone: data.phone ?? null,
      role: data.role,
      status: data.status ?? "ACTIVE",
      provider: data.provider ?? "credentials",
      phoneVerified: data.phoneVerified ?? false,
      avatarUrl: data.avatarUrl ?? null,
      doctorSlug: profile?.slug ?? null,
      verificationStatus: profile?.verificationStatus ?? null,
    };
  }

  async findOrCreatePhoneUser(input: CreatePhoneUserInput): Promise<{ user: AuthUser; created: boolean }> {
    const existing = await this.findUserByPhone(input.phone);
    if (existing) {
      const { ref } = await this.getUserDocRef(existing.id);
      await ref.update({ phoneVerified: true, updatedAt: new Date().toISOString() });
      return { user: await this.toAuthUserById(existing.id), created: false };
    }
    const id = randomUUID();
    const now = new Date().toISOString();
    await this.fs.collection("users").doc(id).set({
      email: input.email,
      passwordHash: "",
      name: input.name,
      phone: input.phone,
      role: "PATIENT",
      status: "ACTIVE",
      provider: "phone",
      phoneVerified: true,
      avatarUrl: null,
      createdAt: now,
      updatedAt: now,
    });
    return { user: await this.toAuthUserById(id), created: true };
  }

  async upsertGoogleUser(input: UpsertGoogleUserInput): Promise<{ user: AuthUser; created: boolean }> {
    const existing = await this.findUserByEmail(input.email);
    if (existing) {
      const { ref } = await this.getUserDocRef(existing.id);
      await ref.update({
        provider: "google",
        ...(input.avatarUrl ? { avatarUrl: input.avatarUrl } : {}),
        updatedAt: new Date().toISOString(),
      });
      return { user: await this.toAuthUserById(existing.id), created: false };
    }
    const id = randomUUID();
    const now = new Date().toISOString();
    await this.fs.collection("users").doc(id).set({
      email: input.email,
      passwordHash: "",
      name: input.name,
      phone: null,
      role: "PATIENT",
      status: "ACTIVE",
      provider: "google",
      phoneVerified: false,
      avatarUrl: input.avatarUrl,
      createdAt: now,
      updatedAt: now,
    });
    return { user: await this.toAuthUserById(id), created: true };
  }

  async updateUserProfile(userId: string, patch: UserProfilePatch): Promise<AuthUser> {
    const { ref } = await this.getUserDocRef(userId);
    const updates: Record<string, unknown> = { updatedAt: new Date().toISOString() };
    for (const [key, value] of Object.entries(patch)) {
      if (value !== undefined) updates[key] = value;
    }
    await ref.update(updates);
    this.invalidateDirectory(); // name/phone/avatar surface on doctor cards
    return this.toAuthUserById(userId);
  }

  async updateUserPassword(userId: string, passwordHash: string): Promise<void> {
    const { ref } = await this.getUserDocRef(userId);
    await ref.update({ passwordHash, updatedAt: new Date().toISOString() });
  }

  async setUserPhoneVerified(userId: string): Promise<void> {
    const { ref } = await this.getUserDocRef(userId);
    await ref.update({ phoneVerified: true, updatedAt: new Date().toISOString() });
  }

  async updateUserStatus(userId: string, status: string): Promise<void> {
    const { ref } = await this.getUserDocRef(userId);
    await ref.update({ status, updatedAt: new Date().toISOString() });
  }

  async createPatientUser(input: CreatePatientUserInput): Promise<AuthUser> {
    const id = randomUUID();
    const now = new Date().toISOString();
    await this.fs
      .collection("users")
      .doc(id)
      .set({
        email: input.email,
        passwordHash: input.passwordHash,
        name: input.name,
        phone: input.phone,
        dateOfBirth: input.dateOfBirth ?? null,
        presentAddress: input.presentAddress ?? null,
        permanentAddress: input.permanentAddress ?? null,
        role: "PATIENT",
        status: "ACTIVE",
        provider: "credentials",
        phoneVerified: false,
        createdAt: now,
        updatedAt: now,
      });
    return {
      id,
      email: input.email,
      name: input.name,
      phone: input.phone,
      role: "PATIENT",
      status: "ACTIVE",
      provider: "credentials",
      phoneVerified: false,
      avatarUrl: null,
      doctorSlug: null,
      verificationStatus: null,
    };
  }

  async createDoctorAccount(input: CreateDoctorAccountInput): Promise<AuthUser> {
    const userId = randomUUID();
    const doctorId = randomUUID();
    const now = new Date().toISOString();
    // Atomic batch: user + profile + specialty link (mirrors the Prisma
    // nested create). Email uniqueness was checked by the caller; Firestore
    // has no native unique field at demo scale (documented tradeoff).
    const batch = this.fs.batch();
    batch.set(this.fs.collection("users").doc(userId), {
      email: input.email,
      passwordHash: input.passwordHash,
      name: input.name,
      phone: input.phone,
      role: "DOCTOR",
      status: "ACTIVE",
      provider: "credentials",
      phoneVerified: false,
      createdAt: now,
      updatedAt: now,
    });
    batch.set(this.fs.collection("doctors").doc(doctorId), {
      userId,
      slug: input.profile.slug,
      bio: input.profile.bio,
      experienceYears: input.profile.experienceYears,
      consultationFee: input.profile.consultationFee,
      followUpFee: input.profile.followUpFee,
      videoConsultFee: input.profile.videoConsultFee,
      regNumber: input.profile.regNumber,
      verificationStatus: input.profile.verificationStatus,
      verificationNote: null,
      verifiedAt: null,
      city: input.profile.city,
      country: "Bangladesh",
      chamberAddress: input.profile.chamberAddress,
      languages: input.profile.languages,
      supportsVideo: input.profile.supportsVideo,
      requiresApproval: input.profile.requiresApproval,
      photoUrl: null,
      hospitalId: input.profile.hospitalId,
      specialtyIds: [input.specialtyId],
      createdAt: now,
      updatedAt: now,
    });
    await batch.commit();
    this.invalidateDirectory(); // new doctor appears in the public directory
    return {
      id: userId,
      email: input.email,
      name: input.name,
      phone: input.phone,
      role: "DOCTOR",
      status: "ACTIVE",
      provider: "credentials",
      phoneVerified: false,
      avatarUrl: null,
      doctorSlug: input.profile.slug,
      verificationStatus: input.profile.verificationStatus,
    };
  }

  async createSession(token: string, userId: string, expiresAtIso: string): Promise<void> {
    // token IS the doc id → unique by construction. create() (not set()) so a
    // token collision surfaces as an error, like the Prisma unique column.
    await this.fs
      .collection("sessions")
      .doc(token)
      .create({ userId, expiresAt: expiresAtIso, createdAt: new Date().toISOString() });
  }

  async getSessionUser(token: string): Promise<SessionRecord | null> {
    const snap = await this.fs.collection("sessions").doc(token).get();
    if (!snap.exists) return null;
    const session = snap.data() as { userId: string; expiresAt: string; createdAt: string };
    const userSnap = await this.fs
      .collection("users")
      .doc(session.userId)
      .get();
    if (!userSnap.exists) return null;
    const user = userSnap.data() as UserDoc;
    const profileSnap = await this.fs
      .collection("doctors")
      .where("userId", "==", userSnap.id)
      .limit(1)
      .get();
    const profile = profileSnap.empty
      ? null
      : (profileSnap.docs[0].data() as DoctorDoc);
    // NOTE: in Firestore mode the session "id" is the token (= doc id).
    return {
      id: token,
      token,
      userId: session.userId,
      expiresAt: session.expiresAt,
      createdAt: session.createdAt,
      user: {
        id: userSnap.id,
        name: user.name,
        email: user.email,
        role: user.role,
        status: user.status ?? "ACTIVE",
        provider: user.provider ?? "credentials",
        phone: user.phone ?? null,
        phoneVerified: user.phoneVerified ?? false,
        avatarUrl: user.avatarUrl ?? null,
        doctorSlug: profile?.slug ?? null,
        verificationStatus: profile?.verificationStatus ?? null,
      },
    };
  }

  async deleteSessionById(id: string): Promise<void> {
    // In Firestore mode the session doc id is the token (see getSessionUser).
    await this.fs.collection("sessions").doc(id).delete();
  }

  async deleteSessionsByToken(token: string): Promise<void> {
    await this.fs.collection("sessions").doc(token).delete();
  }

  async deleteSessionsByUser(userId: string): Promise<number> {
    // Password change/reset revocation: sessions are keyed by token, so query
    // by userId and delete each doc.
    const snap = await this.fs
      .collection("sessions")
      .where("userId", "==", userId)
      .get();
    await Promise.all(snap.docs.map((doc) => doc.ref.delete()));
    return snap.size;
  }

  // ── Reference data ───────────────────────────────────────────────────

  async findSpecialtyBySlug(slug: string): Promise<SpecialtyRecord | null> {
    const snap = await this.fs
      .collection("specialties")
      .where("slug", "==", slug)
      .limit(1)
      .get();
    if (snap.empty) return null;
    const doc = snap.docs[0];
    const specialty = doc.data() as SpecialtyDoc;
    return {
      id: doc.id,
      name: specialty.name,
      nameBn: specialty.nameBn ?? null,
      slug: specialty.slug,
      icon: specialty.icon ?? null,
    };
  }

  async getSpecialtiesWithDoctorCounts(publicStatuses: string[]) {
    const [specialtiesSnap, doctorsSnap] = await Promise.all([
      this.fs.collection("specialties").get(),
      this.fs.collection("doctors").get(),
    ]);
    const publicDoctorSpecialties = doctorsSnap.docs
      .map((doc) => doc.data() as DoctorDoc)
      .filter((doc) => publicStatuses.includes(doc.verificationStatus))
      .flatMap((doc) => doc.specialtyIds ?? []);
    return specialtiesSnap.docs.map((doc) => {
      const specialty = doc.data() as SpecialtyDoc;
      return {
        id: doc.id,
        name: specialty.name,
        nameBn: specialty.nameBn ?? null,
        slug: specialty.slug,
        icon: specialty.icon ?? null,
        doctorCount: publicDoctorSpecialties.filter((sid) => sid === doc.id).length,
      };
    });
  }

  async getReferenceMeta(publicStatuses: string[]): Promise<ReferenceMeta> {
    const [doctorsSnap, specialtiesSnap, hospitalsSnap] = await Promise.all([
      this.fs.collection("doctors").get(),
      this.fs.collection("specialties").get(),
      this.fs.collection("hospitals").get(),
    ]);
    const doctors = doctorsSnap.docs.map((doc) => doc.data() as DoctorDoc);
    const cities = [
      ...new Set(
        doctors
          .filter((doc) => publicStatuses.includes(doc.verificationStatus))
          .map((doc) => doc.city)
      ),
    ];
    return {
      cities,
      verifiedDoctors: doctors.filter((d) => d.verificationStatus === "VERIFIED").length,
      pendingDoctors: doctors.filter((d) => d.verificationStatus === "PENDING").length,
      specialtyCount: specialtiesSnap.size,
      hospitalCount: hospitalsSnap.size,
    };
  }

  // ── Doctors ──────────────────────────────────────────────────────

  async searchDoctors(filters: SearchDoctorsFilters): Promise<DoctorRecord[]> {
    const ctx = await this.loadDirectoryContext();
    // At most ONE indexed equality: when a single status is requested (the
    // "verified only" filter) push it to Firestore; otherwise read the (small)
    // collection and filter the statuses in JS.
    const doctorsSnap =
      filters.statuses.length === 1
        ? await this.fs
            .collection("doctors")
            .where("verificationStatus", "==", filters.statuses[0])
            .get()
        : await this.fs.collection("doctors").get();
    return doctorsSnap.docs
      .map((doc) => ({ id: doc.id, data: doc.data() as DoctorDoc }))
      .filter(({ data }) => {
        if (!filters.statuses.includes(data.verificationStatus)) return false;
        if (filters.supportsVideo && !(data.supportsVideo ?? false)) return false;
        if (
          filters.maxFee !== undefined &&
          data.consultationFee > filters.maxFee
        ) {
          return false;
        }
        if (filters.specialtySlug) {
          const matches = (data.specialtyIds ?? []).some(
            (specialtyId) =>
              ctx.specialties.get(specialtyId)?.slug === filters.specialtySlug
          );
          if (!matches) return false;
        }
        return true;
      })
      .map(({ id, data }) => this.assembleDoctorRecord(id, data, ctx));
  }

  async getDoctorBySlug(slug: string): Promise<DoctorRecord | null> {
    const snap = await this.fs
      .collection("doctors")
      .where("slug", "==", slug)
      .limit(1)
      .get();
    if (snap.empty) return null;
    const ctx = await this.loadDirectoryContext();
    return this.assembleDoctorRecord(
      snap.docs[0].id,
      snap.docs[0].data() as DoctorDoc,
      ctx
    );
  }

  async getDoctorById(id: string): Promise<DoctorRecord | null> {
    const snap = await this.fs.collection("doctors").doc(id).get();
    if (!snap.exists) return null;
    const ctx = await this.loadDirectoryContext();
    return this.assembleDoctorRecord(id, snap.data() as DoctorDoc, ctx);
  }

  async getDoctorByUserId(userId: string): Promise<DoctorRecord | null> {
    const snap = await this.fs
      .collection("doctors")
      .where("userId", "==", userId)
      .limit(1)
      .get();
    if (snap.empty) return null;
    const ctx = await this.loadDirectoryContext();
    return this.assembleDoctorRecord(
      snap.docs[0].id,
      snap.docs[0].data() as DoctorDoc,
      ctx
    );
  }

  async getDoctorIdAndStatusBySlug(slug: string) {
    const snap = await this.fs
      .collection("doctors")
      .where("slug", "==", slug)
      .limit(1)
      .get();
    if (snap.empty) return null;
    const doc = snap.docs[0].data() as DoctorDoc;
    return { id: snap.docs[0].id, verificationStatus: doc.verificationStatus };
  }

  async doctorSlugExists(slug: string): Promise<boolean> {
    const snap = await this.fs
      .collection("doctors")
      .where("slug", "==", slug)
      .limit(1)
      .get();
    return !snap.empty;
  }

  async hospitalSlugExists(slug: string): Promise<boolean> {
    const snap = await this.fs
      .collection("hospitals")
      .where("slug", "==", slug)
      .limit(1)
      .get();
    return !snap.empty;
  }

  async applyDoctorProfile(userId: string, input: ApplyDoctorInput): Promise<AuthUser> {
    const { ref: userRef } = await this.getUserDocRef(userId);
    // Guard: an existing doctor profile for this user blocks re-application.
    const existingProfile = await this.fs
      .collection("doctors")
      .where("userId", "==", userId)
      .limit(1)
      .get();
    if (!existingProfile.empty) {
      throw new Error("This account already has a doctor profile.");
    }
    const doctorId = randomUUID();
    const now = new Date().toISOString();
    // Atomic batch: role promotion + doctor profile + specialty link.
    const batch = this.fs.batch();
    batch.update(userRef, { role: "DOCTOR", updatedAt: now });
    batch.set(this.fs.collection("doctors").doc(doctorId), {
      userId,
      slug: input.profile.slug,
      bio: input.profile.bio,
      experienceYears: input.profile.experienceYears,
      consultationFee: input.profile.consultationFee,
      followUpFee: input.profile.followUpFee,
      videoConsultFee: input.profile.videoConsultFee,
      regNumber: input.profile.regNumber,
      verificationStatus: input.profile.verificationStatus,
      verificationNote: null,
      verifiedAt: null,
      city: input.profile.city,
      country: "Bangladesh",
      chamberAddress: input.profile.chamberAddress,
      languages: input.profile.languages,
      supportsVideo: input.profile.supportsVideo,
      requiresApproval: input.profile.requiresApproval,
      photoUrl: null,
      hospitalId: input.profile.hospitalId,
      specialtyIds: [input.specialtyId],
      createdAt: now,
      updatedAt: now,
    });
    await batch.commit();
    this.invalidateDirectory(); // pending doctors surface in admin review queues
    return this.toAuthUserById(userId);
  }

  async applyHospitalProfile(userId: string, input: ApplyHospitalInput): Promise<AuthUser> {
    const { ref: userRef } = await this.getUserDocRef(userId);
    const existingHospital = await this.fs
      .collection("hospitals")
      .where("userId", "==", userId)
      .limit(1)
      .get();
    if (!existingHospital.empty) {
      throw new Error("This account already manages a hospital.");
    }
    const hospitalId = randomUUID();
    const now = new Date().toISOString();
    const batch = this.fs.batch();
    batch.update(userRef, { role: "HOSPITAL", updatedAt: now });
    batch.set(this.fs.collection("hospitals").doc(hospitalId), {
      userId,
      name: input.name,
      slug: input.slug,
      city: input.city,
      address: input.address,
      phone: input.phone,
      about: null,
      verificationStatus: "PENDING",
      verificationNote: null,
      verifiedAt: null,
      createdAt: now,
      updatedAt: now,
    });
    await batch.commit();
    return this.toAuthUserById(userId);
  }

  async updateDoctorProfile(id: string, patch: DoctorProfilePatch): Promise<DoctorRecord> {
    const ref = this.fs.collection("doctors").doc(id);
    const snap = await ref.get();
    if (!snap.exists) {
      throw new Error(`Doctor profile ${id} not found.`);
    }
    // Only defined keys are applied; `null` clears the field (Prisma semantics).
    const updates: Record<string, unknown> = { updatedAt: new Date().toISOString() };
    for (const [key, value] of Object.entries(patch)) {
      if (value !== undefined) updates[key] = value;
    }
    await ref.update(updates);
    this.invalidateDirectory();
    return this.getDoctorById(id).then((doctor) => {
      if (!doctor) throw new Error(`Doctor profile ${id} disappeared during update.`);
      return doctor;
    });
  }

  async listDoctors(options: ListDoctorsOptions): Promise<DoctorRecord[]> {
    const snap = options.verificationStatus
      ? await this.fs
          .collection("doctors")
          .where("verificationStatus", "==", options.verificationStatus)
          .get()
      : await this.fs.collection("doctors").get();
    const ctx = await this.loadDirectoryContext();
    const records = snap.docs.map((doc) =>
      this.assembleDoctorRecord(doc.id, doc.data() as DoctorDoc, ctx)
    );
    records.sort((a, b) =>
      options.order === "createdAtDesc"
        ? b.createdAt.localeCompare(a.createdAt)
        : a.createdAt.localeCompare(b.createdAt)
    );
    return records;
  }

  // ── Availability ─────────────────────────────────────────────────────

  private sortRules(
    rules: { id: string; data: AvailabilityRuleDoc }[]
  ): AvailabilityRuleRecord[] {
    return rules
      .sort(
        (a, b) =>
          a.data.dayOfWeek - b.data.dayOfWeek ||
          a.data.startMinute - b.data.startMinute
      )
      .map(({ id, data }) => ({
        id,
        doctorId: data.doctorId,
        dayOfWeek: data.dayOfWeek,
        startMinute: data.startMinute,
        endMinute: data.endMinute,
        isActive: data.isActive,
        chamberId: (data as { chamberId?: string | null }).chamberId ?? null,
        createdAt: data.createdAt,
      }));
  }

  async findActiveRulesForDay(doctorId: string, dayOfWeek: number) {
    // ONE indexed equality (doctorId); isActive/dayOfWeek filtered in JS.
    const snap = await this.fs
      .collection("availability_rules")
      .where("doctorId", "==", doctorId)
      .get();
    const rules = snap.docs
      .map((doc) => ({ id: doc.id, data: doc.data() as AvailabilityRuleDoc }))
      .filter(
        ({ data }) => data.isActive === true && data.dayOfWeek === dayOfWeek
      )
      .sort((a, b) => a.data.startMinute - b.data.startMinute);
    return rules.map(({ id, data }) => ({
      id,
      doctorId: data.doctorId,
      dayOfWeek: data.dayOfWeek,
      startMinute: data.startMinute,
      endMinute: data.endMinute,
      isActive: data.isActive,
      chamberId: (data as { chamberId?: string | null }).chamberId ?? null,
      createdAt: data.createdAt,
    }));
  }

  async listAvailabilityRules(doctorId: string) {
    const snap = await this.fs
      .collection("availability_rules")
      .where("doctorId", "==", doctorId)
      .get();
    return this.sortRules(
      snap.docs.map((doc) => ({
        id: doc.id,
        data: doc.data() as AvailabilityRuleDoc,
      }))
    );
  }

  async replaceAvailabilityRules(doctorId: string, rules: NewAvailabilityRule[]) {
    const collection = this.fs.collection("availability_rules");
    const existing = await collection.where("doctorId", "==", doctorId).get();
    const now = new Date().toISOString();
    // Atomic batch: delete the old docs + create the new ones with
    // deterministic ids `${doctorId}_${dayOfWeek}_${startMinute}` (the doc-id
    // equivalent of @@unique([doctorId, dayOfWeek, startMinute])).
    const batch = this.fs.batch();
    for (const doc of existing.docs) batch.delete(doc.ref);
    for (const rule of rules) {
      batch.set(collection.doc(`${doctorId}_${rule.dayOfWeek}_${rule.startMinute}`), {
        doctorId,
        dayOfWeek: rule.dayOfWeek,
        startMinute: rule.startMinute,
        endMinute: rule.endMinute,
        isActive: rule.isActive,
        chamberId: rule.chamberId ?? null,
        createdAt: now,
      });
    }
    await batch.commit();
    this.invalidateDirectory(); // availability drives nextAvailableLabel
    return this.listAvailabilityRules(doctorId);
  }

  // ── Appointments ─────────────────────────────────────────────────────

  async findActiveChamber(doctorId: string, chamberId: string) {
    // ONE indexed equality (doctorId); id & isActive filtered in JS to avoid
    // requiring an unlisted composite index in firestore.indexes.json.
    const snap = await this.fs
      .collection("chambers")
      .where("doctorId", "==", doctorId)
      .get();
    const match = snap.docs
      .map((doc) => doc.data() as { id: string; name: string; isActive?: boolean })
      .find((c) => c.id === chamberId && c.isActive === true);
    if (!match) return null;
    return { id: match.id, name: match.name };
  }

  async createAppointment(input: CreateAppointmentInput): Promise<AppointmentRecord> {
    const collection = this.fs.collection("appointments");
    const docId = appointmentDocId(input.doctorId, input.slotStart);
    const ref = collection.doc(docId);
    const now = new Date().toISOString();
    const data: AppointmentDoc = {
      id: randomUUID(),
      referenceCode: input.referenceCode,
      doctorId: input.doctorId,
      chamberId: input.chamberId ?? null,
      chamberName: null,
      patientId: input.patientId,
      patientName: input.patientName,
      patientPhone: input.patientPhone,
      patientAge: input.patientAge,
      patientGender: input.patientGender,
      notes: input.notes,
      slotStart: input.slotStart,
      slotEnd: input.slotEnd,
      type: input.type,
      status: input.status,
      bookingMode: input.bookingMode,
      fee: input.fee,
      currency: input.currency,
      doctorNote: null,
      consultationNote: null,
      paymentStatus: "NOT_REQUIRED",
      consultationStatus: "NOT_STARTED",
      refundStatus: "NONE",
      patientType: input.patientType ?? null,
      feeSettingsVersion: input.feeSettingsVersion ?? null,
      pricingBasis: input.pricingBasis ?? null,
      pricedAt: input.pricedAt ?? null,
      idempotencyKey: input.idempotencyKey ?? null,
      createdAt: now,
      updatedAt: now,
    };
    // IDEMPOTENT REPLAY (parity with the Prisma P2002-idempotencyKey path):
    // a retried submit whose first write won must replay the original
    // record, not surface as a spurious SlotConflictError.
    let replayedId: string | null = null;
    try {
      await this.fs.runTransaction(async (txn) => {
        if (input.idempotencyKey) {
          const replay = await txn.get(
            collection.where("idempotencyKey", "==", input.idempotencyKey).limit(1)
          );
          if (!replay.empty) {
            replayedId = (replay.docs[0].data() as AppointmentDoc).id;
            return;
          }
        }
        // DB-LEVEL DOUBLE-BOOKING GUARD: the doc id IS (doctorId, slotStart).
        // A doc at that id whose status is still BLOCKING means the slot is
        // taken. A leftover doc in a RELEASED status (REJECTED / CANCELLED_* /
        // EXPIRED) is dead occupancy — it is relocated to its own id-keyed doc
        // so the slot frees up without losing the historical row
        // (release-on-cancel parity with the Prisma slotKey design).
        const existing = await txn.get(ref);
        if (existing.exists) {
          const existingData = existing.data() as AppointmentDoc;
          if (isSlotBlockingStatus(existingData.status ?? "PENDING_APPROVAL")) {
            throw new SlotConflictError(
              "This slot was just booked by someone else. Please choose another slot."
            );
          }
          // Dead occupancy: relocate the released appointment to its own id.
          const releasedRef = collection.doc(existingData.id);
          txn.set(releasedRef, { ...existingData, id: existingData.id });
          txn.delete(ref);
        }
        const dup = await txn.get(
          collection.where("referenceCode", "==", input.referenceCode).limit(1)
        );
        if (!dup.empty) throw new ReferenceCodeCollisionError();
        txn.create(ref, data);
      });
    } catch (err) {
      if (err instanceof SlotConflictError || err instanceof ReferenceCodeCollisionError) {
        throw err;
      }
      if (isAlreadyExistsError(err)) {
        throw new SlotConflictError(
          "This slot was just booked by someone else. Please choose another slot."
        );
      }
      throw err;
    }
    if (replayedId) {
      const replayed = await this.getAppointmentById(replayedId);
      if (replayed) return replayed;
    }
    return this.withDoctorJoin(data);
  }

  async getAppointmentById(id: string): Promise<AppointmentRecord | null> {
    const doc = await this.getAppointmentDoc(id);
    if (!doc) return null;
    return this.withDoctorJoin(doc.data);
  }

  async findAppointmentByIdempotencyKey(key: string): Promise<AppointmentRecord | null> {
    const snap = await this.fs
      .collection("appointments")
      .where("idempotencyKey", "==", key)
      .limit(1)
      .get();
    if (snap.empty) return null;
    return this.withDoctorJoin(snap.docs[0].data() as AppointmentDoc);
  }

  // ── Doctor-wise fee system (docs/FEE_SYSTEM.md) ─────────────────────
  //
  // OWNER OVERRIDE (2026-11-23): the platform owner explicitly directed that
  // booking data persist in the project's Firestore database (medifindbd),
  // superseding the foreign-region freeze recorded under
  // docs/ARCHITECTURE_CORRECTIONS.md #5 ("make the data save in the Firestore
  // database"). The fee module and the booking engine therefore run on the
  // Firestore store with full Prisma parity below. The in-region
  // BOOKING_DATABASE_URL path remains the recommended production target
  // before commercial launch.

  private toFeeSettingsRecord(
    doctorId: string,
    doc: FeeSettingsDoc
  ): FeeSettingsRecord {
    return {
      id: doctorId,
      doctorId,
      newPatientFee: doc.newPatientFee,
      returningPatientFee: doc.returningPatientFee,
      returningValidityValue: doc.returningValidityValue,
      returningValidityUnit: doc.returningValidityUnit,
      followUpEnabled: doc.followUpEnabled,
      followUpFee: doc.followUpFee,
      followUpValidityValue: doc.followUpValidityValue,
      followUpValidityUnit: doc.followUpValidityUnit,
      version: doc.version,
      updatedAt: doc.updatedAt,
    };
  }

  private toPatientVisitRecord(id: string, doc: PatientVisitDoc): PatientVisitRecord {
    return {
      id,
      doctorId: doc.doctorId,
      appointmentId: doc.appointmentId,
      patientId: doc.patientId ?? null,
      patientPhone: doc.patientPhone,
      slotStart: doc.slotStart,
      completedAt: doc.completedAt,
      qualifying: doc.qualifying,
      paymentStatusAtCompletion: doc.paymentStatusAtCompletion,
      recordedAt: doc.recordedAt,
    };
  }

  /**
   * Visit-history identity match (docs/FEE_SYSTEM.md §2.1): the canonical
   * phone plus every normalization variant, so a patient's history can never
   * fork across phone spellings (017…, 88017…, +88017…). ONE indexed equality
   * (doctorId); the patient match + qualifying flag are applied in JavaScript
   * (no composite indexes — see header).
   */
  private async loadPatientVisits(
    doctorId: string,
    patient: PatientLookup,
    qualifyingOnly: boolean
  ): Promise<Array<{ id: string; doc: PatientVisitDoc }>> {
    if (!patient.patientId && !patient.phone) return [];
    const variants = new Set(
      [
        canonicalPhone(patient.phone),
        normalizePhone(patient.phone),
        patient.phone.trim(),
      ].filter((v) => v.length > 0)
    );
    const snap = await this.fs
      .collection("patient_visits")
      .where("doctorId", "==", doctorId)
      .get();
    return snap.docs
      .map((d) => ({ id: d.id, doc: d.data() as PatientVisitDoc }))
      .filter(
        ({ doc }) =>
          (qualifyingOnly ? doc.qualifying : true) &&
          ((patient.patientId !== null && doc.patientId === patient.patientId) ||
            variants.has(doc.patientPhone))
      )
      .sort((a, b) => b.doc.completedAt.localeCompare(a.doc.completedAt));
  }

  async getFeeSettings(doctorId: string): Promise<FeeSettingsRecord> {
    const ref = this.fs.collection("fee_settings").doc(doctorId);
    const existing = await ref.get();
    if (existing.exists) {
      return this.toFeeSettingsRecord(doctorId, existing.data() as FeeSettingsDoc);
    }

    // First read for this doctor — auto-create with platform defaults
    // (spec: new BDT 1000, returning BDT 600, 6 months) inside a transaction
    // so two concurrent readers cannot both write a v1 history row, and
    // record v1 in history so even implicit defaults are auditable.
    const now = new Date().toISOString();
    const defaults: FeeSettingsDoc = {
      doctorId,
      newPatientFee: FEE_DEFAULTS.NEW_PATIENT_FEE,
      returningPatientFee: FEE_DEFAULTS.RETURNING_PATIENT_FEE,
      returningValidityValue: FEE_DEFAULTS.RETURNING_VALIDITY_VALUE,
      returningValidityUnit: FEE_DEFAULTS.RETURNING_VALIDITY_UNIT,
      followUpEnabled: FEE_DEFAULTS.FOLLOW_UP_ENABLED,
      followUpFee: FEE_DEFAULTS.FOLLOW_UP_FEE,
      followUpValidityValue: FEE_DEFAULTS.FOLLOW_UP_VALIDITY_VALUE,
      followUpValidityUnit: FEE_DEFAULTS.FOLLOW_UP_VALIDITY_UNIT,
      version: 1,
      updatedAt: now,
    };
    return this.fs.runTransaction(async (txn) => {
      const fresh = await txn.get(ref);
      if (fresh.exists) {
        return this.toFeeSettingsRecord(doctorId, fresh.data() as FeeSettingsDoc);
      }
      txn.set(ref, defaults);
      txn.set(this.fs.collection("fee_history").doc(randomUUID()), {
        doctorId,
        version: defaults.version,
        newPatientFee: defaults.newPatientFee,
        returningPatientFee: defaults.returningPatientFee,
        returningValidityValue: defaults.returningValidityValue,
        returningValidityUnit: defaults.returningValidityUnit,
        followUpEnabled: defaults.followUpEnabled,
        followUpFee: defaults.followUpFee,
        followUpValidityValue: defaults.followUpValidityValue,
        followUpValidityUnit: defaults.followUpValidityUnit,
        changeReason: "Auto-created with platform defaults",
        changedBy: null,
        createdAt: now,
      });
      return this.toFeeSettingsRecord(doctorId, defaults);
    });
  }

  async updateFeeSettings(
    doctorId: string,
    input: UpdateFeeSettingsInput,
    actorId: string | null
  ): Promise<FeeSettingsRecord> {
    const now = new Date().toISOString();
    const ref = this.fs.collection("fee_settings").doc(doctorId);
    return this.fs.runTransaction(async (txn) => {
      const snap = await txn.get(ref);
      if (!snap.exists) {
        throw new Error("Fee settings row missing; read settings first.");
      }
      const current = snap.data() as FeeSettingsDoc;
      const version = current.version + 1;
      const next: FeeSettingsDoc = {
        doctorId,
        newPatientFee: input.newPatientFee,
        returningPatientFee: input.returningPatientFee,
        returningValidityValue: input.returningValidityValue,
        returningValidityUnit: input.returningValidityUnit,
        followUpEnabled: input.followUpEnabled,
        followUpFee: input.followUpFee,
        followUpValidityValue: input.followUpValidityValue,
        followUpValidityUnit: input.followUpValidityUnit,
        version,
        updatedAt: now,
      };

      txn.set(ref, next);

      // Immutable history row — confirmed appointments keep pointing at the
      // version they were priced under.
      txn.set(this.fs.collection("fee_history").doc(randomUUID()), {
        doctorId,
        version,
        newPatientFee: next.newPatientFee,
        returningPatientFee: next.returningPatientFee,
        returningValidityValue: next.returningValidityValue,
        returningValidityUnit: next.returningValidityUnit,
        followUpEnabled: next.followUpEnabled,
        followUpFee: next.followUpFee,
        followUpValidityValue: next.followUpValidityValue,
        followUpValidityUnit: next.followUpValidityUnit,
        changeReason: input.changeReason,
        changedBy: actorId,
        createdAt: now,
      });

      // Keep the legacy profile fields in sync so search/cards/admin keep
      // working unchanged (docs/FEE_SYSTEM.md §5).
      txn.update(this.fs.collection("doctors").doc(doctorId), {
        consultationFee: next.newPatientFee,
        followUpFee: next.followUpEnabled ? next.followUpFee : 0,
        updatedAt: now,
      });

      // Standing rule #5: a money-affecting configuration change is audited.
      txn.set(this.fs.collection("audit_logs").doc(randomUUID()), {
        actorId,
        action: "FEE_SETTINGS_UPDATED",
        entity: "DoctorFeeSettings",
        entityId: doctorId,
        meta: JSON.stringify({
          version,
          before: {
            newPatientFee: current.newPatientFee,
            returningPatientFee: current.returningPatientFee,
            returningValidityValue: current.returningValidityValue,
            returningValidityUnit: current.returningValidityUnit,
            followUpEnabled: current.followUpEnabled,
            followUpFee: current.followUpFee,
            followUpValidityValue: current.followUpValidityValue,
            followUpValidityUnit: current.followUpValidityUnit,
          },
          after: {
            newPatientFee: next.newPatientFee,
            returningPatientFee: next.returningPatientFee,
            returningValidityValue: next.returningValidityValue,
            returningValidityUnit: next.returningValidityUnit,
            followUpEnabled: next.followUpEnabled,
            followUpFee: next.followUpFee,
            followUpValidityValue: next.followUpValidityValue,
            followUpValidityUnit: next.followUpValidityUnit,
          },
          reason: input.changeReason,
        }),
        createdAt: now,
      });

      return this.toFeeSettingsRecord(doctorId, next);
    });
  }

  async listFeeSettingsHistory(
    doctorId: string,
    limit: number
  ): Promise<FeeSettingsHistoryRecord[]> {
    const snap = await this.fs
      .collection("fee_history")
      .where("doctorId", "==", doctorId)
      .get();
    return snap.docs
      .map((d) => ({ id: d.id, doc: d.data() as FeeHistoryDoc }))
      .sort((a, b) => b.doc.version - a.doc.version)
      .slice(0, Math.max(1, Math.min(limit, 200)))
      .map(({ id, doc }) => ({
        id,
        doctorId: doc.doctorId,
        version: doc.version,
        newPatientFee: doc.newPatientFee,
        returningPatientFee: doc.returningPatientFee,
        returningValidityValue: doc.returningValidityValue,
        returningValidityUnit: doc.returningValidityUnit,
        followUpEnabled: doc.followUpEnabled,
        followUpFee: doc.followUpFee,
        followUpValidityValue: doc.followUpValidityValue,
        followUpValidityUnit: doc.followUpValidityUnit,
        changeReason: doc.changeReason ?? null,
        changedBy: doc.changedBy ?? null,
        createdAt: doc.createdAt,
      }));
  }

  async findLatestQualifyingVisit(
    doctorId: string,
    patient: PatientLookup
  ): Promise<PatientVisitRecord | null> {
    const rows = await this.loadPatientVisits(doctorId, patient, true);
    return rows[0] ? this.toPatientVisitRecord(rows[0].id, rows[0].doc) : null;
  }

  async listPatientVisitsForDoctor(
    doctorId: string,
    patient: PatientLookup
  ): Promise<PatientVisitRecord[]> {
    const rows = (await this.loadPatientVisits(doctorId, patient, false)).slice(0, 100);
    return rows.map(({ id, doc }) => this.toPatientVisitRecord(id, doc));
  }

  async completeAppointmentWithVisit(
    id: string,
    input: { consultationNote: string | null }
  ): Promise<AppointmentRecord> {
    const found = await this.getAppointmentDoc(id);
    if (!found) throw new Error(`Appointment ${id} not found.`);
    const now = new Date().toISOString();
    const updated = await this.fs.runTransaction(async (txn) => {
      const fresh = await txn.get(found.ref);
      if (!fresh.exists) throw new Error(`Appointment ${id} not found.`);
      const data = fresh.data() as AppointmentDoc;

      // CONDITIONAL TRANSITION (status machine guard): only a CONFIRMED
      // appointment may be completed. Without this, a race between complete
      // and cancel/no-show could resurrect a cancelled appointment or turn a
      // NO_SHOW into a money-qualifying visit (docs/FEE_SYSTEM.md §2.2).
      if (data.status !== "CONFIRMED") {
        throw new StatusTransitionError(data.status);
      }

      // NOTE: Firestore transactions require ALL reads before ANY writes —
      // the visit upsert check below happens before txn.set calls.
      const visitRef = this.fs.collection("patient_visits").doc(id);
      const visitSnap = await txn.get(visitRef);

      // COMPLETED is a slot-BLOCKING status — the doc stays on its occupancy
      // id (parity: the Prisma write does not touch slotKey either).
      const next: AppointmentDoc = {
        ...data,
        status: "COMPLETED",
        consultationStatus: "COMPLETED",
        ...(input.consultationNote !== null
          ? { consultationNote: input.consultationNote }
          : {}),
        updatedAt: now,
      };
      txn.set(found.ref, next);

      // Upsert by appointmentId — safe to re-run. The create branch
      // snapshots qualifying/paymentStatusAtCompletion; the update branch
      // intentionally does NOT rewrite history (later payment changes never
      // alter an already-recorded visit).
      if (!visitSnap.exists) {
        txn.set(visitRef, {
          doctorId: data.doctorId,
          appointmentId: id,
          patientId: data.patientId ?? null,
          patientPhone: canonicalPhone(data.patientPhone),
          slotStart: data.slotStart,
          completedAt: now,
          qualifying:
            (data.paymentStatus ?? "NOT_REQUIRED") === "NOT_REQUIRED" ||
            (data.paymentStatus ?? "NOT_REQUIRED") === "PAID",
          paymentStatusAtCompletion: data.paymentStatus ?? "NOT_REQUIRED",
          recordedAt: now,
        });
      }
      return next;
    });
    return this.withDoctorJoin(updated);
  }

  async listAppointmentsByPatient(patientId: string) {
    const snap = await this.fs
      .collection("appointments")
      .where("patientId", "==", patientId)
      .get();
    const docs = snap.docs
      .map((doc) => doc.data() as AppointmentDoc)
      .sort((a, b) => b.slotStart.localeCompare(a.slotStart))
      .slice(0, 100);
    return Promise.all(docs.map((doc) => this.withDoctorJoin(doc)));
  }

  async listAppointmentsByDoctor(doctorId: string) {
    const snap = await this.fs
      .collection("appointments")
      .where("doctorId", "==", doctorId)
      .get();
    const join = await this.loadDoctorJoin(doctorId);
    return snap.docs
      .map((doc) => doc.data() as AppointmentDoc)
      .map((doc) => ({ ...this.assembleAppointmentRecord(doc), doctor: join }));
  }

  async findAppointmentsByReferenceCode(referenceCode: string, phone: string) {
    // referenceCode is stored uppercase (generator + seed), so an exact
    // equality on the uppercased input is equivalent to the case-insensitive
    // comparison used by the Prisma store. Phone compared normalized in JS.
    const snap = await this.fs
      .collection("appointments")
      .where("referenceCode", "==", referenceCode.toUpperCase())
      .get();
    const normalized = canonicalPhone(phone);
    const docs = snap.docs
      .map((doc) => doc.data() as AppointmentDoc)
      .filter((doc) => canonicalPhone(doc.patientPhone) === normalized)
      .sort((a, b) => b.slotStart.localeCompare(a.slotStart))
      .slice(0, 100);
    return Promise.all(docs.map((doc) => this.withDoctorJoin(doc)));
  }

  async findBlockingSlotStarts(doctorId: string, fromIso: string, toIso: string, statuses: string[]) {
    // ONE indexed equality (doctorId); range + status filtered in JS.
    const snap = await this.fs
      .collection("appointments")
      .where("doctorId", "==", doctorId)
      .get();
    return snap.docs
      .map((doc) => doc.data() as AppointmentDoc)
      .filter(
        (doc) =>
          statuses.includes(doc.status) &&
          doc.slotStart >= fromIso &&
          doc.slotStart < toIso
      )
      .map((doc) => doc.slotStart);
  }

  async updateAppointment(
    id: string,
    patch: AppointmentPatch,
    options?: UpdateAppointmentOptions
  ) {
    const current = await this.getAppointmentDoc(id);
    if (!current) throw new Error(`Appointment ${id} not found.`);

    // CONDITIONAL TRANSITION: reject when a concurrent actor already moved
    // the status out of the expected set (mirrors the Prisma updateMany
    // status filter — the API layer's pre-checks cannot close this race).
    if (
      options?.requireStatuses &&
      options.requireStatuses.length > 0 &&
      !options.requireStatuses.includes(current.data.status)
    ) {
      throw new StatusTransitionError(current.data.status);
    }

    const updates: Record<string, unknown> = {
      updatedAt: new Date().toISOString(),
    };
    if (patch.status !== undefined) updates.status = patch.status;
    if (patch.doctorNote !== undefined) updates.doctorNote = patch.doctorNote;
    if (patch.consultationNote !== undefined) updates.consultationNote = patch.consultationNote;
    if (patch.consultationStatus !== undefined) updates.consultationStatus = patch.consultationStatus;
    if (patch.paymentStatus !== undefined) updates.paymentStatus = patch.paymentStatus;

    // SLOT RELEASE: a released target status moves the appointment off its
    // occupancy doc id (appointments/{doctorId}_{slotStart}) to its own
    // id-keyed doc, freeing the slot for re-booking while keeping the row
    // (parity with the PrismaStore slotKey = null semantics).
    const releasing =
      patch.status !== undefined && !isSlotBlockingStatus(patch.status);
    const occupiesSlotDoc =
      current.ref.id === appointmentDocId(current.data.doctorId, current.data.slotStart);

    if (releasing && occupiesSlotDoc) {
      const data = { ...current.data, ...(updates as Partial<AppointmentDoc>) };
      await this.fs.runTransaction(async (txn) => {
        const fresh = await txn.get(current.ref);
        if (!fresh.exists) return; // moved concurrently — treat as done
        if (
          options?.requireStatuses &&
          !options.requireStatuses.includes(
            (fresh.data() as AppointmentDoc).status
          )
        ) {
          throw new StatusTransitionError((fresh.data() as AppointmentDoc).status);
        }
        txn.set(this.fs.collection("appointments").doc(id), data);
        txn.delete(current.ref);
      });
      return this.withDoctorJoin(data);
    }

    await current.ref.update(updates);
    return this.withDoctorJoin({ ...current.data, ...(updates as Partial<AppointmentDoc>) });
  }

  async expireStalePendingAppointments(doctorId: string): Promise<number> {
    // EXPIRED lifecycle: un-reviewed PENDING_APPROVAL requests whose slot has
    // passed sweep to EXPIRED (slot released) so they stop blocking the
    // calendar. Lazy sweep — called by slot/doctor-appointment reads, which
    // gate on isModuleEnabled("appointmentBooking"). Released appointments
    // are relocated off the {doctorId}_{slotStart} occupancy doc id to their
    // own id-keyed doc (parity with updateAppointment's release path).
    const snap = await this.fs
      .collection("appointments")
      .where("doctorId", "==", doctorId)
      .get();
    const nowIso = new Date().toISOString();
    const stale = snap.docs
      .map((doc) => ({ ref: doc.ref, data: doc.data() as AppointmentDoc }))
      .filter(
        ({ data }) =>
          data.status === "PENDING_APPROVAL" && data.slotStart < nowIso
      );
    if (stale.length === 0) return 0;
    const batch = this.fs.batch();
    for (const { ref, data } of stale) {
      const released: AppointmentDoc = {
        ...data,
        status: "EXPIRED",
        updatedAt: nowIso,
      };
      if (ref.id === appointmentDocId(data.doctorId, data.slotStart)) {
        batch.set(this.fs.collection("appointments").doc(data.id), released);
        batch.delete(ref);
      } else {
        // Defensive: a stale PENDING row already off its occupancy doc —
        // sweep in place.
        batch.update(ref, { status: "EXPIRED", updatedAt: nowIso });
      }
    }
    await batch.commit();
    return stale.length;
  }

  async rescheduleAppointment(
    id: string,
    slotStartIso: string,
    slotEndIso: string,
    resetToPendingApproval: boolean
  ) {
    const current = await this.getAppointmentDoc(id);
    if (!current) throw new Error(`Appointment ${id} not found.`);
    const newDocId = appointmentDocId(current.data.doctorId, slotStartIso);
    const now = new Date().toISOString();

    if (newDocId === current.ref.id) {
      // Defensive: same slot — update in place (route already rejects this).
      // Conditional statuses REQUIRED: without them a CANCELLED/COMPLETED
      // appointment rescheduled to its own slot would be silently reset to
      // PENDING_APPROVAL, resurrecting it (parity with the Prisma branch).
      return this.updateAppointment(
        id,
        {
          ...(resetToPendingApproval ? { status: "PENDING_APPROVAL" } : {}),
        },
        { requireStatuses: ["PENDING_APPROVAL", "CONFIRMED"] }
      );
    }

    // CONDITIONAL MOVE: only PENDING_APPROVAL / CONFIRMED appointments may
    // move — anything else (completed, cancelled, …) is a concurrent race.
    if (
      current.data.status !== "PENDING_APPROVAL" &&
      current.data.status !== "CONFIRMED"
    ) {
      throw new StatusTransitionError(current.data.status);
    }

    const newRef = this.fs.collection("appointments").doc(newDocId);
    const updated: AppointmentDoc = {
      ...current.data,
      slotStart: slotStartIso,
      slotEnd: slotEndIso,
      updatedAt: now,
      ...(resetToPendingApproval ? { status: "PENDING_APPROVAL" } : {}),
    };
    try {
      await this.fs.runTransaction(async (txn) => {
        // The new slot's doc id is the uniqueness guard: if it exists the
        // target slot is taken (SLOT_TAKEN), mirroring the Prisma P2002.
        const existing = await txn.get(newRef);
        if (existing.exists) {
          throw new SlotConflictError(
            "This slot was just booked by someone else. Please choose another slot."
          );
        }
        txn.create(newRef, updated); // create-semantics under concurrency
        txn.delete(current.ref); // free the old slot
      });
    } catch (err) {
      if (err instanceof SlotConflictError) throw err;
      if (isAlreadyExistsError(err)) {
        throw new SlotConflictError(
          "This slot was just booked by someone else. Please choose another slot."
        );
      }
      throw err;
    }
    return this.withDoctorJoin(updated);
  }

  // ── Reviews ──────────────────────────────────────────────────────────

  async listReviewsByDoctor(doctorId: string): Promise<ReviewRecord[]> {
    const snap = await this.fs
      .collection("reviews")
      .where("doctorId", "==", doctorId)
      .get();
    const reviews = snap.docs
      .map((doc) => ({ id: doc.id, data: doc.data() as ReviewDoc }))
      .sort((a, b) => b.data.createdAt.localeCompare(a.data.createdAt));
    const patientNames = new Map<string, string>();
    await Promise.all(
      reviews.map(async ({ data }) => {
        if (patientNames.has(data.patientId)) return;
        const userSnap = await this.fs
          .collection("users")
          .doc(data.patientId)
          .get();
        patientNames.set(
          data.patientId,
          userSnap.exists ? (userSnap.data() as UserDoc).name : ""
        );
      })
    );
    return reviews.map(({ id, data }) => ({
      id,
      doctorId: data.doctorId,
      patientId: data.patientId,
      rating: data.rating,
      comment: data.comment ?? null,
      createdAt: data.createdAt,
      patientName: patientNames.get(data.patientId) ?? "",
    }));
  }

  // ── Admin ────────────────────────────────────────────────────────────

  async getAdminStats() {
    const [usersSnap, doctorsSnap, appointmentsSnap] = await Promise.all([
      this.fs.collection("users").get(),
      this.fs.collection("doctors").get(),
      this.fs.collection("appointments").get(),
    ]);
    const users = usersSnap.docs.map((doc) => doc.data() as UserDoc);
    const doctors = doctorsSnap.docs.map((doc) => doc.data() as DoctorDoc);
    const appointments = appointmentsSnap.docs.map(
      (doc) => doc.data() as AppointmentDoc
    );
    return {
      totalUsers: users.length,
      totalPatients: users.filter((u) => u.role === "PATIENT").length,
      totalDoctors: doctors.length,
      verifiedDoctors: doctors.filter((d) => d.verificationStatus === "VERIFIED").length,
      pendingDoctors: doctors.filter((d) =>
        ["PENDING", "UNDER_REVIEW", "MORE_INFO"].includes(d.verificationStatus)
      ).length,
      totalAppointments: appointments.length,
      confirmedAppointments: appointments.filter((a) => a.status === "CONFIRMED").length,
      pendingApprovals: appointments.filter((a) => a.status === "PENDING_APPROVAL").length,
    };
  }

  async getPlatformSetting(key: string): Promise<string | null> {
    const snap = await this.fs.collection("platform_settings").doc(key).get();
    if (!snap.exists) return null;
    const data = snap.data() as { value?: string };
    return typeof data.value === "string" ? data.value : null;
  }

  async listPlatformSettings(prefix: string): Promise<{ key: string; value: string }[]> {
    const snap = await this.fs.collection("platform_settings").get();
    return snap.docs
      .filter((doc) => doc.id.startsWith(prefix))
      .map((doc) => {
        const data = doc.data() as { value?: string };
        return { key: doc.id, value: typeof data.value === "string" ? data.value : "" };
      })
      .filter((item) => item.value.length > 0);
  }

  async setPlatformSetting(key: string, value: string, updatedBy: string | null): Promise<void> {
    await this.fs.collection("platform_settings").doc(key).set({
      value,
      updatedBy,
      updatedAt: new Date().toISOString(),
    }, { merge: true });
  }

  async listAuditLogs(limit: number): Promise<AuditLogRecord[]> {
    // orderBy on a single field (+ limit) uses the automatic single-field index.
    const snap = await this.fs
      .collection("audit_logs")
      .orderBy("createdAt", "desc")
      .limit(limit)
      .get();
    const logs = snap.docs.map((doc) => ({
      id: doc.id,
      data: doc.data() as AuditLogDoc,
    }));
    const actorNames = new Map<string, string>();
    await Promise.all(
      logs.map(async ({ data }) => {
        if (!data.actorId || actorNames.has(data.actorId)) return;
        const userSnap = await this.fs.collection("users").doc(data.actorId).get();
        actorNames.set(
          data.actorId,
          userSnap.exists ? (userSnap.data() as UserDoc).name : ""
        );
      })
    );
    return logs.map(({ id, data }) => ({
      id,
      actorId: data.actorId ?? null,
      action: data.action,
      entity: data.entity,
      entityId: data.entityId ?? null,
      meta: data.meta ?? null,
      createdAt: data.createdAt,
      actorName: data.actorId ? actorNames.get(data.actorId) ?? null : null,
    }));
  }

  async createAuditLog(input: CreateAuditLogInput): Promise<void> {
    await this.fs
      .collection("audit_logs")
      .doc(randomUUID())
      .set({
        actorId: input.actorId,
        action: input.action,
        entity: input.entity,
        entityId: input.entityId,
        meta: input.meta,
        createdAt: new Date().toISOString(),
      });
  }

  // ── Phone OTP codes ─────────────────────────────────────────────────

  async createOtpCode(input: CreateOtpCodeInput): Promise<void> {
    // Invalidate previous active codes for (phone, purpose), then create.
    const existing = await this.fs
      .collection("otp_codes")
      .where("phone", "==", input.phone)
      .get();
    const batch = this.fs.batch();
    for (const doc of existing.docs) {
      const data = doc.data() as OtpCodeDoc;
      if (data.purpose === input.purpose && !data.consumed) {
        batch.update(doc.ref, { consumed: true });
      }
    }
    batch.set(this.fs.collection("otp_codes").doc(randomUUID()), {
      phone: input.phone,
      codeHash: input.codeHash,
      purpose: input.purpose,
      attempts: 0,
      consumed: false,
      expiresAt: input.expiresAtIso,
      createdAt: new Date().toISOString(),
    });
    await batch.commit();
  }

  async findActiveOtpCode(phone: string, purpose: string): Promise<ActiveOtpCode | null> {
    const snap = await this.fs
      .collection("otp_codes")
      .where("phone", "==", phone)
      .get();
    const active = snap.docs
      .map((doc) => ({ id: doc.id, data: doc.data() as OtpCodeDoc }))
      .filter(({ data }) => data.purpose === purpose && !data.consumed)
      .sort((a, b) => b.data.createdAt.localeCompare(a.data.createdAt))[0];
    if (!active) return null;
    if (new Date(active.data.expiresAt).getTime() <= Date.now()) return null;
    return {
      id: active.id,
      codeHash: active.data.codeHash,
      attempts: active.data.attempts ?? 0,
      expiresAt: active.data.expiresAt,
    };
  }

  async incrementOtpAttempts(id: string): Promise<void> {
    const ref = this.fs.collection("otp_codes").doc(id);
    const snap = await ref.get();
    if (!snap.exists) return;
    const data = snap.data() as OtpCodeDoc;
    await ref.update({ attempts: (data.attempts ?? 0) + 1 });
  }

  async consumeOtpCode(id: string): Promise<void> {
    await this.fs.collection("otp_codes").doc(id).update({ consumed: true });
  }

  // ── Notifications ───────────────────────────────────────────────────

  async createNotification(input: CreateNotificationInput): Promise<void> {
    await this.fs
      .collection("notifications")
      .doc(randomUUID())
      .set({
        userId: input.userId,
        type: input.type,
        title: input.title,
        body: input.body,
        meta: input.meta,
        readAt: null,
        createdAt: new Date().toISOString(),
      });
  }

  async listNotifications(userId: string, limit: number): Promise<NotificationRecord[]> {
    const snap = await this.fs
      .collection("notifications")
      .where("userId", "==", userId)
      .get();
    return snap.docs
      .map((doc) => ({ id: doc.id, data: doc.data() as NotificationDoc }))
      .sort((a, b) => b.data.createdAt.localeCompare(a.data.createdAt))
      .slice(0, limit)
      .map(({ id, data }) => ({
        id,
        userId: data.userId,
        type: data.type,
        title: data.title,
        body: data.body,
        meta: data.meta ?? null,
        readAt: data.readAt ?? null,
        createdAt: data.createdAt,
      }));
  }

  async countUnreadNotifications(userId: string): Promise<number> {
    const snap = await this.fs
      .collection("notifications")
      .where("userId", "==", userId)
      .get();
    return snap.docs.filter((doc) => (doc.data() as NotificationDoc).readAt == null).length;
  }

  async markNotificationRead(id: string, userId: string): Promise<boolean> {
    const ref = this.fs.collection("notifications").doc(id);
    const snap = await ref.get();
    if (!snap.exists) return false;
    const data = snap.data() as NotificationDoc;
    if (data.userId !== userId || data.readAt != null) return false;
    await ref.update({ readAt: new Date().toISOString() });
    return true;
  }

  async markAllNotificationsRead(userId: string): Promise<number> {
    const snap = await this.fs
      .collection("notifications")
      .where("userId", "==", userId)
      .get();
    const batch = this.fs.batch();
    const unread = snap.docs.filter((doc) => (doc.data() as NotificationDoc).readAt == null);
    for (const doc of unread) batch.update(doc.ref, { readAt: new Date().toISOString() });
    if (unread.length > 0) await batch.commit();
    return unread.length;
  }

  // ── Web-push (FCM) registration tokens ─────────────────────────────
  // Collection: push_tokens/{sha256(token)} — deterministic doc id keeps
  // upserts idempotent while never putting a raw token into a doc path.

  private pushTokenDocId(token: string): string {
    return createHash("sha256").update(token).digest("hex");
  }

  async upsertPushToken(userId: string, token: string, platform: string): Promise<void> {
    await this.fs
      .collection("push_tokens")
      .doc(this.pushTokenDocId(token))
      .set(
        { userId, token, platform, lastSeenAt: new Date().toISOString() },
        { merge: true }
      );
  }

  async removePushToken(token: string, ownerUserId?: string): Promise<void> {
    // Owner-scoped: a user may only unregister their own devices.
    const ref = this.fs.collection("push_tokens").doc(this.pushTokenDocId(token));
    if (!ownerUserId) {
      await ref.delete();
      return;
    }
    const snap = await ref.get();
    if (!snap.exists) return;
    if ((snap.data() as { userId?: string }).userId !== ownerUserId) return;
    await ref.delete();
  }

  async listPushTokens(userId: string): Promise<string[]> {
    const snap = await this.fs
      .collection("push_tokens")
      .where("userId", "==", userId)
      .limit(50)
      .get();
    return snap.docs.map((doc) => (doc.data() as { token: string }).token);
  }

  // ── Reviews (write + moderation) ────────────────────────────────

  async findReviewByDoctorAndPatient(doctorId: string, patientId: string): Promise<ReviewRecord | null> {
    const ref = this.fs.collection("reviews").doc(`${doctorId}_${patientId}`);
    const snap = await ref.get();
    if (!snap.exists) return null;
    const data = snap.data() as ReviewDoc;
    const userSnap = await this.fs.collection("users").doc(patientId).get();
    return {
      id: snap.id,
      doctorId: data.doctorId,
      patientId: data.patientId,
      rating: data.rating,
      comment: data.comment ?? null,
      createdAt: data.createdAt,
      patientName: userSnap.exists ? (userSnap.data() as UserDoc).name : "",
    };
  }

  async createReview(input: CreateReviewInput): Promise<ReviewRecord> {
    // Doc id = the (doctorId, patientId) uniqueness guard.
    const ref = this.fs.collection("reviews").doc(`${input.doctorId}_${input.patientId}`);
    const existing = await ref.get();
    if (existing.exists) throw new Error("Review already exists.");
    const now = new Date().toISOString();
    await ref.create({
      doctorId: input.doctorId,
      patientId: input.patientId,
      rating: input.rating,
      comment: input.comment,
      createdAt: now,
    });
    this.invalidateDirectory(); // rating aggregates change
    const userSnap = await this.fs.collection("users").doc(input.patientId).get();
    return {
      id: ref.id,
      doctorId: input.doctorId,
      patientId: input.patientId,
      rating: input.rating,
      comment: input.comment,
      createdAt: now,
      patientName: userSnap.exists ? (userSnap.data() as UserDoc).name : "",
    };
  }

  async listRecentReviews(limit: number): Promise<ModerationReviewRecord[]> {
    const [reviewsSnap, doctorsSnap, usersSnap] = await Promise.all([
      this.fs.collection("reviews").get(),
      this.fs.collection("doctors").get(),
      this.fs.collection("users").get(),
    ]);
    const doctorById = new Map(
      doctorsSnap.docs.map((doc) => [doc.id, doc.data() as DoctorDoc])
    );
    const userById = new Map(
      usersSnap.docs.map((doc) => [doc.id, doc.data() as UserDoc])
    );
    return reviewsSnap.docs
      .map((doc) => ({ id: doc.id, data: doc.data() as ReviewDoc }))
      .sort((a, b) => b.data.createdAt.localeCompare(a.data.createdAt))
      .slice(0, limit)
      .map(({ id, data }) => {
        const doctor = doctorById.get(data.doctorId);
        return {
          id,
          doctorId: data.doctorId,
          patientId: data.patientId,
          rating: data.rating,
          comment: data.comment ?? null,
          createdAt: data.createdAt,
          patientName: userById.get(data.patientId)?.name ?? "",
          doctorSlug: doctor?.slug ?? "",
          doctorName: doctor ? userById.get(doctor.userId)?.name ?? "" : "",
        };
      });
  }

  async deleteReview(id: string): Promise<boolean> {
    const ref = this.fs.collection("reviews").doc(id);
    const snap = await ref.get();
    if (!snap.exists) return false;
    await ref.delete();
    this.invalidateDirectory();
    return true;
  }

  // ── Hospitals (public directory) ────────────────────────────────

  async listHospitals(): Promise<HospitalRecord[]> {
    const [hospitalsSnap, doctorsSnap] = await Promise.all([
      this.fs.collection("hospitals").get(),
      this.fs.collection("doctors").get(),
    ]);
    const doctors = doctorsSnap.docs.map((doc) => doc.data() as DoctorDoc);
    return hospitalsSnap.docs
      .map((doc) => ({ id: doc.id, data: doc.data() as HospitalDoc & { phone?: string | null; about?: string | null } }))
      .sort((a, b) => a.data.city.localeCompare(b.data.city) || a.data.name.localeCompare(b.data.name))
      .map(({ id, data }) => ({
        id,
        name: data.name,
        slug: data.slug,
        city: data.city,
        address: data.address ?? null,
        phone: data.phone ?? null,
        about: data.about ?? null,
        type: (data as { type?: string }).type ?? "HOSPITAL",
        doctorCount: doctors.filter(
          (d) => d.hospitalId === id && ["VERIFIED", "PENDING"].includes(d.verificationStatus)
        ).length,
      }));
  }

  async getHospitalByUserId(userId: string): Promise<HospitalContextRecord | null> {
    const snap = await this.fs
      .collection("hospitals")
      .where("userId", "==", userId)
      .limit(1)
      .get();
    if (snap.empty) return null;
    const doc = snap.docs[0].data() as HospitalDoc & {
      verificationStatus?: string | null;
      verificationNote?: string | null;
    };
    return {
      id: snap.docs[0].id,
      name: doc.name,
      slug: doc.slug,
      city: doc.city,
      verificationStatus: doc.verificationStatus ?? null,
      verificationNote: doc.verificationNote ?? null,
    };
  }

  // ── Admin user directory ────────────────────────────────────────

  async listUsers(filters: { role?: string; q?: string }): Promise<AdminUserRecord[]> {
    const [usersSnap, doctorsSnap] = await Promise.all([
      filters.role
        ? this.fs.collection("users").where("role", "==", filters.role).get()
        : this.fs.collection("users").get(),
      this.fs.collection("doctors").get(),
    ]);
    const profileByUser = new Map<string, DoctorDoc>();
    for (const doc of doctorsSnap.docs) {
      const data = doc.data() as DoctorDoc;
      profileByUser.set(data.userId, data);
    }
    const q = filters.q?.trim().toLowerCase();
    return usersSnap.docs
      .map((doc) => ({ id: doc.id, data: doc.data() as UserDoc }))
      .filter(({ data }) =>
        q
          ? data.name.toLowerCase().includes(q) ||
            data.email.toLowerCase().includes(q) ||
            (data.phone ?? "").toLowerCase().includes(q)
          : true
      )
      .sort((a, b) => b.data.createdAt.localeCompare(a.data.createdAt))
      .slice(0, 500)
      .map(({ id, data }) => {
        const profile = profileByUser.get(id);
        return {
          id,
          name: data.name,
          email: data.email,
          phone: data.phone ?? null,
          role: data.role,
          status: data.status ?? "ACTIVE",
          provider: data.provider ?? "credentials",
          phoneVerified: data.phoneVerified ?? false,
          createdAt: data.createdAt,
          doctorSlug: profile?.slug ?? null,
          verificationStatus: profile?.verificationStatus ?? null,
        };
      });
  }
}
