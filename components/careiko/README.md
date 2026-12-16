# Careiko widget (ZA-CHAT-001/002)

The public Zoiko Access chatbot widget: one reusable Client Component
implementing states S1–S7 from Doc 02 — launcher, welcome/starters,
conversation, approved answer cards, safety interruptions, handoff, and
fail-closed error. Mounted globally in `app/layout.tsx`; the website is a
static export, so all turns are fetched at runtime from the Platform
Careiko service (`Zoiko-Access-Platform/backend/careiko/`).

## Configuration

`NEXT_PUBLIC_CAREIKO_API_BASE_URL` (see `.env.example`):

- Unset/empty: same-origin (`/api/public/careiko/v1/...`) — production
  deployment behind the website reverse proxy.
- Local development: run the Platform backend and set e.g.
  `NEXT_PUBLIC_CAREIKO_API_BASE_URL=http://localhost:8000`.

If the service is unreachable the widget fails closed to S7 with retry and
help-centre links — it never invents answers client-side.

## Behaviour notes (per specification)

- Starters, scope/privacy notices and all answer copy come from the server
  config/envelopes; the client renders plain-text blocks only (no raw HTML).
- After a `SENSITIVE_DATA` response the visitor's last message is masked in
  the transcript. Nothing is persisted (no localStorage); telemetry uses the
  Doc 04 §9.2 allowlist only.
- Accessibility: labelled launcher/composer, heading focus on open (never
  auto-focuses the composer), Escape closes and restores focus, polite
  live-status announcements, 44px targets, reduced-motion respected.
- Colours currently use the website palette (`#4267D5` accent etc.); map to
  the approved Figma design tokens when supplied (Doc 02 §2) — the wireframe
  measurements are proposals, not brand tokens.

## Files

- `CareikoWidget.tsx` — S1–S7 UI, state machine, focus/transcript handling
- `careiko-client.ts` — config/messages/events fetch with timeout
- `types.ts` — Doc 04 envelope types
