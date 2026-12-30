# Shashank — Portfolio

Personal portfolio built with **React**, **Vite**, **Tailwind CSS**, and **Framer Motion**, deployed on **Vercel**.

## Highlights

- **Single-page editorial layout** with dark-first palette and light-mode toggle
- **Live competitive programming stats** via `/api/cp-stats` (Vercel Serverless Function with 1-hour Edge CDN caching) for **Codeforces**, **LeetCode**, and **CodeChef**, with automatic static fallbacks
- **Direct Gmail contact form** via `/api/contact` (Nodemailer + Gmail App Password) with honeypot spam protection and zero third-party form services
- **Centralized content config** in [`src/data/profile.js`](src/data/profile.js) for quick updates to projects, skills, and bio

## Local Development

```bash
npm install
npm run dev
```

## Contact Form Setup (Gmail)

1. Enable 2-Step Verification on your Google Account, then create an App Password at [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords).
2. In **Vercel → Project Settings → Environment Variables**, add:
   - `GMAIL_USER` — your Gmail address
   - `GMAIL_APP_PASSWORD` — the 16-character App Password
3. Redeploy.