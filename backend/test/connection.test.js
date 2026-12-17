const test = require("node:test");
const assert = require("node:assert/strict");

process.env.SUPABASE_URL = "http://supabase.test";
process.env.SUPABASE_ANON_KEY = "anon";
process.env.TURNSTILE_SECRET_KEY = "secret";
process.env.BREVO_API_KEY = "brevo";
process.env.LEAD_NOTIFY_EMAIL = "me@example.com";

const realFetch = global.fetch;

// Every outside call (Turnstile, Supabase, Brevo) goes through fetch, so one stub covers them all.
const calls = [];
let captchaOk = true;
global.fetch = async (url, init) => {
  const u = String(url);
  calls.push({ url: u, body: init?.body });
  if (u.includes("turnstile")) return Response.json({ success: captchaOk });
  if (u.includes("supabase.test")) return new Response(null, { status: 201 });
  return Response.json({});
};

const app = require("../server");
let server, base;
test.before(async () => {
  await new Promise((resolve) => (server = app.listen(0, resolve)));
  base = `http://127.0.0.1:${server.address().port}`;
});
test.after(() => server.close());
test.beforeEach(() => {
  calls.length = 0;
  captchaOk = true;
});

// Talks to our own server with the real fetch; the stub only answers outside calls.
const send = (body) =>
  realFetch(`${base}/connection`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
const ok = { name: "Ann", email: "ann@example.com", message: "Hi", turnstileToken: "t" };

test("honeypot: pretends success, saves nothing", async () => {
  const res = await send({ ...ok, website: "spam" });
  assert.equal(res.status, 200);
  assert.equal(calls.length, 0);
});

test("bad email is rejected before any outside call", async () => {
  const res = await send({ ...ok, email: "nope" });
  assert.equal(res.status, 400);
  assert.equal(calls.length, 0);
});

test("failed captcha: 403 and nothing saved", async () => {
  captchaOk = false;
  const res = await send(ok);
  assert.equal(res.status, 403);
  assert.ok(!calls.some((c) => c.url.includes("supabase.test")));
});

test("good request: saved, then notification and auto-reply sent without echoing the message", async () => {
  const res = await send({ ...ok, message: "unique-visitor-text" });
  assert.equal(res.status, 200);
  const urls = calls.map((c) => c.url);
  assert.ok(urls.findIndex((u) => u.includes("supabase.test")) < urls.findIndex((u) => u.includes("brevo")));
  const emails = calls.filter((c) => c.url.includes("brevo"));
  assert.equal(emails.length, 2);
  const toVisitor = emails.find((c) => JSON.parse(c.body).to[0].email === "ann@example.com");
  assert.ok(toVisitor && !toVisitor.body.includes("unique-visitor-text"));
});
