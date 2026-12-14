# Fair Hiring AI — design handoff

Standalone design prototype. Synthetic data (Northstar Technologies, a fictional company). Every AI behaviour is simulated. Nothing here claims fairness, regulatory compliance or data-residency guarantees.

Target stack: Next.js · React · TypeScript · Tailwind CSS · customised shadcn/ui.

---

## 1. Fonts (Google Fonts)

| Role | Family | Weights | Fallback | Used for |
|---|---|---|---|---|
| Editorial | Newsreader (opsz 6–72) | 400, 500, 600 | Georgia, "Times New Roman", serif | Page titles, section titles, summaries, resume text, ledes |
| Interface | Instrument Sans | 400, 500, 600 | system-ui, -apple-system, "Segoe UI", sans-serif | All UI text, labels, buttons, tables |
| Metadata | JetBrains Mono | 400, 500 | ui-monospace, Menlo, monospace | IDs, page refs, timestamps, eyebrows, table headers, tool calls |

```html
<link href="https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,400;6..72,500;6..72,600&family=Instrument+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
```

Rules: serif never appears on buttons, inputs or table cells. Mono is never used for sentences.

## 2. Colour tokens

| Token | Hex | Use | Contrast note |
|---|---|---|---|
| `--ink` | #192C29 | Primary text, primary button | 13.5:1 on parchment |
| `--ink-2` | #34443F | Secondary body text | 9.5:1 on parchment |
| `--stone` | #5C6863 | Muted text (refined from #68746F) | 5.4:1 on parchment; 5.0:1 on parchment 2 |
| `--stone-2` | #8E9893 | Non-text only (outlines, inactive dots) | — |
| `--line` | #E4E1D7 | Rules, panel borders | — |
| `--line-2` | #D2CEC1 | Input borders, stronger rules | — |
| `--parch` | #F7F6F1 | App background | — |
| `--parch-2` | #EFEDE4 | Navigation, selected rows | — |
| `--paper` | #FFFFFF | Surfaces | — |
| `--forest` | #245C4B | Evidence found, confirm, links | 7.8:1 on white |
| `--forest-ink` | #1C4A3C | Link hover, text on forest tint | — |
| `--forest-tint` | #E2EDE7 | Evidence highlight fill | — |
| `--copper` | #B46D45 | Decision point, focus ring, active passage, “changes data” | 4.0:1 on white, 3.7:1 on parchment — non-text or ≥24px only |
| `--copper-ink` | #8E512E | Copper-coloured text | 6.2:1 on white; 5.1:1 on copper tint |
| `--copper-tint` | #F5E6DA | Active passage fill, proposal panels | — |
| `--brick` | #9E3A2C | Errors only | 6.8:1 on white |
| `--brick-tint` | #F6E3DF | Error panels | — |

Status is never colour alone:

| State | Glyph | Label |
|---|---|---|
| Evidence found | filled square, forest | “Evidence found” |
| Needs clarification | diamond, copper | “Needs clarification” |
| Not evidenced | hollow square, stone outline | “Not evidenced” (always with “not a no” guidance) |
| Error | filled circle, brick | explicit message |

## 3. Typography scale

| Style | Family | Size / line-height | Weight | Notes |
|---|---|---|---|---|
| Display | Newsreader | clamp(40–60px) / 1.02 | 500 | Landing and careers heroes only, letter-spacing −0.02em |
| Page title (h1) | Newsreader | 28px / 1.15 | 500 | −0.01em |
| Section title (h2) | Newsreader | 20px / 1.25 | 500 | |
| Lede | Newsreader | 18–19px / 1.5 | 400 | Hiring desk summary sentence |
| Document | Newsreader | 13.5px / 1.6 (zoomable) | 400 | Resume viewer |
| Body — recruiter | Instrument Sans | 14px / 1.45 | 400 | Tables 14px |
| Body — candidate | Instrument Sans | 15–16px / 1.6 | 400 | |
| Label | Instrument Sans | 13px | 600 | |
| Small / hint | Instrument Sans | 13px | 400 | Minimum for sentences |
| Metadata | JetBrains Mono | 12px | 400–500 | Minimum for any text: 11.5px |
| Eyebrow / th | JetBrains Mono | 12px, uppercase, +0.06em | 500 | |
| Numeral | Newsreader | 24px / 1, tabular | 500 | Inline metrics |

## 4. Spacing scale

4-px base: **4 · 8 · 12 · 16 · 20 · 24 · 32 · 48 · 64**.
Page content padding 24px × 28px (desktop), 20px × 16px (≤860px). Panel header 12 × 16, panel body 16. Section gap 20px. Candidate pages: 18–20px side padding on mobile.

## 5. Corner radius & elevation

| Token | Value | Applies to |
|---|---|---|
| `--r1` | 2px | Tags, AI labels, highlights |
| `--r2` | 4px | Buttons, inputs, menu items, toasts |
| `--r3` | 6px | Panels, dialogs, menus (candidate cards 8px) |
| `--e2` | 0 1px 0 rgba(25,44,41,.04), 0 14px 36px −10px rgba(25,44,41,.28) | Only floating layers: menus, dialogs, drawers, toasts |

Everything else is flat, separated by 1-px rules.

## 6. Component dimensions

