# Deploy: GitHub + Vercel + domain

1. `git init`, commit, create a **private** GitHub repo (e.g. `bushwick-tattoo-site`) and push `main`.
2. In Vercel: **Add New → Project → Import** the repo. Framework preset: Next.js. No build settings to change.
3. Add environment variables (Production and Preview): `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_BOOKING_EMBED_URL`, and any optional ones from foundation/project-setup.md.
4. Deploy. Open the preview URL and run the checks in qa/verification.md against it.
5. **Only after Jet approves the preview**: Vercel → Project → Settings → Domains → add `bushwicktattoovirginia.com` and `www.bushwicktattoovirginia.com`. Vercel shows the DNS records to set; change them at the domain registrar (currently pointed at GoHighLevel). Pick one as primary and redirect the other.
6. Wait for DNS and SSL to go green, then re-check every route on the real domain, submit `https://bushwicktattoovirginia.com/sitemap.xml` in Google Search Console.
7. Only then cancel GoHighLevel (see ghl-migration.md for what to export first).

Plan note: Vercel's free Hobby plan is for non-commercial use; a business site belongs on Pro. Check current pricing.
