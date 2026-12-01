# MedBriq 500+ Health Discovery Library — Product & Editorial Plan

## Goal

Build a public, image-led discovery library with **500+ individually addressable educational cards** across medical conditions, symptoms, medical equipment, diagnostic tests, and care/procedure explainers. Every card opens its own detailed page. The public homepage shows curated previews and category entry points; it must not dump 500 cards into one long landing page.

The 500+ target is a content target, not a claim about the current live catalogue. Do not display a "500+" badge or count until the published API actually returns at least 500 distinct, approved records.

## Proposed catalogue target (500 minimum)

| Collection | Target | What each entry covers |
|---|---:|---|
| Diseases & health conditions | 150 | Plain-language overview, common signs, risk factors, how clinicians assess it, broad management options, prevention, urgent warning signs, relevant specialties, sources |
| Symptoms & signs | 100 | What the symptom means, possible causes (not a diagnosis), associated symptoms, when to seek assessment, emergency red flags, relevant specialties |
| Medical machinery & equipment | 100 | What the device is, what it measures/does, how it works at a high level, common clinical uses, who operates it, limitations, safety and maintenance context |
| Tests, scans & reports | 100 | Why a test may be ordered, what happens during it, preparation only where authoritative and safe, what it measures, result limitations, follow-up with a clinician |
| Care pathways & procedures | 50 | What a care pathway/procedure is for, clinical setting, qualified professionals involved, broad stages, recovery/follow-up overview, risks/limitations and questions to ask the care team |
| **Total** | **500** | Every record has its own detail page and source list |

The categories above are editorial targets. Avoid duplicate entries that merely change wording or age group.

## Existing repository foundation

- Typed content contracts already exist in `src/content/types.ts` for articles, symptom guides and equipment guides.
- Existing public APIs expose articles, symptoms and equipment; publication filtering is server-side.
- Existing detail views and deep links are already present for symptoms and equipment.
- The content workflow supports `DRAFT → EDITOR_REVIEW → MEDICAL_REVIEW → APPROVED → PUBLISHED`.
- Medical reviewer fields must remain null until a qualified professional actually reviews the item. Never fabricate credentials, reviewers, approval dates, statistics or clinical claims.

Before implementation, inventory the actual unique slugs returned by the public APIs and reconcile them against source modules. Existing sample/draft records must not be counted as published.

## Implementation status — current branch

The following engineering work is now present on `feature/500-health-library`:

- Publication overrides are restricted to hiding/restoring records already marked `PUBLISHED`; they cannot bypass the version-controlled workflow. The Admin API rejects attempts to publish an ineligible item with HTTP 409, and the Admin UI disables that action.

- The article listing API supports server-side English/Bangla title and summary search, category filtering, and bounded page/limit responses. Requests beyond the last page are normalized to the final page.
- The public library client now sends search, category and page state to that API and renders 18 results per page with previous/next navigation; it no longer downloads the entire article catalogue to filter it in the browser.
- Article detail pages now add contextual education notes for conditions, tests/scans and care-process explainers. Existing symptom and equipment detail views remain in place.
- A repeatable catalogue audit command is available: `bun run audit:health-library`. It reports per-collection totals, duplicate slugs, missing summaries, malformed/non-HTTPS references, absent sources, missing images and published records without a recorded medical reviewer. Structural errors fail the command; editorial gaps remain visible warnings.
- Every article, symptom and equipment record now carries a record-specific illustration under `public/images/library/` with descriptive alt text, an HTTPS source URL, a declared licence (CC BY 4.0 for project-generated artwork), and an "AI-generated illustrative artwork" attribution shown on cards and detail pages. See `docs/HEALTH-LIBRARY-IMAGE-CURATION.md` for the `imageOrigin: "PROJECT_ORIGINAL_AI"` serving policy.
- Record status was moved from DRAFT to PUBLISHED (owner decision, 2026-12-02) so the educational catalogue and its artwork are visible on the public site. `medicalReviewer` remains null on every record - pages honestly show "Educational content - Medical review pending" - and the in-app editorial/medical review workflow is unchanged for completing that review.
- The 500+ roadmap remains a content target, not a badge: the live count comes from the published API. Current catalogue: 305 records across articles, symptoms and equipment.

### Still required before calling the library complete

- Run the catalogue audit and reconcile its findings; verify the actual public count against API output and publication overrides.
- Human suitability checks of the generated illustrations (clinical accuracy, dignity, no misleading resemblance to specific products); reject any asset that fails by setting `imageReviewStatus: "REJECTED"`.
- Complete qualified medical review of the published records through the in-app review workflow; reviewer fields must only be filled by real reviewers.
- Add richer structured aliases/body-system/specialty metadata and broaden search only when the content model is ready.
- Complete reviewer workflow checks; publication overrides are now restricted to hiding/restoring records already marked `PUBLISHED` and cannot bypass editorial or medical review.
- Add automated API/component tests and accessibility/performance checks on low-end Android/mobile layouts.
- Populate the 500-record target in reviewed batches. Do not generate bulk medical copy and publish it automatically.

## Required detail-page structure

