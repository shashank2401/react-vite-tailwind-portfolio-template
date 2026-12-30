# Shashank — Portfolio

Personal portfolio built with **React**, **Vite**, **Tailwind CSS**, and **Framer Motion**, deployed on **Vercel**.

## Highlights

- **Single-page editorial layout** with dark-first palette and light-mode toggle
- **Live competitive programming stats** via `/api/cp-stats` (Vercel Serverless Function with 1-hour Edge CDN caching) for **Codeforces**, **LeetCode**, and **CodeChef**, with automatic static fallbacks
- **Centralized content config** in [`src/data/profile.js`](src/data/profile.js) for quick updates to projects, skills, and bio
- **Web3Forms contact form** with honeypot spam protection

## Local Development

```bash
npm install
npm run dev
```

## Contact Form Setup (Web3Forms)

1. Get a free access key at [web3forms.com](https://web3forms.com).
2. Add `VITE_WEB3FORMS_KEY=<your-access-key>` in **Vercel → Project Settings → Environment Variables** (or in a local `.env` file).
3. Redeploy.