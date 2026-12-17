const express = require("express");
const supabase = require("./supabase");
const cors = require("cors");
const { rateLimit } = require("express-rate-limit");
const dotenv = require("dotenv");
const { verifyTurnstile } = require("./turnstile");
const { sendLeadNotification, sendAutoReply } = require("./brevo");
const { getArticles } = require("./medium");
dotenv.config();

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const app = express();

// Behind one hosting proxy, so req.ip is the visitor's IP rather than the proxy's.
app.set("trust proxy", 1);

const connectionLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  // Only count messages that went through, so a typo or a captcha retry does not use up the allowance.
  skipFailedRequests: true,
  message: { error: "Too many messages, please try again later" },
});

// macOS uses port 5000 for AirPlay Receiver; use another port (e.g. 5050) in dev.
const PORT = Number(process.env.PORT) || 5050;

// FRONTEND_URL may list several origins separated by commas. Trailing slashes are ignored,
// since a browser's Origin header never has one and a mismatch silently breaks CORS.
const normalizeOrigin = (origin) => origin.trim().replace(/\/+$/, "").toLowerCase();
const allowedOrigins = new Set(
  ["http://localhost:5173", ...(process.env.FRONTEND_URL ?? "").split(",")]
    .map(normalizeOrigin)
    .filter(Boolean)
);

const corsOptions = {
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.has(normalizeOrigin(origin))) return callback(null, true);
    console.warn(`CORS blocked origin: ${origin}. Allowed: ${[...allowedOrigins].join(", ")}`);
    callback(null, false);
  },
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
};

app.use(cors(corsOptions));
app.use(express.json());

//  GET /articles
app.get("/articles", async (_req, res) => {
  try {
    res.set("Cache-Control", "public, max-age=900");
    res.json(await getArticles());
  } catch (err) {
    console.error("GET /articles failed:", err);
    res.status(502).json({ error: "Could not load articles" });
  }
});

//  POST /connection
app.post("/connection", connectionLimiter, async (req, res) => {
  try {
    const body = req.body ?? {};
    const { turnstileToken, website } = body;

    // Honeypot: the "website" field is hidden from people, so only bots fill it in.
    // Pretend it worked so the bot doesn't retry.
    if (website) {
      return res.json({});
    }

    const name = String(body.name ?? "").trim();
    const email = String(body.email ?? "").trim();
    const message = String(body.message ?? "").trim();

    if (!name || !email || !message) {
      return res.status(400).json({ error: "name, email, and message are required" });
    }
    if (!EMAIL_PATTERN.test(email) || name.length > 100 || email.length > 254 || message.length > 5000) {
      return res.status(400).json({ error: "Invalid name, email, or message" });
    }

    const human = await verifyTurnstile(turnstileToken, req.ip);
    if (!human) {
      return res.status(403).json({ error: "Captcha verification failed" });
    }

    const { data, error } = await supabase
      .schema("portfolio")
      .from("connections")
      .insert({ name, email, message });

    if (error) {
      console.error("Supabase Error:", error);
      return res.status(500).json({ error: "Failed to save message" });
    }

    // The message is already saved, so an email failure is logged rather than surfaced to the visitor.
    const results = await Promise.allSettled([
      sendLeadNotification({ name, email, message }),
      sendAutoReply({ name, email }),
    ]);
    results
      .filter((r) => r.status === "rejected")
      .forEach((r) => console.error("Brevo Error:", r.reason));

    res.json(data ?? {});
  } catch (err) {
    console.error("POST /connection failed:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

if (require.main === module) {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

module.exports = app;
