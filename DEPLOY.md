# Deploying

The build produces a **static export**: plain HTML, CSS, JS and images in `out/`.
There is no server, no adapter and no runtime.

---

## Cloudflare Pages

### Build settings

Pages project → **Settings** → **Build & deployments** → **Build configuration**
→ *Edit*:

| Field | Value |
| --- | --- |
| Framework preset | **None** |
| Build command | `npm run build` |
| Build output directory | `out` |
| Root directory | *(blank)* |

**Do not pick the Next.js preset.** It sets the build command to
`npx @cloudflare/next-on-pages@1`, which is deprecated and fails to install with
`ERESOLVE`. The command is stored in the Pages project, not in this repository, so
nothing committed here can override it. If a build fails that way, replace the
command as above.

Then **Settings → Variables and Secrets** → add:

| Name | Value |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://subhambhattacharya.com` |

Save, then **Deployments → Retry deployment**. Changing build settings does not
trigger a rebuild on its own.

### Deploying without the Git integration

Build locally and upload the folder:

```bash
npm install
npm run build
npx wrangler pages deploy out --project-name=personal-website
```

This uses no build command, no framework preset and no adapter.

### Custom domain

Pages project → **Custom domains** → **Set up a domain** → enter
`subhambhattacharya.com`. DNS is already on Cloudflare, so the record is
created for you. Add `www` as a second domain if you want it to redirect.

---

## GitHub stats refresh

The GitHub figures and the contribution graph on /open-source come from
`src/content/github-stats.json`. The **Refresh GitHub stats** workflow updates
it every morning (09:47 IST) and commits it, and that commit triggers the
Cloudflare Pages build. No deploy hook or secret is needed.

- Run it now: GitHub → **Actions** → **Refresh GitHub stats** → **Run workflow**.
- If the stats look stale, check that workflow's last run first.
- Never put `[skip ci]` in that commit message: Cloudflare Pages skips builds
  whose message contains it.

---

## Vercel

Import the repository. Everything is detected automatically. Set
`NEXT_PUBLIC_SITE_URL` and deploy.

---

## Anywhere else

`npm run build` writes `out/`. Upload that folder to any static host: Netlify,
GitHub Pages, S3, nginx. `public/_headers` and `public/_redirects` are read by
Cloudflare Pages; elsewhere, set the same headers in the host's own way.

## Local preview of the real output

```bash
npm run build
npm run preview      # serves out/ at http://localhost:3000
```
