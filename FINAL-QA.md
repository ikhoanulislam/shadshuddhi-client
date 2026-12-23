# ShadShuddhi 6.1 final QA

Merged 6.0 and phases 01–09. Scoped CommonJS lint exception in scripts/qa-cart.cjs.

Verified in container: cart unit script passes; TypeScript parser reports no syntax errors; footer uses static 2026.

Pending on Windows: npm run lint; npx tsc --noEmit; node scripts/qa-cart.cjs; npm run build. Browser checks at 360, 390, 768, 1024, 1440 px: navigation, gallery, cart persistence, checkout validation, keyboard focus, reduced motion, overflow.

Launch remains disabled: price, actual packaging, shelf life, contact, delivery and real order processing unverified.
