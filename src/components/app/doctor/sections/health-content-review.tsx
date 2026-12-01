"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, ClipboardCheck, RefreshCw, Send, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  EmptyState, ErrorState, LoadingCard, PageHeader, SectionCard,
} from "@/components/app/shared/ui-kit";
import { apiGet, apiPatch } from "@/lib/api-client";
import { useToast } from "@/hooks/use-toast";
import { errMessage } from "../helpers";

type ReviewItem = {
  key: string;
  title: string;
  category: string;
  editorReviewer: string | null;
  publishedAt: string;
  updatedAt: string;
};
type ReviewResponse = {
  items: ReviewItem[];
  reviewer: { name: string; registrationNumber: string };
  notice: string;
};

export default function HealthContentReviewSection() {
  const { toast } = useToast();
  const [data, setData] = useState<ReviewResponse | null>(null);
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [tick, setTick] = useState(0);

  const refresh = () => {
    setLoading(true);
    setTick((value) => value + 1);
  };

  useEffect(() => {
    let alive = true;
    apiGet<ReviewResponse>("/api/v1/doctor/content-review")
      .then((result) => {
        if (!alive) return;
        setData(result);
        setError(null);
      })
      .catch((reason: unknown) => {
        if (alive) setError(errMessage(reason));
      })
      .finally(() => {
        if (alive) setLoading(false);
      });
    return () => { alive = false; };
  }, [tick]);

  async function submit(item: ReviewItem, decision: "approve" | "request_changes") {
    const note = (notes[item.key] ?? "").trim();
    if (decision === "request_changes" && note.length < 8) {
      toast({ title: "Add a review note", description: "Explain what needs correction (at least 8 characters).", variant: "destructive" });
      return;
    }
    setBusy(item.key);
    try {
      await apiPatch(`/api/v1/admin/content/${encodeURIComponent(item.key)}`, {
        action: "medical_review",
        decision,
        ...(note ? { note } : {}),
      });
      toast({
        title: decision === "approve" ? "Review recorded" : "Changes requested",
        description: decision === "approve"
          ? "Your verified review decision has been recorded. This does not publish the content."
          : "The content has been returned to editorial review.",
      });
      refresh();
    } catch (reason) {
      toast({ title: "Could not save review", description: errMessage(reason), variant: "destructive" });
    } finally {
      setBusy(null);
    }
  }

  if (loading && !data) return <LoadingCard rows={4} />;
  if (error && !data) return <ErrorState message={error} onRetry={refresh} />;

  return (
    <div className="space-y-5">
      <PageHeader
        title="Health content review"
        subtitle="Independent medical review of educational library drafts awaiting a verified clinician."
      />
      {data ? (
        <SectionCard>
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <ShieldCheck className="h-4 w-4 text-primary" />
            <span className="font-semibold">{data.reviewer.name}</span>
            <span className="text-muted-foreground">· Registration {data.reviewer.registrationNumber}</span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{data.notice}</p>
        </SectionCard>
      ) : null}
      {data?.items.length ? (
        <div className="space-y-3">
          {data.items.map((item) => (
            <SectionCard key={item.key}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <h2 className="text-sm font-bold text-foreground">{item.title}</h2>
                  <p className="mt-1 text-xs text-muted-foreground">{item.category} · Editor: {item.editorReviewer ?? "Not recorded"}</p>
                  <p className="mt-1 text-[11px] text-muted-foreground">Last updated {item.updatedAt}</p>
                </div>
                <span className="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-[10px] font-bold text-amber-800">Medical review pending</span>
              </div>
              <div className="mt-3 space-y-2">
                <label htmlFor={`review-note-${item.key}`} className="text-xs font-semibold text-foreground">Review note (required when requesting changes)</label>
                <Textarea
                  id={`review-note-${item.key}`}
                  value={notes[item.key] ?? ""}
                  onChange={(event) => setNotes((current) => ({ ...current, [item.key]: event.target.value }))}
                  maxLength={1000}
                  rows={3}
                  placeholder="Record concise editorial/clinical corrections or context..."
                />
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                <Button size="sm" disabled={busy === item.key} onClick={() => submit(item, "approve")} className="gap-1.5">
                  <CheckCircle2 className="h-4 w-4" /> Approve review
                </Button>
                <Button size="sm" variant="outline" disabled={busy === item.key} onClick={() => submit(item, "request_changes")} className="gap-1.5">
                  <Send className="h-4 w-4" /> Request changes
                </Button>
              </div>
            </SectionCard>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={<ClipboardCheck className="h-6 w-6" />}
          title="No content awaiting medical review"
          hint="Items will appear here after an editor completes the first review and requests a medical review."
          action={<Button size="sm" variant="outline" onClick={refresh}><RefreshCw className="mr-1.5 h-4 w-4" /> Refresh</Button>}
        />
      )}
    </div>
  );
}
