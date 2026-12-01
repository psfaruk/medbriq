"use client";

/**
 * Health Library home (spec §6): category grid, searchable article list,
 * symptom + equipment hubs. Public — no account required.
 */

import { useState } from "react";
import { Search, BookOpen, Activity, Thermometer, X, Baby, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { useT, EmptyState, ErrorState, DemoNotice } from "@/components/app/shared/ui-kit";
import type { ArticleCategory } from "@/content";
import {
  Breadcrumbs,
  PortalLink,
  usePortalData,
  useTrackPageView,
} from "../shared";
import { ArticleCard, categoryLabel, type ArticleSummary } from "../home/sections";

type LibraryProgress = {
  targetTotal: number;
  publishedTotal: number;
  progressPercent: number;
  collections: Array<{ key: string; label: string; target: number; published: number; remaining: number; progressPercent: number }>;
};

type LibraryResponse = {
  items: ArticleSummary[];
  categories: ArticleCategory[];
  disclaimer: string;
  pagination?: { page: number; limit: number; total: number; totalPages: number; hasNextPage: boolean; hasPreviousPage: boolean };
};

export default function LibraryView({
  initial,
}: {
  initial?: { category?: string };
}) {
  const { t, lang } = useT();
  useTrackPageView("library");
  const [q, setQ] = useState("");
  const [category, setCategory] = useState<string>(initial?.category ?? "all");
  const [page, setPage] = useState(1);
  const query = new URLSearchParams({ page: String(page), limit: "18" });
  if (category !== "all") query.set("category", category);
  if (q.trim()) query.set("q", q.trim());

  const { data, loading, error, reload } = usePortalData<LibraryResponse>(
    `/api/v1/content/articles?${query.toString()}`,
    [page, category, q]
  );
  const progress = usePortalData<LibraryProgress>("/api/v1/content/stats");

  const items = data?.items ?? [];
  const pagination = data?.pagination;
  const categories = data?.categories ?? [];

  return (
    <main id="main" className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <Breadcrumbs items={[{ label: t("portal.library.title") }]} />
      <header className="mb-6">
        <h1 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
          {t("portal.library.title")}
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm text-muted-foreground sm:text-base">
          {t("portal.library.sub")}
        </p>
      </header>

      <div className="mb-6">
        <DemoNotice>
          Demo content — written for illustration. Every guide requires
          qualified medical review before any real public launch; each article
          shows its honest review status.
        </DemoNotice>
      </div>

      {progress.data && (
        <section aria-labelledby="library-progress-title" className="mb-7 rounded-2xl border border-border bg-card p-4 sm:p-5">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 id="library-progress-title" className="text-base font-bold text-foreground">Health Library coverage</h2>
              <p className="mt-1 text-xs text-muted-foreground">Published and publicly available records only — drafts and pending reviews are excluded.</p>
            </div>
            <p className="text-sm font-bold text-primary">{progress.data.publishedTotal} / {progress.data.targetTotal} published</p>
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted" role="progressbar" aria-label="Health Library published coverage" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress.data.progressPercent}>
            <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${progress.data.progressPercent}%` }} />
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
            {progress.data.collections.map((collection) => (
              <div key={collection.key} className="rounded-xl bg-muted/50 p-3">
                <p className="text-[11px] font-medium leading-snug text-muted-foreground">{collection.label}</p>
                <p className="mt-1 text-sm font-bold tabular-nums text-foreground">{collection.published} <span className="font-normal text-muted-foreground">/ {collection.target}</span></p>
                <p className="mt-0.5 text-[10px] text-muted-foreground">{collection.remaining} remaining</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Hubs */}
      <div className="mb-8 grid gap-4 sm:grid-cols-2">
        <PortalLink
          view={{ name: "symptoms" }}
          ctaLabel="library-symptoms-hub"
          className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#13A89E]/10 text-[#0f8f87]">
            <Activity className="h-6 w-6" aria-hidden="true" />
          </span>
          <span>
            <span className="block text-sm font-bold text-foreground group-hover:text-primary sm:text-base">
              {t("portal.library.symptomsHub")}
            </span>
            <span className="mt-0.5 block text-xs text-muted-foreground">
              {t("portal.library.symptomsHubDesc")}
            </span>
          </span>
        </PortalLink>
        <PortalLink
          view={{ name: "equipment" }}
          ctaLabel="library-equipment-hub"
          className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary-soft text-primary">
            <Thermometer className="h-6 w-6" aria-hidden="true" />
          </span>
          <span>
            <span className="block text-sm font-bold text-foreground group-hover:text-primary sm:text-base">
              {t("portal.library.equipmentHub")}
            </span>
            <span className="mt-0.5 block text-xs text-muted-foreground">
              {t("portal.library.equipmentHubDesc")}
            </span>
          </span>
        </PortalLink>
        <PortalLink
          view={{ name: "childrens-health" }}
          ctaLabel="library-childrens-hub"
          className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
            <Baby className="h-6 w-6" aria-hidden="true" />
          </span>
          <span>
            <span className="block text-sm font-bold text-foreground group-hover:text-primary sm:text-base">
              Children&apos;s Health
            </span>
            <span className="mt-0.5 block text-xs text-muted-foreground">
              Age-by-age visual gallery — newborn to adolescence.
            </span>
          </span>
        </PortalLink>
        <PortalLink
          view={{ name: "family-health" }}
          ctaLabel="library-family-hub"
          className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
            <Users className="h-6 w-6" aria-hidden="true" />
          </span>
          <span>
            <span className="block text-sm font-bold text-foreground group-hover:text-primary sm:text-base">
              Family &amp; Community Health
            </span>
            <span className="mt-0.5 block text-xs text-muted-foreground">
              Respectful visual education for families and communities.
            </span>
          </span>
        </PortalLink>
      </div>

      {/* Category chips */}
      <nav aria-label={t("portal.library.categories")} className="mb-5 flex flex-wrap gap-2">
        <CategoryChip
          label={t("portal.library.allCategories")}
          active={category === "all"}
          onClick={() => { setCategory("all"); setPage(1); }}
        />
        {categories.map((c) => (
          <CategoryChip
            key={c.slug}
            label={lang === "bn" ? c.nameBn : c.name}
            active={category === c.slug}
            onClick={() => { setCategory(c.slug); setPage(1); }}
          />
        ))}
      </nav>

      {/* Search */}
      <form
        role="search"
        aria-label="Search the health library"
        className="mb-6 flex gap-2"
        onSubmit={(e) => e.preventDefault()}
      >
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            value={q}
            onChange={(e) => { setQ(e.target.value); setPage(1); }}
            placeholder={t("portal.library.searchPlaceholder")}
            aria-label={t("portal.library.searchPlaceholder")}
            className="h-11 pl-9"
          />
        </div>
        {q && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={t("portal.doctor.clear")}
            onClick={() => { setQ(""); setPage(1); }}
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </Button>
        )}
      </form>

      {loading && !data && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Skeleton key={i} className="h-44 rounded-2xl" />
          ))}
        </div>
      )}
      {error && !data && <ErrorState message={error} onRetry={reload} />}
      {data && items.length === 0 && (
        <EmptyState
          icon={<BookOpen className="h-6 w-6" />}
          title={t("portal.library.noResults")}
          hint="Try another keyword or category."
          action={
            <Button
              size="sm"
              variant="outline"
              onClick={() => {
                setQ("");
                setCategory("all");
                setPage(1);
              }}
            >
              {t("portal.doctor.clear")}
            </Button>
          }
        />
      )}
      {data && items.length > 0 && (
        <>
          <p className="mb-4 text-sm font-semibold text-muted-foreground" aria-live="polite">
            {category === "all"
              ? `${pagination?.total ?? items.length} ${t("portal.library.latest").toLowerCase()}`
              : `${pagination?.total ?? items.length} in ${categoryLabel(category)}`}
          </p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
          {pagination && pagination.totalPages > 1 && (
            <nav className="mt-7 flex items-center justify-center gap-3" aria-label="Library pagination">
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={!pagination.hasPreviousPage || loading}
                onClick={() => setPage((current) => Math.max(1, current - 1))}
              >
                Previous
              </Button>
              <span className="text-sm text-muted-foreground" aria-live="polite">
                Page {pagination.page} of {pagination.totalPages}
              </span>
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={!pagination.hasNextPage || loading}
                onClick={() => setPage((current) => current + 1)}
              >
                Next
              </Button>
            </nav>
          )}
        </>
      )}
    </main>
  );
}

function CategoryChip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
        active
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-primary"
      }`}
    >
      {label}
    </button>
  );
}
