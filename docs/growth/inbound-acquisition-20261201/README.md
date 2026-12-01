# Inbound acquisition improvements — 2026-12-01

## Scope and publication

This change extends the existing buyer guides, specialist pages, contact handler and analytics. It does not replace the service structure, add a CRM or change the production analytics configuration. Merge and production release remain subject to the repository's existing approval rule. External technical articles are separate unpublished drafts; this PR does not post them.

Four existing guide URLs retain their identity and receive decision examples, primary-source notes and responsive figures:

- `/insights/existing-app-ai-integration`
- `/insights/ai-video-analysis-development-request`
- `/insights/image-ai-evaluation-data`
- `/insights/ai-app-subscription-design`

One new guide, `/insights/ai-build-buy-outsource-comparison`, addresses ownership and the choice of internal development, existing APIs and specialist outsourcing. The existing general outsourcing/cost guides retain their separate purpose. Modification dates are explicit editorial dates, never build timestamps.

The AI hub, three specialist LPs and existing product case keep their structure. Contact copy explains that initial fit/scope confirmation is free and that data validation, code investigation and detailed design require an agreed scope and fee. It requests written context first so meetings can focus on unresolved decisions. The budget choice does not automatically reject a request.

## Contact contract

Existing required fields remain unchanged. Two optional, server-validated enum fields are added to the existing notification:

| Field | Values | Meaning |
| --- | --- | --- |
| `projectStage` | empty, `planning`, `validation`, `development`, `operating` | Current development stage; shown on development forms |
| `discoverySource` | empty, `search`, `ai_assistant`, `zenn`, `qiita`, `github`, `product`, `referral`, `other` | Self-reported discovery source, not inferred attribution |

Missing fields remain compatible with existing clients. Unknown values return validation errors. These fields, names, email addresses and message text are not analytics parameters. Notification delivery continues through the existing server handler; no new endpoint, destination or credential is introduced.

## Measurement contract

| Stage | Existing record / minimal change | Interpretation |
| --- | --- | --- |
| Indexing | Search Console URL inspection and sitemap | A submitted indexing request does not prove inclusion |
| Search visibility | Search Console query/page/date | Query rows omit some data; missing exact keywords do not prove no demand |
| Article to LP | Existing tracked link + `destination_page` | Fixed page category only, no raw link URL or query |
| CTA | Existing `cta_click`, fixed `guide` and `service` | A click is not an inquiry |
| Form start / submit / success | Existing `contact_form_*` events | A client/API success is not verified business receipt |
| Actual receipt / qualified inquiry / proposal / contract | Existing private inquiry ledger | Record dates and qualification independently, excluding spam/tests |
| Revenue / payment / cost / owner hours | Existing private business records | Unknown values remain blank; signed value, revenue and cash are different |

The honeypot can intentionally acknowledge a submission without delivery. Do not count every `contact_form_success` as a received or qualified inquiry. Keep self-reported discovery, observed referrer/UTM, guide context and analyst-assigned channel in separate fields. Do not force a causal attribution when they disagree or are missing.

For existing tracked internal links, `destination_page` uses the established page categories and same-origin allowlist. New technical-link attribution vocabulary is fixed:

- `utm_source`: `zenn` or `qiita`
- `utm_medium`: `referral`
- `utm_campaign`: `technical_202612`
- `utm_content`: `observability`, `quota_ledger` or `pose_feedback`

These additions preserve existing product-credit UTM values. They do not add automatic link publishing. Standard GA4 reporting on event parameters may require event-scoped custom definitions; verify existing definitions before adding any, through the current administration workflow. Local mocked `gtag` checks do not prove GA4 ingestion. No changes to Search Console properties, GA4 links or BigQuery exports are included.

## Local verification and release checks

Use the existing Node 22 workflow:

```bash
npm ci --legacy-peer-deps
npm run check
node scripts/serve-qa.mjs --port=4173 --contact=success --analytics=mock
```

The QA server imports the real contact handler but stubs notification delivery. Its success/failure/slow modes exercise input preservation, pending-state protection and success feedback without contacting the real notification service. Use synthetic values only. For visual QA, review all five figures at narrow mobile widths and desktop, article-to-LP guide/service persistence, the new optional fields and the low-budget scope hint.

Before release, review the PR and required CI. After an approved release, confirm the live canonical/metadata, the applicable GA4 definitions, real event ingestion and notification receipt as distinct checks. Do not submit duplicate indexing requests as a substitute for inspecting current status. Assess qualified inquiries and profit with their sample size and elapsed time; the PR does not assert a conversion lift.

Rollback is a revert of this change. The added fields are optional, so older clients remain accepted. No data migration or schema migration is required.
