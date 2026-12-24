# V6 validation · 24 December 2026

## Passed
- npm dependency installation and Next.js 16.5.3 production build; TypeScript type check; four dynamic routes defined.
- Real PostgreSQL engine (PGlite/WASM) on disposable database: schema and 15 non-orderable demo entries, restricted anonymous/authenticated privileges, stock and price validation, atomic order creation, duplicate checkout idempotency, cancellation restores stock exactly once, invalid transitions rejected, optimistic product edit lock and audit, rate limits.
- Real Chromium on the running Next.js server: five-second hero rotation and pause, animated favorites drawer, search, product, cart, information and tracking pages, FR/AR RTL, mobile menu, no browser script errors, unauthenticated admin route redirected.
- End-to-end on the running Next.js app with a local test double for Supabase HTTP transport/Auth backed by real isolated PostgreSQL: product add, cart totals, checkout, private tracking code and lookup, admin login, products and edit form, status cancellation restores inventory, stock edit saves with optimistic locking, password settings form. Fictitious data only; no real order or account modified.
- Corrected an original admin preview JavaScript quoting bug during conversion; preserved public design and animation scripts, apart from supporting valid hosted product image URLs and preserving language when opening a favorite.
- MySQL migration CLI parses; user database is not present. It needs a real backup and dry-run before migration.

## Not yet verified
- Actual Supabase Auth/Storage project, live service-role connection and real MySQL data. Cloud Supabase dashboard requested sign-in; user must connect account. Test double proves application/SQL flow, not live hosted integration.
- GitHub publication, Vercel commercial hosting and domain cutover. No hosting account was changed, no credentials were copied, and nothing was charged.
- V5.1 backup preserved independently. Offline HTML included is explicitly design-only; it does not contact Supabase.

## Reproduce
`npm ci`, `npm run typecheck`, `npm test`, `npm run build`.
For browser tests: install Playwright Chromium (`npx playwright install chromium`), start `RIHA_DEMO=1 npm start -- --port 8766` (PowerShell: set environment variable separately), then `npm run test:browser`. Use `npm run test:integration` after building to start the isolated HTTP test services. Override `CHROMIUM_PATH`, `PLAYWRIGHT_PATH` or `TEST_URL` if needed. 
