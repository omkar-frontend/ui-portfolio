require("dotenv").config();
const { leadNotification, autoReply } = require("./emailTemplates");

const BREVO_URL = "https://api.brevo.com/v3/smtp/email";

async function sendEmail({ to, subject, html, text, replyTo }) {
  const res = await fetch(BREVO_URL, {
    method: "POST",
    headers: {
      "api-key": process.env.BREVO_API_KEY,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      sender: { email: process.env.MAIL_FROM_EMAIL, name: process.env.MAIL_FROM_NAME },
      to: [to],
      subject,
      htmlContent: html,
      textContent: text,
      ...(replyTo ? { replyTo } : {}),
    }),
  });

  if (!res.ok) {
    const detail = await res.text();
    throw new Error(`Brevo send failed (${res.status}): ${detail}`);
  }
}

// Notifies the site owner about a new message; replying goes straight to the visitor.
function sendLeadNotification({ name, email, message }) {
  return sendEmail({
    to: { email: process.env.LEAD_NOTIFY_EMAIL },
    replyTo: { email, name },
    ...leadNotification({ name, email, message }),
  });
}

// Confirmation sent back to the visitor.
function sendAutoReply({ name, email, message }) {
  const replyTo = process.env.MAIL_REPLY_TO ? { email: process.env.MAIL_REPLY_TO } : undefined;
  return sendEmail({
    to: { email, name },
    replyTo,
    ...autoReply({ name, message }),
  });
}

module.exports = { sendLeadNotification, sendAutoReply };