| Component | Size |
|---|---|
| Button | 32px high, 0 12px padding, 13.5px/500 · sm 28px · lg 40px · candidate 44–52px (touch) |
| Input / select | 34px high, 0 10px · candidate 44px · textarea min 88px |
| Tag | 22px high, 0 6px, 12.5px/500 |
| AI label | dashed copper border, 11.5px mono uppercase |
| Status glyph | 8 × 8px |
| Avatar | 26px · large 44–56px (initials only, no photos) |
| Sidebar | 224px wide; item 6 × 8 padding; active = white fill + copper 6px square |
| Top bar | min 52px; breadcrumb mono 12.5px |
| Table row | 10 × 12 cell padding (≈44px); header 8 × 12 |
| Tabs | 2px underline, 20px gap |
| Dialog | max 480px; header/footer 12 × 16 |
| Drawer | 460px, full height, right |
| Toast | max 420px, bottom-right 20px |
| Command palette | 560px, list max 360px |
| Evidence workspace | left 250–290px · centre flexible (min 440, page ≤620px) · right 340–400px |
| Focus ring | 2px copper, 2px offset |

## 7. Responsive breakpoints

| Range | Behaviour |
|---|---|
| ≥1440 | Reference desktop. All panels side by side. |
| 1280–1439 | Desktop. Evidence workspace keeps three panels. |
| 1024–1279 | Laptop. Three-panel screens wrap the right panel below the document (below ≈1260px). Tables scroll horizontally inside their panel. |
| 861–1023 | Small laptop / tablet landscape. Two-column layouts stack to one. |
| ≤860 | Sidebar stacks above content as a full-width block; content padding 16px. |
| ≤600 | Candidate portal single column; grids use `repeat(auto-fit, minmax(min(Npx,100%),1fr))`. |
| 390 | Mobile reference for the candidate account screens. |

## 8. Icons

The prototype uses a handful of inline stroke SVGs (search, lock, upload, check, person). For implementation use **Lucide** (`lucide-react`), stroke 1.5, 14–16px in UI and 18px on candidate pages. No emoji, no sparkle or robot icons. The brand mark is a custom SVG (three evidence lines + copper decision point).

## 9. Navigation structure

- **Public**: Landing → Sign in / Register → Organisation setup → Workspace selection → Hiring desk
- **Recruiter sidebar** (13 items, 4 groups) + ⌘K palette for everything else
  - Desk: Hiring desk · Intelligence desk · Notifications
  - Hiring: Jobs · Candidates · Pipeline · Interviews · Assessments
  - Insight: Analytics · Agent runs
  - Organisation: Settings · Team & roles · Audit & AI records
  - Contextual only: Create/edit vacancy, Job description editor, Job workspace, Candidate profile, Resume viewer, Extraction review, Evidence workspace, Semantic search, Interview questions, Scorecard
  - Candidate tabs: Profile · Resume · Extraction · Evidence
- **Candidate header**: Life at Northstar · Open roles · How we hire · Your applications
  - Role → Apply → Resume upload → Dashboard → Timeline / Assessment / Privacy

## 10. Reusable component inventory

| Component | Prototype class / file | shadcn/ui base |
|---|---|---|
| App shell | `.shell`, `.side-wrap`, `.main`, `.top`, `.content` | — |
| Sidebar nav + command palette | `Sidebar.dc.html` | Command, Dialog |
| Candidate header | `CandHeader.dc.html` | NavigationMenu |
| Button (pri, forest, secondary, ghost, danger, sm, lg) | `.btn*` | Button (variants) |
| Input, select, textarea, checkbox, radio | `.inp`, `.chk`, `.lbl`, `.hint`, `.errtx` | Input, Select, Textarea, Checkbox, RadioGroup, Form |
| Segmented control | `.seg` | ToggleGroup |
| Tabs | `.tabs`, `.tab` | Tabs |
| Panel | `.panel`, `.ph`, `.pb` | Card (flattened) |
| Data table | `.tbl`, `.tbl-wrap` | Table |
| Tag / status | `.tag`, `.t-*`, `.g-*` | Badge |
| AI label | `.ai` | Badge (custom) |
| Evidence highlight | `.ev`, `.ev-on` | custom |
| Document viewer | `.doc` + page nav, zoom, find | custom |
| Requirement row with review controls | Evidence workspace | Collapsible |
| Agent step | dot + title + tag + tool call + result | custom |
| Approval panel / diff table | Intelligence desk, Agent runs | Card + Table |
| Timeline | Evidence, Profile, candidate Timeline | custom |
| Dialog, drawer | `.ovl`, `.dlg` | Dialog, Sheet |
| Dropdown menu | `.menu` | DropdownMenu |
| Toast | `.toast` | Sonner |
| Loading / empty / error | `.skel`, `.empty`, brick alert | Skeleton + custom |
| Progress bar / stacked bar | `.bar` | Progress |
| Avatar (initials) | `.av` | Avatar |

## 11. States covered in the prototype

Loading: candidate filters, semantic search, writing assistant, question generation, OCR retry, resume upload, agent steps.
Empty: job and candidate filters, search with no documents, notifications, pipeline columns, agent results.
Error: sign-in and form validation, failed extraction, search unavailable, agent tool timeout with retry, scanned-PDF upload, required reasons on stage changes and corrections.
