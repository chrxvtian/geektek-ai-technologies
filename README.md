# GeekTek — Prism build (LIVE)

Fresh-tree rebuild of the GeekTek site in Direction A (Glass Prism),
built Dec 29, 2026 from the ruled preview
`theme-options-v4.html`. **Went live Dec 29, 2026** by
owner-approved swap (Christian ruled Dec 29, 2026, 4:46 PM PT)
after the staged build passed independent pre-swap review.
Pre-swap live HEAD: eb3562d5c027df32ae4c69896a4f3a8d5c856a1d
(recoverable in this repo history).

## Pages

| Path | What it is |
|---|---|
| `index.html` | Home — v4 exactly: hero prism, one-sentence capture, four doors in the ruled order (01 Business IT & AI · 02 Solar · 03 Networks & Smart Home · 04 Repair & Devices), one process line, one proof line, plain fallback form |
| `services/` | The nine-service index — the depth layer, one level down |
| `services/<slug>/` | Eight service pages on the fixed pattern (who · included · not · how it starts · proof · the door); Solar's page is `solargeek/` |
| `solargeek/` | SolarGeek — three options, how it works, why Christian, capture + form (source `solargeek`) |
| `booking/` | Consult booking door — a request Christian confirms personally; **no slot picker** until his availability windows are confirmed (functionality-spec §1.2 dependency, recorded as gated) |
| `faq/` | The first-timer FAQ / education layer; `faq/corpus.json` is the single corpus source (§1.4) |
| `faq/corpus.json` | FAQ corpus — the same source the chat will read when its gates are met |

## Functionality state (functionality-spec §1)

- **§1.1 Capture — BUILT up to the FormSubmit gate.** One-sentence
  intake with editable chips (service / urgency / where), contact
  fields after the chips, plain fallback form on the same page,
  parse failure hands the visitor to the plain form with their
  sentence carried over. Both forms post to the **same FormSubmit
  endpoint as the live site** (`formsubmit.co/cc.geektek@gmail.com`)
  — unchanged. Delivery still waits on Christian's activation click
  in the cc.geektek inbox; the CRM leg (lead lands in the pipeline)
  is the named open choice in the CRM DISPOSITIONS. Source tags:
  `geektek`, `solargeek`, `geektek-booking`.
- **§1.2 Booking — GATED by design.** No availability windows have
  been confirmed, so no slots are offered; the page takes a booking
  request (format + preferred time) that Christian confirms
  personally. No double-booking is possible because no booking is
  made by the page at all.
- **§1.3 AI chat — DISABLED.** The ai-guardrails.md go-live gates
  (1.1 scope fence service, 1.2 output check, 1.5 caps, 1.6 kill
  switch, 1.7 audit log, 2.5 budget counters) have no backend yet.
  No chat code ships on these pages. See `GUARDRAILS.md`.
- **§1.4 FAQ / education — BUILT.** FAQ page + corpus; the nine
  service pages are the per-service education layer.

## Content discipline

- Verified content and proof numbers carried over exactly from the
  live site (125 checks · 0 failures · 49 of 49 files · verified
  Dec 28, 2026; the live services copy; the live SolarGeek copy).
- No prices anywhere. No TikTok. Banned-string grep run over the
  tree before staging (see the build report).
- Photography: the hero is the ruled rendered prism (Christian's
  standing exception, also the logo's model). The one photograph
  of real work (repair service page) is a real Pexels photograph —
  sources in `assets/PHOTO-CREDITS.md`. No other generated imagery.
- Logo: **Cut — RULED by Christian, Dec 29, 2026.** The GeekTek
  logo is the round-7 design team's "Cut" mark: the V2 · Open
  prism cut down to a flat-topped billet, spectrum living inside
  the glass. Home of record:
  `~/workspace/swarm-upgrade/prism-redesign-2026-12-29/logo/round7-team/`
  (cut-mark.svg, cut-compact.svg, cut-appicon.svg, cut-mono.svg,
  TEAM-RECORD.md). The installed set lives in `assets/logo/`:
  `logo-mark.svg` (footer / large) and `logo-mark-compact.svg`
  (nav / favicon) in the two canonical slots every page references,
  plus `logo-appicon.svg`, `logo-mono.svg`, the two lockup files,
  and a favicon set generated from the compact (favicon.ico,
  favicon-16x16.png, favicon-32x32.png, apple-touch-icon.png,
  icon-192.png, icon-512.png). Size floor, per the round-5 rule the
  team carried: glass mark at ≥48px, compact below.
- Header brand lockup (Dec 29 fix): the wordmark is stacked —
  **AI TECHNOLOGIES** as a small-caps top line over **GeekTek** —
  in the nav and the footer on every page.

## Verify locally

```
python3 -m http.server 8471 --directory .
# open http://127.0.0.1:8471/ at 1280 and at 402x874
```

`gen_services.py` regenerates `services/` from its data table.
