require("dotenv").config();

// Public portfolio URL for links in emails. When unset, the portfolio link and button are left out.
const SITE_URL = process.env.SITE_URL || "";
const SITE_LABEL = SITE_URL.replace(/^https?:\/\//, "").replace(/\/$/, "");
const GITHUB_URL = "https://github.com/omkar-frontend";
const LINKEDIN_URL = "https://www.linkedin.com/in/omkarbokil/";
const SIGNATURE = "Omkar Bokil";
const ROLE = "Software Developer";

const FONT = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Inter, Roboto, 'Helvetica Neue', Arial, sans-serif";
const C = {
  page: "#f5f5f4",
  card: "#ffffff",
  border: "#e7e5e4",
  text: "#1c1917",
  body: "#44403c",
  muted: "#78716c",
  subtle: "#fafaf9",
  accent: "#059669",
};

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatDate(date) {
  return (
    date.toLocaleString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "UTC",
    }) + " UTC"
  );
}

function firstNameOf(name) {
  return name.split(" ")[0];
}

// Shared card layout. `preheader` is the hidden inbox preview line.
function layout({ preheader, body }) {
  const links = [
    SITE_URL && `<a href="${SITE_URL}" style="color:${C.muted};text-decoration:none;">${escapeHtml(SITE_LABEL)}</a>`,
    `<a href="${LINKEDIN_URL}" style="color:${C.muted};text-decoration:none;">LinkedIn</a>`,
    `<a href="${GITHUB_URL}" style="color:${C.muted};text-decoration:none;">GitHub</a>`,
  ]
    .filter(Boolean)
    .join(`<span style="color:${C.border};">&nbsp;&nbsp;|&nbsp;&nbsp;</span>`);

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="color-scheme" content="light" />
<meta name="supported-color-schemes" content="light" />
<title>${escapeHtml(SIGNATURE)}</title>
</head>
<body style="margin:0;padding:0;background:${C.page};-webkit-font-smoothing:antialiased;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">${escapeHtml(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${C.page}" style="background:${C.page};">
  <tr>
    <td align="center" style="padding:40px 16px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;">
        <tr>
          <td style="padding:0 4px 20px;font-family:${FONT};font-size:18px;font-weight:600;color:${C.text};letter-spacing:-0.2px;">
            ${escapeHtml(SIGNATURE)}<span style="color:${C.accent};font-size:26px;line-height:0;">.</span>
          </td>
        </tr>
        <tr>
          <td bgcolor="${C.card}" style="background:${C.card};border:1px solid ${C.border};border-radius:16px;padding:40px 40px 36px;font-family:${FONT};font-size:15px;line-height:1.65;color:${C.body};">
            ${body}
          </td>
        </tr>
        <tr>
          <td align="center" style="padding:24px 4px 0;font-family:${FONT};font-size:12px;line-height:1.6;color:${C.muted};">
            ${links}
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>
</body>
</html>`;
}

function eyebrow(text) {
  return `<p style="margin:0 0 10px;font-size:12px;font-weight:600;letter-spacing:1.2px;text-transform:uppercase;color:${C.accent};">${text}</p>`;
}

function heading(text) {
  return `<h1 style="margin:0 0 20px;font-size:24px;line-height:1.3;font-weight:600;color:${C.text};letter-spacing:-0.3px;">${text}</h1>`;
}

function paragraph(html) {
  return `<p style="margin:0 0 16px;">${html}</p>`;
}

function messageBlock(message, label) {
  return `
    <p style="margin:24px 0 8px;font-size:12px;font-weight:600;letter-spacing:1.2px;text-transform:uppercase;color:${C.muted};">${label}</p>
    <div style="background:${C.subtle};border:1px solid ${C.border};border-left:3px solid ${C.accent};border-radius:10px;padding:18px 20px;margin:0 0 28px;font-size:15px;line-height:1.65;color:${C.text};white-space:pre-wrap;word-break:break-word;">${escapeHtml(message)}</div>`;
}

function button(href, label) {
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:4px 0 8px;">
    <tr>
      <td bgcolor="${C.text}" style="background:${C.text};border-radius:10px;">
        <a href="${href}" style="display:inline-block;padding:13px 24px;font-family:${FONT};font-size:14px;font-weight:600;color:#ffffff;text-decoration:none;">${label}</a>
      </td>
    </tr>
  </table>`;
}

function detailRow(label, valueHtml, last = false) {
  const border = last ? "" : `border-bottom:1px solid ${C.border};`;
  return `<tr>
    <td width="96" style="padding:12px 0;${border}font-size:13px;color:${C.muted};vertical-align:top;">${label}</td>
    <td style="padding:12px 0;${border}font-size:14px;color:${C.text};font-weight:500;word-break:break-word;">${valueHtml}</td>
  </tr>`;
}

// Sent to the site owner when someone submits the Connect form.
function leadNotification({ name, email, message }) {
  const receivedAt = formatDate(new Date());
  const replyHref = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent("Re: Your message")}`;

  const html = layout({
    preheader: `${name}: ${message.slice(0, 90)}`,
    body: `
      ${eyebrow("New message")}
      ${heading(`${escapeHtml(name)} reached out through your portfolio`)}
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 8px;border-top:1px solid ${C.border};">
        ${detailRow("Name", escapeHtml(name))}
        ${detailRow("Email", `<a href="mailto:${escapeHtml(email)}" style="color:${C.accent};text-decoration:none;">${escapeHtml(email)}</a>`)}
        ${detailRow("Received", escapeHtml(receivedAt), true)}
      </table>
      ${messageBlock(message, "Message")}
      ${button(replyHref, `Reply to ${escapeHtml(firstNameOf(name))}`)}
      <p style="margin:16px 0 0;font-size:13px;color:${C.muted};">You can also reply to this email directly.</p>
    `,
  });

  const text = [
    `New message from ${name}`,
    "",
    `Name:     ${name}`,
    `Email:    ${email}`,
    `Received: ${receivedAt}`,
    "",
    "Message:",
    message,
    "",
    "Reply to this email to respond directly.",
  ].join("\n");

  return { subject: `New message from ${name}`, html, text };
}

// Confirmation sent to the visitor.
function autoReply({ name, message }) {
  const firstName = firstNameOf(name);

  const html = layout({
    preheader: "Thanks for reaching out. I'll get back to you soon.",
    body: `
      ${heading(`Thanks for reaching out, ${escapeHtml(firstName)}`)}
      ${paragraph("I've received your message and appreciate you taking the time to get in touch. I'll read it carefully and get back to you within a day or two.")}
      ${paragraph(
        SITE_URL
          ? "In the meantime, you're welcome to explore more of my work."
          : `In the meantime, you're welcome to explore more of my work on <a href="${GITHUB_URL}" style="color:${C.accent};text-decoration:none;">GitHub</a>.`
      )}
      ${messageBlock(message, "Your message")}
      ${SITE_URL ? button(SITE_URL, "View my portfolio") : ""}
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:28px 0 0;border-top:1px solid ${C.border};">
        <tr>
          <td style="padding-top:24px;">
            <p style="margin:0 0 2px;font-size:15px;color:${C.body};">Best regards,</p>
            <p style="margin:0;font-size:15px;font-weight:600;color:${C.text};">${SIGNATURE}</p>
            <p style="margin:0;font-size:13px;color:${C.muted};">${ROLE}</p>
          </td>
        </tr>
      </table>
    `,
  });

  const text = [
    `Thanks for reaching out, ${firstName}`,
    "",
    "I've received your message and appreciate you taking the time to get in touch. I'll read it carefully and get back to you within a day or two.",
    "",
    "Your message:",
    message,
    "",
    "Best regards,",
    SIGNATURE,
    ROLE,
    "",
    [SITE_URL, LINKEDIN_URL, GITHUB_URL].filter(Boolean).join("  |  "),
  ].join("\n");

  return { subject: "Thanks for reaching out", html, text };
}

module.exports = { leadNotification, autoReply };
