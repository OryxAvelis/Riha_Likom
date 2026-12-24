# RIHA LIKOM V6 · Next.js + Supabase + Vercel

Migration of the **V5.1** PHP/MySQL project to a TypeScript/Next.js server-rendered application. The original storefront and admin view markup, CSS, photos, French/Arabic layout, local wishlist and five-second hero carousel are carried forward. The backend is migrated to PostgreSQL and Supabase Auth/Storage. The old project is unchanged.

## See the site locally without database credentials

Node.js 22+ recommended. From the directory containing `package.json`:

```bash
npm ci
npm run build
```

Windows PowerShell:

```powershell
$env:RIHA_DEMO="1"
npm run start
```

macOS/Linux:

```bash
RIHA_DEMO=1 npm run start
```

Open **http://localhost:3000/**. Admin login is at **http://localhost:3000/admin/**. Preview mode shows 15 non-orderable sample products; no real orders and no default administrator. To see the old animated design without Node, use the enclosed `docs/OPEN_PREVIEW.html` (V5.1 offline preview, not connected to the new backend).

## Hosted non-commercial preview
For a private review deployment only, set RIHA_PREVIEW_ONLY=1. This mode intentionally ignores live Supabase credentials, uses fictional non-orderable items and disables real checkout and admin authentication, including on a Vercel-generated production URL. The preview-only administration shows a fake catalogue and orders without accessing business data; only the visual layout preview may be saved locally in the browser. The protected read-only /api/connection-check endpoint can verify configured Supabase access and anonymous order restrictions without returning database rows or credentials. Keep Vercel Deployment Protection enabled. Remove RIHA_PREVIEW_ONLY before a properly authorized commercial launch.

## Vercel + Supabase setup (new staging project first)

1. Create an empty staging Supabase project in your own account. Apply `supabase/migrations/001_riha_likom.sql` then `supabase/migrations/002_product_placements.sql` via SQL Editor. Review the SQL first. This initializes a new database; **do not apply to your existing live data without a backup**.
2. If you have a real MySQL catalogue/orders, **do not seed** it. See migration steps below. For a new empty shop only, run `supabase/seed_categories.sql`. Optional test-only sample catalogue is `supabase/demo_catalog.sql`.
3. In Supabase **Authentication → Users**, create your first verified admin with your own email/password. Copy its UUID and run (substitute your actual UUID and username):
   ```sql
   insert into public.admin_accounts(user_id,username)
   values ('YOUR_AUTH_USER_UUID','your-admin-username');
   ```
   Do not enable public signup for the administration account. Authentication is server-verified; merely having a Supabase Auth account is not sufficient for admin access.
4. Set the variables in `.env.local` based on `.env.example`; for Vercel add them under Project Settings → Environment Variables and set them only on the intended environments. Use the project URL, publishable/anon key, and secret/service-role key from the Supabase dashboard. Keep `SESSION_SECRET` at least 32 characters long and rotate if disclosed. Put the real WhatsApp, phone and email in the private environment. **Never paste secrets in source code, chat or public Git. Never prefix the service-role key with NEXT_PUBLIC_.**
5. Preview with `npm run dev` (no demo flag) and check `/admin/`, catalogue, order, tracking and cancellation on **disposable data**. Fix any test failures before deployment.
6. Push this separate V6 branch to your authorized GitHub repository. Import the repository/branch in Vercel and select the Next.js framework preset; root must contain package.json. Keep a private preview or use an approved staging environment. Deploy, then verify HTTPS, secured admin login, images, FR/AR, checkout, tracking and stock restoration. The new URL appears in Vercel's deployment dashboard.
7. Only after backups, staging tests and your approval, move real stock/data and switch the domain to production. Vercel Hobby is non-commercial; a live perfume store requires a suitable paid plan. No purchase or live deployment is included in this ZIP.

## Structure
```text
src/
  app/                       # Next.js route handlers, including old compatible URLs
    route.ts
    index.php/route.ts
    admin/[[...segments]]/route.ts
  server/                    # catalogue, checkout, admin, cookie/auth, Supabase adapter
  views/                     # V5.1-compatible TypeScript HTML renderer, helpers and admin shell
public/
  assets/                    # unchanged design CSS, motion JS and brand photos
  uploads/products/          # existing public illustrations and example assets
supabase/
  migrations/001_riha_likom.sql # PostgreSQL tables, RLS, atomic RPCs and storage
  seed_categories.sql
  demo_catalog.sql
scripts/
  migrate-mysql.mjs           # read-only MySQL source, transactional empty-target import
  convert-views.cjs           # PHP view conversion (development/reference only)
  extract-admin-shell.php     # extraction helper (development/reference only)
tests/
  database.test.cjs
  browser.cjs
  integration.cjs
docs/
  OPEN_PREVIEW.html
  validation.md
  migration.md
```

## Visual placement editor
Open the admin panel → **Placement visuel** or the product manager → **Éditeur de placement visuel**. Owners can also use **Enregistrer et placer** on the real product form. The center shows the actual storefront templates, with desktop/mobile preview and four featured positions on the home page or all active catalogue positions in the shop. Choose the page, click a product, then click its numbered position in the real preview or use the large quick-position buttons. Drag-and-drop also remains available. The sticky save bar applies changes only when confirmed. Existing placements are reordered; a new product replaces the targeted card if all four featured positions are filled. Remove a featured item without archiving it. Publish explicitly to apply both editable sections atomically; cancel restores the last publication. The shop's ordinary price/name/newest sorting remains available. Unmodified sections keep their original automatic ordering, and newly added products appear in the catalogue.
- Real admin publication requires Supabase migration 002, an authenticated allowlisted admin, valid CSRF and the current layout version. No stock, order or product-price mutation occurs.
- Protected synthetic demo publication persists only in a signed browser cookie. No live Supabase data or real changes. A different browser starts with default placement.
- Browser validation: drag from catalogue into actual storefront iframe, publish position, checkout/storefront ordering, undo, mobile and authenticated versus anonymous behavior.

## Data migration

See [docs/migration.md](docs/migration.md). Keep a complete MySQL and files backup. Run on a staging copy first. Import into **empty** catalogue/order tables; never overwrite live data. The optional importer reads the old MySQL database and inserts into a PostgreSQL transaction, preserving primary keys, price, stock, orders, item snapshots, history, and normalized legacy phone numbers. It deliberately does not copy password hashes, email addresses not needed for migration or rate-limit counters. Re-enroll admins in Supabase Auth. Existing real uploaded files must be copied into the `product-images` Storage bucket using their original filenames.

## Design and security notes
- Browser UX deliberately uses the original V5.1 full document markup and the same routes; Next.js route handlers serve it directly (no PHP runtime and no client framework hydration necessary). This preserves the layout, animations and form behavior. The TypeScript view generator is shipped for provenance but not required to run.
- Server-side Supabase credentials are never included in client HTML. All business tables have RLS enabled; public and authenticated client roles lack table access. Admin endpoints verify the Auth token and the allow-list row. Orders and inventory writes are atomic PostgreSQL functions, service role only.
- Signed HttpOnly SameSite cookies, CSRF validation and rate limiting; tracking codes not in URL. Product image uploads are size/type checked. Use HTTPS and Supabase/Vercel security controls in production.
- Only bundled original project and sample assets are in this archive; no real customer database records, credentials, or local-only uploads.
- Contact information and policy copy must be reviewed with the business owner. Shipping charge and threshold are stored in `store_settings`, initially 30 and 500 MAD.
