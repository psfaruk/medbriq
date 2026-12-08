import { db } from "@/lib/db";
import { storeKind } from "@/lib/data";
import { ok, handleRouteError } from "@/lib/api";
import { fsReadMeta } from "@/app/api/v2/_lib/firestore-v2";

export const dynamic = "force-dynamic";

/**
 * GET /api/v2/meta — public runtime configuration for the client:
 * feature flags, platform settings (support contacts, commission) and the
 * active country list. Lets the UI gate modules (telehealth, payments)
 * without hardcoding them (master prompt §7 Feature Flags).
 */
export async function GET() {
  try {
    if (storeKind() !== "prisma") {
      const meta = await fsReadMeta();
      return ok({
        flags: meta.flags,
        flagDetails: meta.flagDetails,
        settings: meta.settings,
        countries: meta.countries.map((c) => ({
          code: c.code,
          name: c.name,
          currency: c.currency,
          phoneCode: c.phoneCode,
          isActive: c.isActive,
        })),
      });
    }
    const [flags, settings, countries] = await Promise.all([
      db.featureFlag.findMany(),
      db.platformSetting.findMany(),
      db.country.findMany({ orderBy: { name: "asc" } }),
    ]);

    return ok({
      flags: Object.fromEntries(flags.map((f) => [f.key, f.enabled])),
      flagDetails: flags.map((f) => ({
        key: f.key,
        enabled: f.enabled,
        description: f.description,
        updatedAt: f.updatedAt.toISOString(),
      })),
      settings: Object.fromEntries(settings.map((s) => [s.key, s.value])),
      countries: countries.map((c) => ({
        code: c.code,
        name: c.name,
        currency: c.currency,
        phoneCode: c.phoneCode,
        isActive: c.isActive,
      })),
    });
  } catch (err) {
    return handleRouteError(err);
  }
}
