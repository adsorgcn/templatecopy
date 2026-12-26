# Apothecary (`apothecary`)

Online pharmacy, compounding dispensary and OTC botanical monograph storefront (`MonographHero` + `TinctureBottleSvg`, `AssayLedgerStrip`, `FormulationShelf`, circadian `RegimenChecker` consultation counter, `ColdChainProtocol`, `PharmacistFaq`, and `ConsultSlipBand`). Built with Astro 7 and Tailwind CSS v4, zero external CDN dependencies, ready for Cloudflare Workers static hosting.

## Quick start

```bash
npm install
npm run dev
```

## Verify before deploying

1. Edit `src/site.config.ts`: replace fictional brand `Linden & Mortar`, `https://example.com`, email `dispensary@example.com`, physical address, payment links, and optional AdSense ID.
2. Replace sample JSON entries in `src/content/remedies/` and `src/content/plans/` with your real offerings.
3. Review `/about/`, `/contact/`, `/privacy/`, `/terms/`, `/refund/` and `/shipping/` so every policy reflects your real legal entity.
4. Run `npm run build && npm run check:site` (both must exit `0`).
5. Set `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` in your shell environment, update `name` in `wrangler.jsonc`, and run `npm run deploy`.
