# Shortlist – public portfolio demo

This version opens directly to the original dashboard without sign-in or registration. Six fictional examples appear on the first visit. Applications, interview preparation and notes are stored in localStorage in each visitor's browser. No records are transferred from the original PostgreSQL database. The original server files remain in this repository; the public Netlify deployment does not run them or migrate the database. The original README describes the original authenticated edition.

## Update your existing Netlify site

Upload the contents of the patch ZIP (the `client` directory, `netlify.toml`, and this file) to the root of the existing GitHub repository on its production branch, normally `main`. Do not upload the ZIP itself. Netlify should rebuild the existing site if Git continuous deployment is enabled. Do not rename or delete the existing site. In Netlify build settings the base directory should be the repository root, build command `npm ci --include=dev && npm run build`, publish directory `client/dist`, and functions directory `client/guest-functions` as specified in netlify.toml. No environment variables are required by the guest demo.

For local development: use Node 22.12+; run `npm ci` then `npm run dev:client` from the repository root. For manual Netlify deployment, run `npm ci --include=dev` and `npm run build` and upload only `client/dist` to the existing site's Deploys page. Do not upload unbuilt source to Netlify Drop.

After publishing, open the existing public URL in incognito mode. Check the dashboard, add/edit/delete, refresh persistence, sample removal, interview preparation and CSV export. Browser storage can be cleared by the visitor; it does not sync across devices. Do not store sensitive data in this public demo.
