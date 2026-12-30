# Guardrails — how ai-guardrails.md maps onto this build

Staged build, Dec 29, 2026. Each control from
`~/workspace/swarm-upgrade/prism-redesign-2026-12-29/ai-guardrails.md`
is marked **BUILT** (in this tree), **HOST** (provided by the form
host today), or **GATED** (cannot exist until its named dependency
lands — recorded as gated, not failed, per functionality-spec §0.4/§4).

## Part 2 — outside abuse (form side applies NOW)

| Control | State | Where |
|---|---|---|
| 2.1 Rate limits (form/chat/booking) | PARTIAL | Client-side per-browser throttle in `script.js` (5 submissions/hour, polite refusal + phone). True edge limits live with the form host (FormSubmit) today; CRM-side edge limits land with the form → CRM wiring (the open leg in the CRM DISPOSITIONS). |
| 2.2 Bot friction, invisible first | BUILT | Honeypot field (`_honey`, FormSubmit-native) on every form; minimum time-to-submit 2s enforced in `script.js`; no CAPTCHA anywhere on the happy path; the one-sentence capture's free-text + chip-confirmation structure is itself poor bot economics. |
| 2.3 Intake secret rotation | GATED | No form → CRM leg exists yet (named choice outstanding). The public forms carry only the FormSubmit address/alias — no intake secret exists in this tree or in any page source (grep-verified). |
| 2.4 Spam quarantine | GATED | Lives in the CRM; lands with the form → CRM wiring. Until then FormSubmit delivers to the inbox, as on the live site today. |
| 2.5 Cost ceilings | N/A → GATED | This build makes **zero** model calls — there is no public AI endpoint to flood. Ceilings land with the chat/capture-parser backend, before either goes live. |
| 2.6 Today-view anomaly alerts | GATED | CRM operator surface; lands with the CRM prism front end. |

## Part 1 — our AI misbehaving

| Control | State | Where |
|---|---|---|
| 1.1 Chat scope fence | GATED — **chat ships DISABLED** | No chat widget, endpoint, or code exists on these pages. Go-live requires the corpus-serving chat service with server-side retrieval from `faq/corpus.json`, the adversarial battery green. |
| 1.2 No prices / commitments (output check) | GATED | The output check is a server component of the chat service. Site copy itself carries no prices (banned-string grep, see README). |
| 1.3 Atomic-only booking | GATED | No calendar write path exists in this build. The booking page is a request form Christian confirms personally; the atomic lead + appointment + class-2 path lands with the CRM wiring and Christian's availability windows. |
| 1.4 Class-tagged sends | GATED | This build sends nothing itself; forms post to FormSubmit exactly as the live site does. The send component and first-fire hold land with the CRM wiring. |
| 1.5 Caps on our AI | GATED | No AI surface is live to cap. The form throttle (2.1) is the only live cap, and it is built. |
| 1.6 Kill switch | GATED | Nothing AI-driven is public, so there is nothing to switch off. The switch is a go-live gate for the chat and each automation class, per the spec §3 table. |
| 1.7 Audit log | GATED | Lands with the first AI surface. Form submissions today are the FormSubmit email record, as on the live site. |
| 1.8 Writer never reviews | HELD | Money states (`Quoted`/`Won`/`Completed`) are operator-only in the CRM by its own rules; nothing in this build moves a lead anywhere. |
| 1.9 Visitor input is data | BUILT (for what exists) | The capture parser treats the sentence strictly as data: it extracts service/urgency/where entities into fixed option sets and nothing else. Injected text cannot create a send, change a field outside the chip sets, or reach any other component — there is no instruction channel from content. The chat-side injection battery is a chat go-live gate. |

**Bottom line for this build:** the only live doors are the two
forms, and they carry the form-side controls (2.1 partial, 2.2
built). Every AI-bearing surface is either absent (chat) or a
human-confirmed request (booking) — an AI on these pages cannot
run rampant because, in this build, there is no AI on these pages.
The gates above are the checklist the next tranche builds against.

## Logo status (recorded here per the Dec 29 fix)

**Logo: Cut — RULED by Christian, Dec 29, 2026.** The marks in the
header and footer are the chosen logo, not placeholders: the
round-7 design team's "Cut" mark (the V2 · Open prism cut to a
flat-topped billet). Home of record:
`~/workspace/swarm-upgrade/prism-redesign-2026-12-29/logo/round7-team/`.
All pages reference only the two canonical slots
`assets/logo/logo-mark.svg` and `assets/logo/logo-mark-compact.svg`,
which now hold the Cut mark and Cut compact; the app icon, mono,
lockup files, and the generated favicon set sit beside them in
`assets/logo/`.
