# Deployment Guide — Free Tools on GitHub Pages

Live URL after deployment: **https://huain12.github.io/free-tools/**

Repository: **huain12/free-tools** (name checked: available, not taken)

## What you are deploying

A static website: plain HTML + CSS + vanilla JavaScript. No build step, no backend,
no database, no paid APIs. All 20 tools run in the visitor's browser.

## Step 1 — Create the repository

1. Go to https://github.com/new while signed in as **huain12**.
2. Repository name: `free-tools`
3. Description (optional): `Free online tools — writing, images, YouTube, SEO, text and utilities.`
4. Visibility: **Public** (GitHub Pages on the free plan needs a public repo).
5. Do NOT tick "Add a README file" — the project already has its own files.
   (If GitHub forces a README, delete it after upload or keep it; it does not affect Pages.)
6. Click **Create repository**.

## Step 2 — Upload the files

Option A — web upload (easiest):

1. On the new empty repository page, click **"uploading an existing file"**.
2. Open the `free-tools.zip` file on your computer, extract it, then drag ALL files
   and folders from inside the extracted `free-tools` folder into the GitHub upload area:
   `index.html`, `about.html`, `contact.html`, `privacy-policy.html`, `disclaimer.html`,
   `terms.html`, `404.html`, `sitemap.xml`, `robots.txt`, `css/`, `js/`, `tools/`.
   Keep the folder structure exactly as it is — `tools/` and `css/` and `js/` must stay
   as subfolders. (Uploading the ZIP file itself does NOT work; upload the extracted files.)
3. Scroll down, click **Commit changes**.

Option B — git (if you use a terminal):

```bash
git clone https://github.com/huain12/free-tools.git
cd free-tools
# copy all files from the extracted free-tools folder into this folder
git add .
git commit -m "Free Tools website: 20 tools, SEO, legal pages"
git push origin main
```

## Step 3 — Enable GitHub Pages

1. In the repository, go to **Settings → Pages** (left sidebar).
2. Under **Build and deployment → Source**, choose **Deploy from a branch**.
3. Branch: **main**, folder: **/(root)**. Click **Save**.
4. Wait 1–3 minutes. GitHub will show a green banner with your live URL:
   `https://huain12.github.io/free-tools/`

## Step 4 — Verify the live site

1. Open https://huain12.github.io/free-tools/ — the homepage should load with the
   tool search, categories, Popular and Latest tools.
2. Open one tool, e.g. https://huain12.github.io/free-tools/tools/word-counter.html
   and type some text — the counters must update live.
3. Open https://huain12.github.io/free-tools/sitemap.xml — it should list 27 URLs.
4. Open a wrong URL, e.g. https://huain12.github.io/free-tools/nope.html —
   the custom 404 page should appear.
5. On a phone, check the menu button, the theme toggle (Light/Dark) and that no
   page scrolls sideways.

## If Pages shows 404

- Wait a few more minutes — the first deploy can take up to 10 minutes.
- Check **Settings → Pages**: the source must be branch **main**, folder **/(root)**.
- Check the repository actually contains `index.html` in the root (not inside a
  subfolder). If all files went into a `free-tools/` subfolder by mistake, move them
  to the repository root.
- Check **Actions** tab: the "pages build and deployment" run must be green.
  If it failed, open it and read the error.

## Step 5 — Monetag (do AFTER the site is live)

Do NOT install any ad code before Monetag approves the site.

1. In Monetag, add the site `huain12.github.io` (it is already added for the GTA6
   site; a new site entry may be needed for this project — Monetag registers by domain,
   so check what the dashboard shows).
2. Verify the site using the method Monetag gives you (meta tag in `<head>`).
   The placeholder comment in `index.html` marks exactly where the tag goes.
3. Only after verification, create a Multitag zone, copy the REAL script code
   Monetag gives you, and paste it into `index.html` right after the verification
   tag. Never invent a zone number or publisher ID.
4. Re-upload `index.html`, wait for Pages to redeploy, and confirm the script
   is present on the live page.

## Step 6 — Google Search Console (do AFTER the site is live)

1. Add a URL-prefix property for `https://huain12.github.io/free-tools/`.
2. Verify ownership with the HTML-tag method (add the tag to `index.html`,
   re-upload, then click Verify).
3. Submit the sitemap: `https://huain12.github.io/free-tools/sitemap.xml`.
4. Use URL Inspection on the homepage and click **Request indexing**.

## Step 7 — Optional: Google Analytics

If you want visitor stats later, create a GA4 property, take the Measurement ID
(`G-XXXXXXX`) and add the gtag snippet to every page's `<head>`. Not required
for launch.

## Files in this package

- `index.html` — homepage (search, categories, Popular/Latest tools)
- `tools/*.html` — 20 tool pages
- `about.html`, `contact.html`, `privacy-policy.html`, `disclaimer.html`, `terms.html`
- `404.html`, `sitemap.xml`, `robots.txt`
- `css/style.css`, `js/main.js`, `js/qrcode.js` (MIT QR library, vendored locally)
- `BUILD_REPORT.md` — quality-control report for this build
- `DEPLOYMENT.md` — this file
