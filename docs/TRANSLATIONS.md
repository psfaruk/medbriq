# Translations & Languages

MedBriq serves the UI in **4 languages**: English (`en`), Bengali (`bn`),
Hindi (`hi`) and Arabic (`ar`, right-to-left). The language switcher lives in
the portal header and on the auth screen; the choice is stored in
`localStorage` (`fmd.lang`) and applied instantly — no reload needed.

## Coverage map

| Layer | en | bn | hi | ar |
| --- | --- | --- | --- | --- |
| UI dictionary (754 keys, `src/lib/i18n.ts`) | ✅ | ✅ | ✅ | ✅ |
| Health Library record titles (`titleBn`/`nameBn`) | ✅ | ✅ | — | — |
| Health Library summaries (`summaryBn`) | ✅ | ✅ | — | — |
| Article key points (`keyPointsBn`) | ✅ | ✅ | — | — |
| Article/symptom/equipment full bodies | ✅ | 🔜 | — | — |
| Legal documents (`src/content/legal.ts`) | ✅ | ✅ | falls back to en | falls back to en |

— = intentionally falls back to English; 🔜 = translation in progress (see
"Finishing the remaining translations" below).

## How the layers fit together

1. **UI chrome** — every visible interface string goes through
   `useT()` → `translate(lang, key)` (`src/components/app/shared/ui-kit.tsx`).
   Missing keys fall back to English, then to the raw key — so a missing
   translation is visible but never crashes.
2. **Record-level content** — Health Library records carry optional Bengali
   fields next to the English ones (`titleBn`, `summaryBn`, `keyPointsBn`).
   Views render the Bengali field only when the active language is `bn` AND
   the field exists (same pattern as the pre-existing `titleBn`).
3. **Geo data** — `/api/v1/geo` returns `nameBn` for the 8 divisions and 64
   districts; the search filters and directory cascades display it in bn.
4. **RTL** — `RTL_LANGS = ["ar"]` (`src/lib/i18n.ts`); the app root sets
   `document.documentElement.dir` accordingly (`src/components/app/app.tsx`).

## Honesty rules (unchanged)

Machine-translated text is treated like AI-generated artwork: it ships with
the content's existing "educational content — medical review pending"
labeling, and the article detail view shows an explicit notice when only
part of a guide is translated. Never mark translated content as
professionally reviewed.

## Finishing the remaining translations

Bengali summaries + key points for all 304 published records were produced
by a batch translation pipeline. The same pipeline can be extended to the
full article bodies (`sections`, `whenToSeekHelp`) and to `hi`/`ar` record
fields:

1. Extract: `scripts/out/content-bn-source.json` shows the JSON shape
   (`collection`, `slug`, `summary`, `keyPoints`).
2. Translate per record (keep slugs unchanged; keep the same number of
   bullets for `keyPointsBn`).
3. Insert: `bun scripts/codemod-content-bn.ts` (reads
   `/home/z/my-project/scripts/out/content-bn-merged.json`; extend it to
   accept a target-language parameter when adding hi/ar).
4. Consume: `summaryBn`/`keyPointsBn` already flow through
   `src/app/api/v1/content/_lib/publications.ts` to every card + detail view,
   and Bengali search already matches on `summaryBn`.

## UI dictionary maintenance

- New screens must add their keys to **all four** dictionaries in
  `src/lib/i18n.ts` (en + bn + hi + ar). Unknown keys degrade gracefully.
- Legal docs (`src/content/legal.ts`) are `en | bn`; new languages read the
  English set until legal review of a translation exists.
