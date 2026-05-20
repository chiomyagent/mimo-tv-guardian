# MiMo TV Guardian

An AI co-pilot for safer, smarter Xiaomi TV living rooms.

MiMo TV Guardian combines three practical Smart TV modules into one Xiaomi ecosystem demo:

1. **RemoteFix** — turns vague Smart TV problems into step-by-step troubleshooting.
2. **Privacy Audit** — reviews Android TV / HyperOS app permissions and flags risky settings.
3. **Scam Shield** — detects QR-code phishing, fake giveaways, suspicious TV ads, and wallet-draining links.

The demo is intentionally hardware-light: it uses text input that represents TV issue reports, app permission lists, or suspicious QR/ad text. In production, the same structure can be populated from Xiaomi TV diagnostics, HyperOS settings exports, OCR from the TV screen, or router/app telemetry.

## Why this matters

Smart TVs are now living-room computers. Families use them for streaming, casting, voice search, QR-code offers, sideloaded apps, and account logins. That creates three common pain points:

- Non-technical users struggle to fix TV problems without support.
- TV apps often request permissions users do not understand.
- Scammers increasingly use video ads and QR codes to push phishing pages or fake giveaways.

MiMo TV Guardian makes the TV safer and easier to use by turning MiMo into a calm living-room assistant.

## Modules

### RemoteFix

Input example:

```text
YouTube on my Xiaomi TV keeps loading and the remote feels delayed.
```

Output:

- Network diagnostic checklist
- App cache / force-stop guidance
- Remote re-pairing steps
- Safe escalation path

### Privacy Audit

Input example:

```text
Installed apps: FreeMovies APK has microphone, location, draw over apps, install unknown apps. YouTube has microphone. Kids game has contacts permission.
```

Output:

- Risk level
- Suspicious permissions
- Which permissions to revoke
- Plain-language explanation for families

### Scam Shield

Input example:

```text
TV ad says scan QR to claim free crypto airdrop at xiaomi-gift-airdrop.com and connect wallet now.
```

Output:

- Scam/phishing risk verdict
- Red flags
- Safer actions
- Wallet safety warnings

## Demo stack

- React
- Vite
- Local deterministic analysis for offline demo reliability
- Designed so the rule engine can be swapped for MiMo API calls

## Run locally

```bash
npm install
npm run dev
```

Then open the Vite URL in a browser.

## Build

```bash
npm run build
```

## Production extension ideas

- Connect to Xiaomi TV diagnostics / HyperOS logs.
- OCR suspicious QR codes or URLs from the TV screen.
- Add voice-first interaction for remote-control users.
- Use MiMo to generate family-friendly explanations and localized support steps.
- Integrate with Mi Home scenes for safe living-room mode: dim lights, cap volume, set sleep timer, pause TV on door/camera alerts.

## Safety boundary

MiMo TV Guardian does not bypass account security, CAPTCHAs, DRM, or app restrictions. It is a user-safety assistant for troubleshooting, privacy, and scam prevention.
