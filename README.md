# CHUNIQ — Luxury Japanese Skincare E-Commerce (`chuskin.mn`)

**CHUNIQ — THE ART OF SKINCARE**  
*"Монголын байгалийн онцлог. Японы гоо сайхны технологи."*  
*"Your Skin. Your Signature."*

Production-ready luxury Next.js e-commerce storefront for **“Чүү Пласента трейд” ХХК (CHUNIQ)**, migrating from Zochil (`chuskin.mn`) to a bespoke erxes-ready architecture with QPay v2, eBarimt PosAPI 3.0, and BOOKLO delivery workflows.

## Commands

```bash
npm install
npm run catalog:import   # Sync live catalog from chuskin.mn / Zochil API
npm run lint
npm run typecheck
npm run build
npm run verify:e2e       # Automated checkout-to-receipt E2E verification
```

See [`docs/MANUAL_STEPS.md`](docs/MANUAL_STEPS.md) for all erxes 3.0 administrative setup steps (QPay, eBarimt PosAPI, BOOKLO webhook sync).
