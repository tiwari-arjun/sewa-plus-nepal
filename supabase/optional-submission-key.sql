-- OPTIONAL. Review before running. Not applied automatically and not required for the site to work.
--
-- Purpose: true server-side protection against duplicate submissions (e.g. a retried network request).
-- It only ADDS a nullable column and a partial unique index. Existing rows, the CRM and existing
-- queries are unaffected (existing rows keep submission_key = NULL; NULLs never conflict).
--
-- After running this, set NEXT_PUBLIC_ENQUIRY_IDEMPOTENCY=on in the site's environment and redeploy.
-- The website then sends a random UUID per submission; a repeat of the same submission hits the
-- unique index and is treated as already saved. A genuinely new enquiry gets a new UUID, so repeat
-- enquiries from the same customer/phone/email are NEVER blocked.

alter table public.customer_enquiries add column if not exists submission_key uuid;
create unique index if not exists customer_enquiries_submission_key_uidx
  on public.customer_enquiries (submission_key) where submission_key is not null;

alter table public.staff_applications add column if not exists submission_key uuid;
create unique index if not exists staff_applications_submission_key_uidx
  on public.staff_applications (submission_key) where submission_key is not null;

notify pgrst, 'reload schema';
