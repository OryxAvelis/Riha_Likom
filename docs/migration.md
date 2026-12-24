# Safe migration from V5.1 PHP/MySQL to V6 PostgreSQL

1. Backup MySQL and original upload files; restore a copy or use a read-only account.
2. Create a new *empty* Supabase staging database; apply the V6 schema, not the seed files. Do not use the old production database as the target.
3. Set environment variables privately (PowerShell example; insert actual values locally, never commit or share them):
   ```powershell
   $env:MYSQL_SOURCE_URL="mysql://READ_ONLY_USER:PASSWORD@HOST:3306/DATABASE"
   $env:POSTGRES_TARGET_URL="postgresql://USER:PASSWORD@HOST:5432/postgres?sslmode=require"
   npm run migrate:mysql
   ```
   Use the Supabase **Connect** dialog for your Postgres connection (direct or session pooler), not the public API key. The default is a dry-run transaction that rolls back imported rows. Inspect count confirmations and errors. For a source whose system time zone is not UTC, review timestamps before importing; importer assumes UTC.
4. After a clean dry-run and a backup, run `npm run migrate:mysql -- --apply` **only on the verified empty staging target**. It refuses populated business tables and imports within a transaction. It advances identity sequences after commit; verify the final success message. It does not delete or update MySQL source rows. If it stops before commit, fix the issue and rerun the dry run. If a post-commit sequence step fails, do not rerun the import: check each sequence (see PostgreSQL `setval`).
5. Manually create authorized Supabase Auth admin accounts and add `admin_accounts` allowlist rows. Old admin passwords are not reused. Update the actual contact values and shipping settings.
6. Copy **real** product images into the public-readable Supabase Storage bucket `product-images`. Use exact filenames, no private photos. Existing seed/demo assets remain bundled and cannot be ordered. Upload JPG/PNG/WebP only. The app stores filenames, not arbitrary URLs. Keep old images until you have verified successful import and public display.
7. Verify order count, several product IDs/prices/stock levels, order line snapshots, legacy tracking, and status history. Try a *disposable* new order and cancel it: a stock take followed by exactly one restoration should appear.
8. Freeze new orders during final cutover to avoid data divergence. Take a final backup and use a fresh production target/schema after staging approval. Do not re-run demo seed files over real data.
9. Test the real environment through its Vercel preview before changing your domain. Keep V5.1 and its independent database backups available for rollback. Never point both storefronts at independent writable stocks after cutover.

## Limitations
The app conversion and PostgreSQL RPCs were tested against an isolated database. Live Supabase Auth, Storage, Vercel deployment and the owner's actual MySQL database must be verified after account access is provided. The data importer was syntax-checked; the user's real data is not available, so it has not yet been run on it. A failed source schema check must be addressed before import. Existing legacy orders without private tracking codes can use the order number and normalized telephone lookup. Old order cancellations never attempt unknown historical stock restoration.
