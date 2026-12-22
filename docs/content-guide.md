# Content guide: where each questionnaire answer goes

The owner questionnaire (`Revel_Website_Content_Questionnaire.docx`) is numbered by section. This table maps each answer to the file it replaces. Edit **both** `en/` and `ar/` versions.

**Naming:** in English, always write the full name **Revēl Architecture**, with the line over the second e. Never use "Revēl" on its own, not even after the first mention. In Arabic, running text always says **رڤيل للتصميم المعماري** (verbs feminine: تأسّست، صمّمت، تقدّم), never رڤيل or مكتب رڤيل alone. The full **مكتب رڤيل للتصميم المعماري** stays only as the site name (tab titles, footer, structured data) and the About heading.

| Questionnaire | File / field |
|---|---|
| 1.1 Firm name EN/AR | `src/site.config.ts` → `name`, `legalName`; Arabic also in `src/i18n/ui.ts` (`whatsapp.prefill`) |
| 1.2 Founding year | `pages/*/about.md` → `intro`; `pages/*/lead-architect.md` → `intro` (`[YEAR]`) |
| 1.3 One-line positioning | `pages/*/home.md` → `heading`, `description` |
| 1.4 Firm story | `pages/*/about.md` → `intro` |
| 1.5 Philosophy and principles | `pages/*/home.md` and `pages/*/about.md` → `principles`; about → `sections[1]` |
| 1.6 Direction | `pages/*/about.md` → `sections[3]` |
| 1.7 Project counts | `pages/*/about.md` → `sections[0]` (add only if confirmed) |
| 1.8 Areas | `pages/*/about.md` → `sections[2]` |
| 1.9 Licence and memberships | `pages/*/lead-architect.md` → `sections[2]`; services → `supervision.md` FAQ |
| 1.10 Awards and press | `pages/*/about.md` → add a section only if real items exist. Round 2: Layali Al-Kuwait TV appearance (22 Nov 2026) added |
| 2.1 Name, honorific | `src/lib/seo.ts` → `personLd`; `pages/*/lead-architect.md` → `heading`, `personName` |
| 2.2 Title | `pages/*/lead-architect.md` → `jobTitle`; `src/lib/seo.ts` → `jobTitle` |
| 2.3–2.4 Education, background | `pages/*/lead-architect.md` → `intro`, `sections[0]`, `sections[2]` |
| 2.5 Approach and quote | `pages/*/lead-architect.md` → `sections[1]`, `pullQuote`; `pages/*/home.md` → `pullQuote` |
| 2.6 Expertise | `pages/*/lead-architect.md` → `knowsAbout` |
| 2.7 LinkedIn | `src/lib/seo.ts` → `personLd` `sameAs` (pass it in from `lead-architect.astro`) |
| 2.8 Portrait | done (round 1): `src/assets/owner/husain-almousawi.jpg`, replacing the `src/assets/placeholders/portrait.jpg` reference in `pages/*/lead-architect.md` → `image` |
| 3.1 Services list | `src/content/services/{en,ar}/*.md` (add or remove files in both languages; update `SERVICE_IDS` in `src/content.config.ts`). Round 2: `villas` (incl. chalets), `towers`, `commercial`, `interiors` (residential), `supervision` (Revēl Architecture's own projects only). Round 3: `project-management` (full-scope) is a service of its own, separate from `supervision`; commercial interiors are not offered for now, so never list them as a service. There are no towers built yet: describe the service, never claim finished towers |
| 3.2–3.3 Deliverables, timing | `services/*/<id>.md` → `deliverables`, body, FAQ |
| 3.4 Process | `pages/*/services.md` → `process` (round 3: the owner's own five steps) |
| Questions for every service (permits, structural and MEP drawings, work outside Kuwait) | `pages/*/services.md` → `sections`, shown under "Working with us". Round 3: permit drawings are prepared in-house and submitted to Kuwait Municipality through a partner office; never mention licensing |
| 3.5 Prices | Not published (decision of 22 Dec 2026); a test fails the build on any price |
| 3.6 Client FAQ answers | `services/*/<id>.md` → `faq` (40–60 words each) |
| 4.x Projects | `src/content/projects/{en,ar}/<slug>.md` (see README → Add a project). Round 2: `the-veil` (folder 23.04), `villa-horizon` (24.06), `seavana-chalet` (25.04), `villa-alto` (23.01, images from `10-12-2026/`), `villa-mada` (24.01) and `light-yard` (22.01, images from `Edited/`); the sample projects are gone. The owner's "IMAGE n" notes became each project's `story` |
| 5.1–5.5 Contact details | `src/site.config.ts` → `whatsapp`, `phone`, `email`, `address`, `geo`, `mapsUrl`, `hours`; then remove each from `placeholders`. Hours text is generated from `hours` by `src/lib/hours.ts`. Round 3: `geo` and `mapsUrl` come from the owner's Maps pin |
| 5.6 Social links | `src/site.config.ts` → `instagram`, `sameAs` |
| 5.7 WhatsApp message | `src/i18n/ui.ts` → `whatsapp.prefill` |
| 5.8 Reply time | `pages/*/contact.md` → `sections[0]` |
| 6.1 Logo | Done (round 3): `src/components/Logo.astro` and `scripts/make-og.mjs` use the symbol paths from the owner's `Logo.ai` (run `node scripts/make-og.mjs` after a change). `public/favicon.svg` is still a simplified mark: the full symbol is too thin to read at icon size |
| 6.2 Brand colours | `src/styles/global.css` → `:root` tokens |
| 6.4–6.6 Photos | Optimise first: `scripts/image-sources.json` + `node scripts/optimize-images.mjs` → `src/assets/projects/<slug>/`; then home `image`, about `image`, service `image` |
| 7.x Arabic approval | after approval, set `arabicApproved: true` in `src/site.config.ts` |

When everything is replaced, `npm run build:prod` succeeds. If it doesn't, its report lists what is left.
