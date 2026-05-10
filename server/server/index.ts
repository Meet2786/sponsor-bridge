import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";


//backend For UI - First development




// ── Routes ────────────────────────────────────
import authRoutes from "./modules/auth/auth.routes";
import societyRoutes from "./modules/society/society.routes";
import sponsorRoutes from "./modules/sponsor/sponsor.routes";
import {
  societyProposalRouter,
  sponsorProposalRouter,
} from "./modules/proposals/proposals.routes";
import outreachRoutes from "./modules/outreach/outreach.routes";
import discoverRoutes from "./modules/discover/discover.routes";
import {
  societyAnalyticsRouter,
  sponsorAnalyticsRouter,
} from "./modules/analytics/analytics.routes";
import notificationRoutes from "./modules/notifications/notifications.routes";

// ── Middleware ────────────────────────────────
import { errorHandler, notFound } from "./middleware/errorHandler";

// ── Jobs ──────────────────────────────────────
import {
  dispatchScheduledEmails,
  dispatchEmailAutomations,
} from "./utils/scheduledJobs";

// ─────────────────────────────────────────────
// App setup
// ─────────────────────────────────────────────
const app = express();

// ── Security headers ──────────────────────────
app.use(helmet());

// ── CORS ──────────────────────────────────────
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// ── Body parsing ──────────────────────────────
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));

// ── HTTP logging ──────────────────────────────
if (process.env.NODE_ENV !== "test") {
  app.use(morgan(process.env.NODE_ENV === "production" ? "combined" : "dev"));
}

// ── Global rate limiter ───────────────────────
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: "Too many requests, please try again later." },
});
app.use(globalLimiter);

// ── Auth-specific rate limiter (stricter) ─────
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: "Too many auth attempts, please wait." },
});

// ─────────────────────────────────────────────
// Health check
// ─────────────────────────────────────────────
app.get("/health", (_req, res) => {
  res.json({
    success: true,
    status: "ok",
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV,
  });
});

// ─────────────────────────────────────────────
// API Routes
// ─────────────────────────────────────────────

// Auth (public)
app.use("/api/auth", authLimiter, authRoutes);

// Society routes  →  /api/society/*
app.use("/api/society", societyRoutes);
app.use("/api/society/proposals", societyProposalRouter);
app.use("/api/society/outreach", outreachRoutes);
app.use("/api/society/analytics", societyAnalyticsRouter);

// Sponsor routes  →  /api/sponsor/*
app.use("/api/sponsor", sponsorRoutes);
app.use("/api/sponsor/proposals", sponsorProposalRouter);
app.use("/api/sponsor/discover", discoverRoutes);
app.use("/api/sponsor/analytics", sponsorAnalyticsRouter);

// Shared (both roles)
app.use("/api/notifications", notificationRoutes);

// ─────────────────────────────────────────────
// 404 + global error handler
// ─────────────────────────────────────────────
app.use(notFound);
app.use(errorHandler);

// ─────────────────────────────────────────────
// Background jobs
// ─────────────────────────────────────────────
const startJobs = () => {
  // Run scheduled email dispatcher every 5 minutes
  setInterval(async () => {
    try {
      await dispatchScheduledEmails();
    } catch (err) {
      console.error("[Job] dispatchScheduledEmails error:", err);
    }
  }, 5 * 60 * 1000);

  // Run automation dispatcher every 6 hours
  setInterval(async () => {
    try {
      await dispatchEmailAutomations();
    } catch (err) {
      console.error("[Job] dispatchEmailAutomations error:", err);
    }
  }, 6 * 60 * 60 * 1000);

  console.log("[Jobs] Background jobs started.");
};

// ─────────────────────────────────────────────
// Start server
// ─────────────────────────────────────────────
const PORT = parseInt(process.env.PORT || "5000", 10);

app.listen(PORT, () => {
  console.log(`
  ╔═══════════════════════════════════════╗
  ║       SponsorBridge API Server        ║
  ╠═══════════════════════════════════════╣
  ║  Port    : ${PORT}                       ║
  ║  Env     : ${(process.env.NODE_ENV || "development").padEnd(12)}           ║
  ║  DB      : MongoDB (Prisma)           ║
  ║  AI      : Claude (Anthropic)         ║
  ║  Email   : Resend                     ║
  ╚═══════════════════════════════════════╝
  `);
  startJobs();
});

export default app;
