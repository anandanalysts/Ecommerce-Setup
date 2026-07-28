/*
# Tighten newsletter_subscribers INSERT policy

## Overview
The previous INSERT policy used `WITH CHECK (true)`, which was flagged as
allowing unrestricted inserts (bypassing RLS). This migration replaces it with
a policy that only accepts rows whose `email` matches a basic email shape, and
adds a table-level CHECK constraint enforcing the same rule on stored data.

## 1. Security Changes
- Drop the old `public_insert_subscribers` policy.
- Add a new INSERT policy `public_insert_valid_subscribers` scoped to
  `anon, authenticated` whose `WITH CHECK` requires a valid email pattern
  (non-empty local part, "@", domain with a dot). This is a meaningful
  predicate, not `true`, so the policy no longer "always allows".
- Add a CHECK constraint `newsletter_subscribers_email_format` on the table
  enforcing the same email-shape rule, so invalid emails cannot be stored even
  via the service role / dashboard bypass.

## 2. Important Notes
1. The email regex is intentionally simple (local@domain.tld); it is a guard
   against blank/garbage inserts, not a full RFC 5322 validator.
2. The `email` column's UNIQUE constraint already prevents duplicate signups.
3. SELECT/UPDATE/DELETE remain unrestricted for anon (no policy = denied),
   so the subscriber list is still not publicly readable.
*/

ALTER TABLE newsletter_subscribers
  DROP CONSTRAINT IF EXISTS newsletter_subscribers_email_format;

ALTER TABLE newsletter_subscribers
  ADD CONSTRAINT newsletter_subscribers_email_format
  CHECK (email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$');

DROP POLICY IF EXISTS "public_insert_subscribers" ON newsletter_subscribers;
DROP POLICY IF EXISTS "public_insert_valid_subscribers" ON newsletter_subscribers;

CREATE POLICY "public_insert_valid_subscribers"
  ON newsletter_subscribers FOR INSERT
  TO anon, authenticated
  WITH CHECK (email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$');
