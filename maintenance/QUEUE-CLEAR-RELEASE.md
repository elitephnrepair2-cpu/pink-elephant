# Queue-only clearing

Active visits now use Clear from Queue or Clear Selected instead of permanent deletion. The existing dashboard and Print action remain in place. Clearing preserves the procedure status, saved form, consent, signatures and identification images. This change does not implement automatic printing or change separate history deletion controls.

Before deployment, an administrator must inspect `public.pe_clear_queue(uuid[])` on the actual production database. This session could not inspect that database: the connected Supabase account returned a permission error. The connected Vercel team did not expose this project, so this change has not been deployed.

If no compatible function exists, review and install `clear-queue-preserve-forms.sql`. If one exists, compare its authorization and status/retention rules before replacing it. The proposed function checks approved staff, locks selected visits, limits each request to 200 visits, and changes only `form_data.isArchived`. Do not grant browser DELETE privileges or use server secrets in the frontend.

After database verification, deploy this branch through the existing production project. On one disposable test visit, cancel the clear confirmation first and verify it remains active. Then clear it and verify it disappears from Live Queue, appears in Form History, retains its signatures and documents, and updates a second staff screen. Do not clear real customer visits as an unrequested test.

Validation: `npm run lint` and `node --test tests/clearActiveQueue.test.ts`. The tests use simulated database results; they do not validate the live database or physical printing.
