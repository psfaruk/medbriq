"use client";

/**
 * Children's health & family/community healthcare galleries (spec §5-6).
 * Every visual is an AI-generated illustrative scene — the view states this
 * prominently so images are never mistaken for photographs of real patients,
 * families or hospitals. Dignified, respectful portrayal is the rule.
 */

import { useMemo, useState } from "react";
import Image from "next/image";
import { Baby, Users, ArrowRight, Heart } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import type { GalleryItem } from "@/content";
import { useT, EmptyState, ErrorState } from "@/components/app/shared/ui-kit";
import { cn } from "@/lib/utils";
import {
  Breadcrumbs,
  EducationNotice,
  MedicalDisclaimerBox,
  PortalLink,
  usePortalData,
  useTrackPageView,
} from "../shared";

type GalleriesResponse = {
  children: GalleryItem[];
  family: GalleryItem[];
  aiIllustrationNotice: string;
};

function AiNotice({ text }: { text: string }) {
  return (
    <aside
      role="note"
      className="flex items-start gap-2.5 rounded-xl border border-border bg-muted/60 p-3.5 text-xs leading-relaxed text-muted-foreground"
    >
      <Heart className="mt-0.5 h-4 w-4 shrink-0 text-[#13A89E]" aria-hidden="true" />
      {text} They are respectful, dignified illustrations created for health
      education — not images of real people, and never evidence of a real
      facility or outcome.
    </aside>
  );
}

function GalleryCard({ item }: { item: GalleryItem }) {
  return (
    <figure className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative block aspect-[4/3] w-full overflow-hidden bg-accent">
        <Image
          src={item.image}
          alt={item.alt}
          fill
          sizes="(min-width: 1024px) 22rem, (min-width: 640px) 45vw, 92vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {item.ageGroup && (
          <span className="absolute left-2 top-2 rounded-full bg-[#172B4D]/80 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">
            {item.ageGroup}
          </span>
        )}
      </div>
      <figcaption className="flex flex-1 flex-col p-4">
        <span className="text-sm font-bold text-foreground">{item.caption}</span>
        {item.captionBn && (
          <span className="mt-0.5 text-xs font-medium text-[#0f8f87]">{item.captionBn}</span>
        )}
        <p className="mt-2 line-clamp-4 text-xs leading-relaxed text-muted-foreground">
          {item.description}
        </p>
        {item.related && (
          <PortalLink
            view={{ name: item.related.view, slug: item.related.slug } as never}
            ctaLabel="gallery-related-guide"
            className="mt-auto inline-flex items-center gap-1 pt-3 text-xs font-semibold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Read the related guide
            <ArrowRight className="h-3 w-3" aria-hidden="true" />
          </PortalLink>
        )}
      </figcaption>
    </figure>
  );
}

function CategoryChips({
  categories,
  active,
  onChange,
  counts,
}: {
  categories: string[];
  active: string | null;
  onChange: (c: string | null) => void;
  counts: Record<string, number>;
}) {
  return (
    <div className="mb-5 flex flex-wrap gap-2" role="group" aria-label="Filter gallery">
      <button
        type="button"
        onClick={() => onChange(null)}
        aria-pressed={active === null}
        className={cn(
          "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
          active === null
            ? "border-primary bg-primary text-primary-foreground"
            : "border-border bg-card text-muted-foreground hover:bg-muted"
        )}
      >
        All
      </button>
      {categories.map((c) => (
        <button
          key={c}
          type="button"
          onClick={() => onChange(active === c ? null : c)}
          aria-pressed={active === c}
          className={cn(
            "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
            active === c
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border bg-card text-muted-foreground hover:bg-muted"
          )}
        >
          {c} ({counts[c] ?? 0})
        </button>
      ))}
    </div>
  );
}

// ── Children's health gallery ─────────────────────────────────────────

