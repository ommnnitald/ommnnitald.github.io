# Deployment Guide

This portfolio is configured with `output: "export"` in `next.config.ts`, producing a pure static bundle in `out/` that deploys at zero cost on **Cloudflare Pages**, **GitHub Pages**, or **Vercel**.

---

## 0. Before Deploying: Add Your Resume PDF

Copy your PDF into `public/`:

```bash
cp /path/to/Om_Prakash_Sonkar_Lead_AI_Engineer_2026.pdf public/Om_Prakash_Sonkar_Lead_AI_Engineer_2026.pdf
```

Then rebuild the static export:

```bash
npm run build
```

---

## 1. Cloudflare Pages (Recommended — Zero Cost, Global Edge)

Build the static site and deploy `out/` directly via Wrangler:

```bash
npm run build
npx wrangler pages deploy out --project-name om-prakash-sonkar-portfolio
```

Or connect your GitHub repository in the **Cloudflare Dashboard → Workers & Pages → Create → Pages**:
- **Build command:** `npm run build`
- **Build output directory:** `out`

---

## 2. GitHub Pages (`https://ommnnitald.github.io`)

This repository includes a ready-to-use GitHub Actions workflow at `.github/workflows/deploy.yml`.

1. Create or use the GitHub repository `ommnnitald/ommnnitald.github.io`.
2. In the GitHub repo go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
3. Push to `main`:

```bash
git remote add origin https://github.com/ommnnitald/ommnnitald.github.io.git
git branch -M main
git push -u origin main
```

GitHub Actions will build `out/` and publish live to `https://ommnnitald.github.io`.

---

## 3. Vercel Free Tier (Optional)

```bash
npx vercel --prod
```

