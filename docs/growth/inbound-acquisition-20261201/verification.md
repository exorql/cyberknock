# Verification — 2026-12-01

Base main: `9a8240711a533457b9b453b2f7a46d9c6788bad3`.

- Node 22: typecheck, 150 unit tests and production static export passed. The final article CTA renderer was included in the separate Windows build (Node 22.23.4); 41 static pages were generated.
- Isolated Chromium: five articles at 320, 375, 390 and 1280 px passed 20 cases. Checks included canonical/title/description, one H1, update date, responsive picture selection, local image load, labelled keyboard-scrollable tables, page overflow and fixed CTA guide/service/destination events.
- AI hub, three AI LPs, the unchanged MVP hero and the product case passed 12 page/viewport cases at 390 and 1280 px. No page horizontal overflow or JavaScript errors were observed.
- The new comparison article's body CTA reached the AI app form with guide/service intact. Successful mock submission moved focus to the success heading and emitted success once. Failure preserved entered values; two immediate clicks during a delayed mock submission produced one request and disabled controls while pending.
- New optional enums reached the stubbed server handler. Names, email addresses, message content, development stage and self-reported discovery were absent from collected analytics event parameters.
- Separate reviewers inspected article claims/sources/figures and LP/form/analytics changes. The article review found one missing body-CTA tracking attribute; it was fixed, then unit and browser checks passed.

## Limits

The QA server used the real contact validation handler with a stubbed notification transport and local `gtag` collector. External requests were blocked. These results do not prove live GA4 ingestion, actual inquiry receipt, sales conversion, recognition accuracy or an improvement in profit. Authenticated GA4/BigQuery configuration checks, approved production release and post-release verification remain separate steps.

A first QA harness iteration selected a desktop-only hidden CTA on mobile and observed an overwritten test collector. The final harness selected the visible body CTA and read the QA server's own collector. No product behavior was weakened to make those harness assertions pass.