export function ChildrensHealthView() {
  const { t, lang } = useT();
  useTrackPageView("childrens-health");
  const [category, setCategory] = useState<string | null>(null);
  const { data, loading, error, reload } = usePortalData<GalleriesResponse>(
    "/api/v1/content/galleries?kind=children"
  );

  const items = useMemo(
    () =>
      data
        ? data.children.filter((g) => !category || g.category === category)
        : [],
    [data, category]
  );

  const categories = useMemo(
    () => (data ? Array.from(new Set(data.children.map((g) => g.category))) : []),
    [data]
  );
  const counts = useMemo(() => {
    const c: Record<string, number> = {};
    data?.children.forEach((g) => {
      c[g.category] = (c[g.category] ?? 0) + 1;
    });
    return c;
  }, [data]);

  return (
    <main id="main" className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <Breadcrumbs
        items={[
          { label: t("portal.library.title"), view: { name: "library" } },
          { label: t("portal.gallery.childrensTitle") },
        ]}
      />
      <header className="mb-5">
        <h1 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
          {lang === "bn" ? (
            <>
              {t("portal.gallery.childrensTitle")}{" "}
              <span className="text-[#0f8f87]">Children&apos;s Health</span>
            </>
          ) : (
            <>
              Children&apos;s Health <span className="text-[#0f8f87]">{t("portal.gallery.childrensTitle")}</span>
            </>
          )}
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm text-muted-foreground sm:text-base">
          {t("portal.gallery.childrensSub")}
        </p>
      </header>

      <div className="mb-6 space-y-3">
        <EducationNotice>
          {t("portal.gallery.childrensNotice")}
        </EducationNotice>
        {data && <AiNotice text={data.aiIllustrationNotice} />}
      </div>

      {loading && !data && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Skeleton key={i} className="h-72 rounded-2xl" />
          ))}
        </div>
      )}
      {error && !data && <ErrorState message={error} onRetry={reload} />}
      {data && data.children.length === 0 && (
        <EmptyState icon={<Baby className="h-6 w-6" />} title={t("portal.gallery.empty")} />
      )}
      {data && data.children.length > 0 && (
        <>
          <CategoryChips
            categories={categories}
            active={category}
            onChange={setCategory}
            counts={counts}
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((g) => (
              <GalleryCard key={g.slug} item={g} />
            ))}
          </div>
        </>
      )}

      <div className="mt-8">
        <MedicalDisclaimerBox />
      </div>
    </main>
  );
}

// ── Family & community healthcare gallery ─────────────────────────────

export function FamilyHealthView({ community }: { community?: boolean }) {
  const { t, lang } = useT();
  useTrackPageView(community ? "community-health" : "family-health");
  const [category, setCategory] = useState<string | null>(community ? "Community health" : null);
  const { data, loading, error, reload } = usePortalData<GalleriesResponse>(
    "/api/v1/content/galleries?kind=family"
  );

  const items = useMemo(
    () => (data ? data.family.filter((g) => !category || g.category === category) : []),
    [data, category]
  );

  const categories = useMemo(
    () => (data ? Array.from(new Set(data.family.map((g) => g.category))) : []),
    [data]
  );
  const counts = useMemo(() => {
    const c: Record<string, number> = {};
    data?.family.forEach((g) => {
      c[g.category] = (c[g.category] ?? 0) + 1;
    });
    return c;
  }, [data]);

  return (
    <main id="main" className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <Breadcrumbs
        items={[
          { label: t("portal.library.title"), view: { name: "library" } },
          { label: community ? t("portal.gallery.communityTitle") : t("portal.gallery.familyTitle") },
        ]}
      />
      <header className="mb-5">
        <h1 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
          {community ? (
            lang === "bn" ? (
              <>
                {t("portal.gallery.communityTitle")}{" "}
                <span className="text-[#0f8f87]">Community Health</span>
              </>
            ) : (
              <>
                Community Health <span className="text-[#0f8f87]">{t("portal.gallery.communityTitle")}</span>
              </>
            )
          ) : lang === "bn" ? (
            <>
              {t("portal.gallery.familyTitle")}{" "}
              <span className="text-[#0f8f87]">Family Healthcare</span>
            </>
          ) : (
            <>
              Family Healthcare <span className="text-[#0f8f87]">{t("portal.gallery.familyTitle")}</span>
            </>
          )}
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm text-muted-foreground sm:text-base">
          {community
            ? t("portal.gallery.communitySub")
            : t("portal.gallery.familySub")}
        </p>
      </header>

      <div className="mb-6 space-y-3">
        <EducationNotice>
          {t("portal.gallery.familyNotice")}
        </EducationNotice>
        {data && <AiNotice text={data.aiIllustrationNotice} />}
      </div>

      {loading && !data && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Skeleton key={i} className="h-64 rounded-2xl" />
          ))}
        </div>
      )}
      {error && !data && <ErrorState message={error} onRetry={reload} />}
      {data && data.family.length === 0 && (
        <EmptyState icon={<Users className="h-6 w-6" />} title={t("portal.gallery.empty")} />
      )}
      {data && data.family.length > 0 && (
        <>
          <CategoryChips
            categories={categories}
            active={category}
            onChange={setCategory}
            counts={counts}
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((g) => (
              <GalleryCard key={g.slug} item={g} />
            ))}
          </div>
        </>
      )}

      <div className="mt-8">
        <MedicalDisclaimerBox />
      </div>
    </main>
  );
}
