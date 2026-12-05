# Protected customer intake repair — December 4, 2026

Target: pink-elephant-chi.vercel.app / Supabase ujqjxdmnlwbwrxmjuuwo.

Customers use /, /intake, or the existing /?mode=kiosk QR link. Staff use /staff and sign in with an existing approved Supabase account. No public table grants were added.

The server-only /api/intake route validates age, required files, consent and exact texting choices. A random session token is stored only as a hash in the private database. Staff approval uses the existing server PIN and active staff ID, with database-backed attempt limits. Completion writes evidence paths, acceptance, timestamp, staff approval and SMS metadata in one transaction, and checks the saved result before returning success. Same-session retries return the same record.

New evidence uses the private intake-documents bucket. Approved staff receive short-lived display links; durable paths are kept when records are updated. Existing signatures bucket data is not moved or deleted.

## Existing production-only settings

- SUPABASE_URL
- SUPABASE_SERVER_KEY (secret key, never a VITE variable)
- INTAKE_ALLOWED_ORIGINS (must include https://pink-elephant-chi.vercel.app)
- INTAKE_APPROVAL_PIN (existing dedicated staff PIN, at least six characters)
- INTAKE_APPROVAL_STAFF_ID (existing active staff_members user ID)

These names were verified present in Vercel. Their hidden values were not retrieved or changed.

## Database setup and verification

secure-customer-intake.sql was applied through the owner's signed-in Supabase dashboard on December 4. Verified installed=true, private bucket=true and public RPC access blocked=true.

A rolled-back database transaction tested: required staff approval, wrong-token rejection, completed save with acceptance/timestamp/signature reference, matching SMS flags, retry returning the same record and denied anonymous read/finish. It passed and left no test consent record.

Run: npm run lint; npm run build; node --experimental-strip-types --test tests/publicIntake.test.ts tests/textPreferences.test.mjs

Before treating the shop flow as fully verified, staff must use their existing PIN and confirm a real submission appears in the signed-in staff queue. No real waiver was signed by the agent, and no SMS was sent.
