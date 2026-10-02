require("dotenv").config();

const VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

async function verifyTurnstile(token, remoteIp) {
  if (!process.env.TURNSTILE_SECRET_KEY) {
    throw new Error("TURNSTILE_SECRET_KEY is not configured");
  }
  if (!token) return false;

  const body = new URLSearchParams({
    secret: process.env.TURNSTILE_SECRET_KEY,
    response: token,
  });
  if (remoteIp) body.append("remoteip", remoteIp);

  const res = await fetch(VERIFY_URL, { method: "POST", body });
  if (!res.ok) throw new Error(`Turnstile verify failed with status ${res.status}`);

  const result = await res.json();
  if (!result.success) {
    console.warn("Turnstile rejected token:", result["error-codes"]);
  }
  return result.success === true;
}

module.exports = { verifyTurnstile };