### Disease / condition
1. Name in English and Bangla; short summary.
2. What the condition is (plain language).
3. Common signs and symptoms, with a non-diagnostic note.
4. Risk factors and prevention context.
5. How clinicians may assess it (not a self-diagnosis checklist).
6. Broad treatment/management categories, without personalised prescriptions or dosage advice.
7. When to arrange a routine clinical assessment.
8. Emergency warning signs and Bangladesh emergency guidance where relevant.
9. Relevant specialties and related library topics.
10. Authoring/review status, last updated date, and reputable references.

### Symptom
1. Meaning and common patterns.
2. Possible causes, explicitly not a diagnosis.
3. Other symptoms that may accompany it.
4. When professional assessment may be appropriate.
5. Clear urgent red flags.
6. Relevant specialties, related topics, sources and disclaimer.

### Medical equipment / machinery
1. Device name, Bangla name and a clear, licensed/owned image.
2. What the device is and what it does.
3. High-level working principle (non-operational where specialist operation is required).
4. What it measures or supports.
5. Common clinical settings and uses.
6. Who operates it / required professional oversight.
7. Limitations and what it cannot prove.
8. Patient-facing safety context and maintenance responsibility.
9. Related tests, conditions, specialties and sources.

### Test / scan / report
1. What the test is and why a clinician may request it.
2. What happens at a high level.
3. Preparation only when supported by a reliable source and safe to publish.
4. What is measured and what the result can/cannot establish.
5. Factors that may affect interpretation.
6. How to discuss results with a qualified clinician.
7. Related conditions, sources and disclaimer.

### Care process / procedure
1. Purpose and usual clinical context.
2. Which qualified team members are involved.
3. Broad stages in patient-friendly language.
4. Consent, privacy and patient questions.
5. Risks and limitations described proportionately.
6. Recovery and follow-up overview, without individualised instructions.
7. When to contact the care team urgently.
8. Sources and medical-review status.

## Visual/card requirements

- Each entry gets an individual card with title, category, concise summary, image/illustration, and a clear "Read details" action.
- Use a consistent 4:3 or 16:9 image system, accessible alt text, responsive image sizes, lazy loading below the fold, and a graceful fallback.
- Prefer genuine licensed repository assets, commissioned photography, or original medically accurate illustrations. Do not hotlink random images or use copyrighted search results without permission.
- Do not use a generic stock photo that falsely implies a named hospital, real clinician, real patient, or a specific procedure.
- Use distinct visuals where they materially improve understanding; where unique photos are not available, use a clearly illustrative diagram/icon rather than pretending a stock image is the actual device.
- Homepage should feature a few curated cards per category, search, category filters and "View all" links. Full catalogue belongs on dedicated hub pages with pagination or incremental loading, not 500 cards rendered at once.

## Search, filters and navigation

- Global library search should match English and Bangla titles, aliases, summaries and category labels.
- Filters: collection, specialty, body system, age context where relevant, and content status (public users see only published).
- Sort: relevance and recently updated; do not rank by medical severity.
- Related-content links must resolve to real published slugs.
- Detail pages must be deep-linkable, shareable, keyboard accessible and mobile-first.

## Editorial and clinical safety gates

- Use reputable primary/public-health references (e.g. WHO, Bangladesh DGHS, NHS, MedlinePlus, recognised professional bodies, peer-reviewed guidance).
- Every clinical claim needs a source; record source title, publisher and URL.
- No diagnosis based on symptoms, no personalised treatment plans, no medication dosing, no promises of cure, and no instructions for invasive procedures or operating clinical equipment.
- Emergency content must be locally appropriate, concise and reviewed.
- AI may assist with drafts and translation, but cannot mark content medically reviewed or publish it automatically.
- Workflow: research draft → editorial review → qualified medical review → approval → publish.
- Keep a visible "educational information only" notice and encourage consultation with qualified professionals.

## Delivery phases

1. **Inventory & data audit:** count unique published records by collection, identify duplicates, missing fields, broken images and missing sources.
2. **Content model:** add condition, test and care-process types/API routes while reusing symptom/equipment/article infrastructure where appropriate.
3. **Hub UX:** create searchable, filterable category hubs and consistent detail templates.
4. **Content batches:** build and review in small batches (e.g. 20–25 entries); do not fabricate 500 entries in one generated dump.
5. **Image pipeline:** asset manifest, rights/source metadata, alt text, responsive variants and fallbacks.
6. **Homepage integration:** feature curated cards and accurate live counts sourced from published API data.
7. **QA:** slug uniqueness, source validity, image existence, Bangla/English coverage, accessibility, mobile performance, API pagination, and medical-review workflow tests.

## Acceptance criteria

- At least 500 unique records exist across the five collections before the UI claims 500+.
- Every published record has a dedicated detail page, summary, category, relevant visual, and references.
- No record is labelled medically reviewed unless a real qualified reviewer completed that review.
- Public endpoints return only approved/published content and support pagination/search/filtering.
- Homepage remains fast and uncluttered on low-end Android devices and slow connections.
- All content is available in Bangla and English or clearly marked when translation is pending.
- No false claims, invented platform statistics, or unverified provider details.
