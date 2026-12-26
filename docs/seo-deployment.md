# PMbility: SEO, usability and analytics changes

This work is prepared against production commit `397a09d688ccb190f12ce092d22a7e877d8259ad`. Public URLs remain `/pl/.../` and `/en/.../`. Route groups only change the source layout, so the server can render the correct HTML language for each locale.

## Before production

1. Push the changes to a review branch based on the current remote main branch and open a draft PR. Do not merge until the preview is verified.
2. With Node 24, run npm ci and npm run check. The committed lockfile was resolved in GitHub Actions, where the production build, HTTP checks and isolated browser tests passed. Original dependencies remain in Git history for rollback.
3. Verify the Vercel preview: Polish and English home pages, an article in each language, all nine blog pages, invalid `?page=` values, contact composition, all calculators, keyboard navigation and 390px / desktop layouts. Check that GA4 remains unloaded on preview even after consent.
4. Confirm the factual privacy information with the site owner, especially actual GA4 retention and provider arrangements. Contact opens the visitor's email application; it does not send via a server email provider.
5. After approval, merge and verify the production deployment before submitting URLs to search engines.

## Production checks

- Apex canonical, matching hreflang, correct `html lang`, per-page social titles and shared OG image.
- `/robots.txt`, `/sitemap.xml`, 138 canonical pages plus 16 blog pagination URLs; 404 responses and redirect destinations.
- `www` redirects to apex and legacy path redirects have no loops. The old WebWave hostname and `pmbility.pl` need their own ownership/hosting configuration; redirects in this repository cannot change those external hosts.
- Consent refusal, acceptance, withdrawal and cookie removal. GA4 ID remains `G-BZC9DKKQ45`. Do not add a second GA4 tag through the old GTM container.
- Events: calculator calculations/errors, financial/Pareto updates, RACI/Ishikawa edits, email intent and template downloads. Custom event payloads contain tool/locale identifiers, not entered amounts or message content. Configure key events only after a real business success criterion is agreed; an email-app opening is not a delivered lead.
- Submit the sitemap in Search Console and Bing Webmaster Tools after ownership verification. Optional HTML verification tokens can be supplied through the variables in `.env.example`; DNS verification is also possible without those variables.
- After the production proof file and sitemap are live, run `npm run indexnow`. This verifies the deployed key first and submits only the URLs in the live sitemap. A 200/202 receipt does not guarantee indexing.

## Local verification performed

Node tests cover EVM expected values and edge cases, consent/hostname gating, route files and reciprocal translations, article listing coverage, redirect targets, image dimensions, downloads, JSON-LD escaping, social metadata and the IndexNow proof file. Static source validation finds no broken literal internal links or image paths. Browser, full TypeScript, build and deployed HTTP checks remain pending until dependencies and a preview can be accessed.

## Tools and recovery

Changes were made in an isolated Git checkout using file tools, Node, Sharp and Git. The original source folder and synced reference files were preserved. Original images remain available; WebP files are additional assets. The background browser was used only to inspect access and public pages. No native mouse/keyboard control, paid tools, production deployment, DNS changes or permission expansion was performed.
