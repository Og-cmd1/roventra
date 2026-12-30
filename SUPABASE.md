# Connect Supabase

1. supabase.com > sign up > New project. Choose a US region and save the database password.
2. SQL Editor > New query > paste all of supabase/schema.sql > Run.
3. Authentication > Sign In / Providers > Email: keep "Confirm email" on. Set minimum password length to 8.
4. Get your Project URL (the Connect button) and publishable key (Settings > API Keys).
   Paste both into assets/config.js. Never paste a secret or service_role key.
5. Put the site online. GitHub: new repository > upload the CONTENTS of this folder (index.html at the top)
   > Settings > Pages > Deploy from a branch > main > / (root).
6. Authentication > URL Configuration: set Site URL to your live address, and add the same address
   under Redirect URLs (also http://localhost:8000/ if you test on a computer).
7. Test with the SAME email as your Supabase account. The built-in sender only emails your team, about 2 an hour.
   Register, open the verification email, and you should land on the dashboard. Check Authentication > Users
   and Table Editor > profiles.
8. Before others sign up: Authentication > Emails > SMTP Settings. Connect an email service (for example
   Resend) using a domain you own. Then adjust Authentication > Rate Limits.

## Before launch
- Turn on CAPTCHA (Authentication > Attack Protection).
- Move to a paid plan: free projects pause after a week of low activity and have no backups.
- Real money must never be changed by the browser. Use server code (Edge Functions / database functions)
  and licensed banking partners. demo_accounts is for testing only.
