// Vercel Serverless Function: /api/contact
// Sends portfolio contact form submissions directly to your Gmail via Nodemailer.
// Required Vercel Environment Variables:
//   GMAIL_USER         — your Gmail address (e.g. you@gmail.com)
//   GMAIL_APP_PASSWORD — 16-character Google App Password (https://myaccount.google.com/apppasswords)

import nodemailer from "nodemailer";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { name, email, message, botcheck } = req.body || {};

  // Silently accept honeypot triggers
  if (botcheck) {
    return res.status(200).json({ ok: true });
  }

  const cleanName = typeof name === "string" ? name.trim() : "";
  const cleanEmail = typeof email === "string" ? email.trim() : "";
  const cleanMessage = typeof message === "string" ? message.trim() : "";

  if (!cleanName || !cleanEmail || !cleanMessage) {
    return res.status(400).json({ error: "Please fill in all fields." });
  }

  if (!EMAIL_RE.test(cleanEmail)) {
    return res.status(400).json({ error: "Please enter a valid email address." });
  }

  if (cleanName.length > 120 || cleanEmail.length > 200 || cleanMessage.length > 5000) {
    return res.status(400).json({ error: "Input exceeds maximum allowed length." });
  }

  const user = process.env.GMAIL_USER?.trim();
  const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "");

  if (!user || !pass) {
    return res.status(503).json({
      error: "Contact form isn't configured yet. Please reach out on X (@ryuzaki2401).",
    });
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user, pass },
    });

    await transporter.sendMail({
      from: `"Shashank Portfolio" <${user}>`,
      to: user,
      replyTo: `"${cleanName.replace(/"/g, "")}" <${cleanEmail}>`,
      subject: `[Portfolio] New message from ${cleanName}`,
      text: `Name: ${cleanName}\nEmail: ${cleanEmail}\n\n${cleanMessage}`,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 560px; color: #18181b; line-height: 1.6;">
          <h2 style="margin: 0 0 12px; font-size: 18px;">New Portfolio Message</h2>
          <p style="margin: 0 0 4px;"><strong>From:</strong> ${escapeHtml(cleanName)} (${escapeHtml(cleanEmail)})</p>
          <hr style="border: none; border-top: 1px solid #e4e4e7; margin: 16px 0;" />
          <p style="white-space: pre-wrap; margin: 0;">${escapeHtml(cleanMessage)}</p>
        </div>
      `,
    });

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error("Failed to send contact email:", err);
    return res.status(500).json({
      error: "Couldn't send your message right now. Please try again or DM on X.",
    });
  }
}
