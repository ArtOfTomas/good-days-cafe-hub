# Local SEO & AI Visibility Client Presentation Template

A sleek, executive-grade, mobile-first and print-ready client presentation app built with **React**, **Vite**, and **Tailwind CSS**.

## 2-Minute Client Swap Workflow

All client-specific copy, scores, competitors, audit diagnostics, money pages, target suburbs, roadmap tasks, KPIs, and agency branding live in a **single portable file**:

1. Replace [`src/data/clientData.json`](src/data/clientData.json) with your new client's data.
2. Drop the client's Local Search Grid heat map screenshot into `public/heatmap.png` (or update `visualProof.heatmap.imagePath` in `clientData.json`).
3. Optional: Paste a Loom `/share/` or `/embed/` link into `client.loomEmbedUrl` to automatically reveal the 2-Minute Executive Walkthrough Video card in the header (leave empty `""` to hide cleanly).
4. Run `npm run build` and deploy `dist/` to Netlify, Vercel, or Cloudflare Pages.

## Commands

```bash
npm install
npm run dev      # Local development server
npm run build    # Production build to /dist
npm run preview  # Preview production build locally
```
