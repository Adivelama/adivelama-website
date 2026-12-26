# Adivelama Community Website

A static, mobile-friendly community website ready for GitHub Pages. Board names, phone numbers, community contacts, event dates, and Google Sheets destinations are placeholders until the community provides and approves them.

## Phase 1: Review and prepare

1. Review the site on desktop and mobile. Confirm the board roles, program descriptions, community areas, and wording.
2. Replace each `[Name to be added]`, `[Contact number to be added]`, and community contact placeholder with details approved for public display. Obtain explicit consent before publishing personal contact details.
3. Confirm the association's official name, contact email, board roles, event schedule, and any eligibility or application process before publishing those details.
4. Keep member registers, matrimony profiles, scholarship applications, financial-aid requests, and private phone lists out of this public static site. These may contain sensitive personal data and need access controls, consent, and a responsible administrator.

## Phase 1: Publish on GitHub Pages

1. Push the reviewed site to the `main` branch of `Adivelama/adivelama-website`.
2. In the repository, open **Settings → Pages**. Choose **Deploy from a branch**, select `main` and `/(root)`, then save. Wait for the Pages deployment to complete.
3. First confirm the site loads at `https://adivelama.github.io/adivelama-website/`.
4. In **Settings → Pages → Custom domain**, enter `adivelama.com` and save. GitHub will create/update the repository's `CNAME` file. Enable **Enforce HTTPS** after DNS verification succeeds.

## Connect the Wix-registered domain

The domain can remain registered with Wix; only its DNS records need to point to GitHub Pages. Keep the domain renewal active at Wix.

1. In Wix, open the domain's DNS records (the exact menu names may vary) and remove conflicting records for `@` or `www` that point to another website.
2. Add these four **A** records for the root/apex `@`, each with TTL `1 hour` or Wix's default:

   | Host | Type | Points to |
   | --- | --- | --- |
   | `@` | A | `185.199.108.153` |
   | `@` | A | `185.199.109.153` |
   | `@` | A | `185.199.110.153` |
   | `@` | A | `185.199.111.153` |

3. Add a **CNAME** record with host `www` pointing to `Adivelama.github.io` (the GitHub Pages account host, not the repository URL).
4. Allow DNS to propagate; it can take up to 24 hours. Check the domain in **Settings → Pages** and enable HTTPS when GitHub reports it is available. Test both `https://adivelama.com` and `https://www.adivelama.com`.

## Phase 2: Connect area directories

1. Create a separate Google Sheet for each area (or a single sheet with area-specific tabs): Hyderabad, Vijayawada, Visakhapatnam, Machilipatnam, Kondangi, Kalidindhi, Rajahmundry, Kakinada, Karnataka, Chennai, USA, Canada, Australia, UK, and Others.
2. Decide what each area's directory is allowed to show. Collect member consent, define who maintains the records, and restrict each sheet to the appropriate editors. Do not publish private member lists or sensitive records as public sheets.
3. Send the approved sheet URLs and intended access levels to the website maintainer. Replace the area placeholders in `script.js` with links only if those sheets are intentionally safe for public access. Private Sheets should not be linked from public pages; for private member access, use authenticated sharing or build a secure member portal in a later phase.
4. Test permissions using a signed-out browser and a non-editor account before sharing links. Never put Google service-account keys, API secrets, or private records in this repository.

## Ongoing ownership

- Assign at least two trusted administrators for the domain, repository, and Google Workspace; use individual accounts with two-factor authentication.
- Review board contacts and public information annually, especially around the Karthika Masa gathering and mandatory Annual General Body Meeting.
- Back up approved member and community-building records in a controlled location. Track access, update dates, and retention rules; do not store confidential records in the public website repository.
- Review eligibility, privacy, consent, and record-retention practices with the association's advisers before accepting applications or donations online.
