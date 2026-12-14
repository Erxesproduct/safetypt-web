# safetyPT — e-Commerce Storefront (`safetypt.mn`)

erxes 3.0 storefront for **safetyPT** — ХАБЭА-н хэрэгслийн төрөлжсөн дэлгүүр (Саппоро Гурвалжин-1 төв, 19-р лангуу).

## Features
- Full product catalog imported from `safetypt.mn` (Хамгаалах хэрэгсэл, Ажлын хувцас, Цацруулагч/тууз/гэрэл, Гал унтраах багаж, Хэмжилт & Хэвлэл, Туслах хэрэгсэл)
- QPay QR & Mongolian banking deep-link checkout (erxes 3.0 live + sandbox fallback)
- eBarimt receipt generation (Individual lottery & Organization 7-digit TIN, 10% inclusive VAT)
- Delivery zones (Ulaanbaatar standard 8,000₮, Countryside carrier drop-off 8,000₮, Self-pickup at Sapporo Gurvaljin-1 stall 19 for 0₮) and 5-step order status tracker
- Automated end-to-end test order verification (`npm run test:order`)

## Setup
```bash
cp .env.example .env.local
npm install
npm run dev
```

## Verification
```bash
npm run lint
npm run typecheck
npm run test:order
npm run build
```
