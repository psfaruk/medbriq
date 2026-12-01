# Health Library image curation workflow

This workflow tracks image assets for Articles, Symptoms, and Equipment. It deliberately separates **file presence** from **editorial readiness**.

## Generate the current backlog

Run:

```bash
bun run audit:health-library:images
bun run report:health-library:images
```

The report is written to `docs/health-library-image-backlog.json`. It includes overall totals and per-collection totals for Articles, Symptoms, and Equipment. CI also uploads it as the `health-library-image-curation-backlog` artifact for 30 days on each pull request run.

## What each status means

- `assetState=present`: the referenced local file exists under `public/images/library/`. This does **not** mean the image is clinically appropriate, licensed, or reviewed.
- `assetState=missing_metadata`: the content record has no image path. The report suggests a destination path only; it does not create a file.
- `assetState=missing_file`: the record points to a local path whose file is absent.
- `assetState=invalid_path`: the path is outside the approved image directory or uses an unsupported path form.
- `sourceStatus=invalid`: the recorded source URL is malformed or is not HTTPS.

For an existing image, the report separately tracks `altTextStatus`, `sourceStatus`, `licenseStatus`, and `attributionStatus`. Public detail pages show recorded attribution/license and expose a Source link only for HTTPS URLs. Values marked `missing` are editorial work, not assumed facts. Source URLs must be syntactically valid HTTPS URLs. Values marked `recorded` mean a value was entered; they are not automatically verified.

## Adding an image safely

1. Use an original illustration or an asset whose license explicitly permits the intended use.
2. Keep the local file under the correct collection directory:
   - `public/images/library/articles/`
   - `public/images/library/symptoms/`
   - `public/images/library/equipment/`
3. Add the local path and accurate descriptive alt text to the corresponding typed content record.
4. Record the original source URL, exact license name or SPDX identifier, and creator/organization attribution in the same record.
5. Confirm the image depicts the topic accurately and does not imply a diagnosis, guaranteed outcome, or treatment recommendation.
6. Run both audits and inspect the generated JSON report.

Do not infer a license from a search result, image host, or filename. Do not invent a creator, source URL, medical reviewer, or review date. If provenance cannot be verified, leave the field empty and keep the asset out of production use until resolved.

## Current limitation

The report is a curation queue, not medical approval. Image metadata being present does not replace a qualified clinical review of medical content or a human check of image suitability, accessibility, and licensing.
