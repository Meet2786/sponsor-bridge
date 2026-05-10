import { Router, Request, Response, NextFunction } from "express";
import { body, query } from "express-validator";
import prisma from "../../config/prisma";
import { authenticate, requireSociety, requireSponsor } from "../../middleware/auth";
import { validate } from "../../middleware/validate";
import { AppError } from "../../middleware/errorHandler";
import { computeAiMatchScore } from "../../utils/aiScore";
import { recalculateReputation } from "../../utils/reputation";
import { sendEmail, emailTemplates } from "../../utils/email";
import { SPONSORSHIP_TIERS, EVENT_TYPES, PROPOSAL_STATUSES } from "../../config/constants";

const router = Router();

// ══════════════════════════════════════════════
//  SOCIETY — Proposal routes
// ══════════════════════════════════════════════

const societyRouter = Router();
societyRouter.use(authenticate, requireSociety);

// ── POST /society/proposals ────────────────────
// Society creates a new proposal targeting a specific sponsor
societyRouter.post(
  "/",
  [
    body("sponsorId").notEmpty().withMessage("Sponsor ID required"),
    body("eventName").trim().notEmpty().withMessage("Event name required"),
    body("eventDescription").optional().trim(),
    body("eventType")
      .isIn(EVENT_TYPES)
      .withMessage("Invalid event type"),
    body("eventDate").optional().isISO8601().toDate(),
    body("tier").isIn(SPONSORSHIP_TIERS).withMessage("Invalid tier"),
    body("amountRequested")
      .isInt({ min: 1 })
      .withMessage("Amount must be a positive integer (in cents)"),
  ],
  validate,
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const {
        sponsorId, eventName, eventDescription,
        eventType, eventDate, tier, amountRequested,
      } = req.body;

      // Verify sponsor exists
      const sponsor = await prisma.sponsor.findUnique({
        where: { id: sponsorId },
        include: { user: { select: { email: true } } },
      });
      if (!sponsor) throw new AppError("Sponsor not found", 404);

      // Get society
      const society = await prisma.society.findUnique({
        where: { userId: req.user!.userId },
      });
      if (!society) throw new AppError("Society profile not found", 404);

      // Check for duplicate pending proposal to same sponsor for same event
      const duplicate = await prisma.proposal.findFirst({
        where: {
          societyId: society.id,
          sponsorId,
          eventName,
          status: "PENDING_REVIEW",
        },
      });
      if (duplicate)
        throw new AppError(
          "A pending proposal for this event already exists with this sponsor",
          409
        );

      // Compute AI match score
      let aiScore: number | undefined;
      let aiScoreReason: string | undefined;
      try {
        const result = await computeAiMatchScore({
          societyName: society.name,
          societyCategory: society.category,
          societyNiches: society.niches,
          societyDescription: society.description ?? "",
          memberCount: society.memberCount ?? 0,
          reputationScore: society.reputationScore,
          avgEventAttendance: society.avgEventAttendance ?? 0,
          eventName,
          eventType,
          eventDescription: eventDescription ?? "",
          amountRequested,
          tier,
          sponsorCompany: sponsor.companyName,
          sponsorIndustry: sponsor.industry,
          sponsorTargetAudiences: sponsor.targetAudiences,
          sponsorPreferredSectors: sponsor.preferredSectors,
          sponsorGoals: sponsor.sponsorshipGoals ?? "",
          sponsorAnnualBudget: sponsor.annualBudget,
          sponsorMinPerSponsorship: sponsor.minPerSponsorship,
          sponsorMaxPerSponsorship: sponsor.maxPerSponsorship,
        });
        aiScore = result.score;
        aiScoreReason = result.reason;
      } catch (e) {
        console.error("AI scoring failed, continuing without score:", e);
      }

      const proposal = await prisma.proposal.create({
        data: {
          societyId: society.id,
          sponsorId,
          eventName,
          eventDescription,
          eventType,
          eventDate,
          tier,
          amountRequested,
          aiScore,
          aiScoreReason,
        },
        include: { sponsor: { select: { companyName: true } } },
      });

      // Notify sponsor via email
      try {
        await sendEmail({
          to: sponsor.user.email,
          subject: `New Sponsorship Proposal: ${eventName}`,
          html: emailTemplates.proposalReceived({
            sponsorCompany: sponsor.companyName,
            societyName: society.name,
            eventName,
            amount: amountRequested,
            tier,
          }),
        });
      } catch (e) {
        console.error("Email notification failed:", e);
      }

      // Create in-app notification for sponsor
      await prisma.notification.create({
        data: {
          userId: sponsor.user ? (await prisma.user.findUnique({ where: { id: sponsor.userId } }))!.id : sponsor.userId,
          title: "New Proposal Received",
          body: `${society.name} sent a ${tier} proposal for "${eventName}"`,
          link: `/sponsor/proposals`,
        },
      });

      res.status(201).json({ success: true, data: proposal });
    } catch (err) {
      next(err);
    }
  }
);

// ── GET /society/proposals ─────────────────────
societyRouter.get(
  "/",
  [
    query("status").optional().isIn([...PROPOSAL_STATUSES, "ALL"]),
    query("search").optional().trim(),
    query("page").optional().isInt({ min: 1 }),
    query("limit").optional().isInt({ min: 1, max: 100 }),
  ],
  validate,
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const society = await prisma.society.findUnique({
        where: { userId: req.user!.userId },
        select: { id: true },
      });
      if (!society) throw new AppError("Society not found", 404);

      const status = req.query.status as string | undefined;
      const search = req.query.search as string | undefined;
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 20;

      const where: Record<string, unknown> = { societyId: society.id };
      if (status && status !== "ALL") where.status = status;
      if (search) where.eventName = { contains: search, mode: "insensitive" };

      const [proposals, total] = await Promise.all([
        prisma.proposal.findMany({
          where,
          include: {
            sponsor: { select: { companyName: true, industry: true } },
          },
          orderBy: { submittedAt: "desc" },
          skip: (page - 1) * limit,
          take: limit,
        }),
        prisma.proposal.count({ where }),
      ]);

      // Summary stats
      const [totalCount, pendingCount, acceptedCount, totalValueAgg] =
        await Promise.all([
          prisma.proposal.count({ where: { societyId: society.id } }),
          prisma.proposal.count({ where: { societyId: society.id, status: "PENDING_REVIEW" } }),
          prisma.proposal.count({ where: { societyId: society.id, status: "ACCEPTED" } }),
          prisma.proposal.aggregate({
            where: { societyId: society.id, status: "ACCEPTED" },
            _sum: { amountRequested: true },
          }),
        ]);

      res.json({
        success: true,
        data: {
          proposals,
          pagination: { total, page, limit, pages: Math.ceil(total / limit) },
          summary: {
            total: totalCount,
            pending: pendingCount,
            accepted: acceptedCount,
            totalValue: totalValueAgg._sum.amountRequested ?? 0,
          },
        },
      });
    } catch (err) {
      next(err);
    }
  }
);

// ── GET /society/proposals/:id ─────────────────
societyRouter.get(
  "/:id",
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const society = await prisma.society.findUnique({
        where: { userId: req.user!.userId },
        select: { id: true },
      });
      const proposal = await prisma.proposal.findFirst({
        where: { id: req.params.id, societyId: society!.id },
        include: { sponsor: true },
      });
      if (!proposal) throw new AppError("Proposal not found", 404);
      res.json({ success: true, data: proposal });
    } catch (err) {
      next(err);
    }
  }
);

// ── DELETE /society/proposals/:id ─────────────
// Society can only withdraw PENDING proposals
societyRouter.delete(
  "/:id",
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const society = await prisma.society.findUnique({
        where: { userId: req.user!.userId },
        select: { id: true },
      });
      const proposal = await prisma.proposal.findFirst({
        where: { id: req.params.id, societyId: society!.id },
      });
      if (!proposal) throw new AppError("Proposal not found", 404);
      if (proposal.status !== "PENDING_REVIEW")
        throw new AppError("Only pending proposals can be withdrawn", 400);

      await prisma.proposal.update({
        where: { id: req.params.id },
        data: { status: "WITHDRAWN" },
      });

      res.json({ success: true, message: "Proposal withdrawn" });
    } catch (err) {
      next(err);
    }
  }
);

// ══════════════════════════════════════════════
//  SPONSOR — Proposal routes
// ══════════════════════════════════════════════

const sponsorRouter = Router();
sponsorRouter.use(authenticate, requireSponsor);

// ── GET /sponsor/proposals ─────────────────────
sponsorRouter.get(
  "/",
  [
    query("status").optional().isIn([...PROPOSAL_STATUSES, "ALL"]),
    query("search").optional().trim(),
    query("sortBy").optional().isIn(["aiScore", "submittedAt", "amountRequested"]),
    query("page").optional().isInt({ min: 1 }),
    query("limit").optional().isInt({ min: 1, max: 100 }),
  ],
  validate,
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const sponsor = await prisma.sponsor.findUnique({
        where: { userId: req.user!.userId },
        select: { id: true },
      });
      if (!sponsor) throw new AppError("Sponsor not found", 404);

      const status = req.query.status as string | undefined;
      const search = req.query.search as string | undefined;
      const sortBy = (req.query.sortBy as string) || "submittedAt";
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 20;

      const where: Record<string, unknown> = { sponsorId: sponsor.id };
      if (status && status !== "ALL") where.status = status;
      if (search) where.eventName = { contains: search, mode: "insensitive" };

      const [proposals, total] = await Promise.all([
        prisma.proposal.findMany({
          where,
          include: {
            society: {
              select: {
                name: true,
                university: true,
                memberCount: true,
                reputationScore: true,
                isVerified: true,
                category: true,
              },
            },
          },
          orderBy: { [sortBy]: "desc" },
          skip: (page - 1) * limit,
          take: limit,
        }),
        prisma.proposal.count({ where }),
      ]);

      const [totalReceived, pendingReview, highMatch, totalValueAgg] =
        await Promise.all([
          prisma.proposal.count({ where: { sponsorId: sponsor.id } }),
          prisma.proposal.count({ where: { sponsorId: sponsor.id, status: "PENDING_REVIEW" } }),
          prisma.proposal.count({
            where: { sponsorId: sponsor.id, status: "PENDING_REVIEW", aiScore: { gte: 85 } },
          }),
          prisma.proposal.aggregate({
            where: { sponsorId: sponsor.id, status: "ACCEPTED" },
            _sum: { amountRequested: true },
          }),
        ]);

      res.json({
        success: true,
        data: {
          proposals,
          pagination: { total, page, limit, pages: Math.ceil(total / limit) },
          summary: {
            totalReceived,
            pendingReview,
            highMatch,
            totalValue: totalValueAgg._sum.amountRequested ?? 0,
          },
        },
      });
    } catch (err) {
      next(err);
    }
  }
);

// ── GET /sponsor/proposals/:id ─────────────────
sponsorRouter.get(
  "/:id",
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const sponsor = await prisma.sponsor.findUnique({
        where: { userId: req.user!.userId },
        select: { id: true },
      });
      const proposal = await prisma.proposal.findFirst({
        where: { id: req.params.id, sponsorId: sponsor!.id },
        include: {
          society: {
            select: {
              name: true, university: true, description: true,
              memberCount: true, reputationScore: true, isVerified: true,
              website: true, instagramHandle: true, twitterHandle: true,
              linkedinUrl: true, category: true, niches: true,
              city: true, country: true,
            },
          },
        },
      });
      if (!proposal) throw new AppError("Proposal not found", 404);
      res.json({ success: true, data: proposal });
    } catch (err) {
      next(err);
    }
  }
);

// ── PATCH /sponsor/proposals/:id/status ────────
// Sponsor accepts, declines, or marks as negotiating
sponsorRouter.patch(
  "/:id/status",
  [
    body("status")
      .isIn(["ACCEPTED", "REJECTED", "NEGOTIATING"])
      .withMessage("Status must be ACCEPTED, REJECTED, or NEGOTIATING"),
  ],
  validate,
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const sponsor = await prisma.sponsor.findUnique({
        where: { userId: req.user!.userId },
      });
      if (!sponsor) throw new AppError("Sponsor not found", 404);

      const proposal = await prisma.proposal.findFirst({
        where: { id: req.params.id, sponsorId: sponsor.id },
        include: {
          society: { include: { user: { select: { email: true } } } },
        },
      });
      if (!proposal) throw new AppError("Proposal not found", 404);
      if (!["PENDING_REVIEW", "NEGOTIATING"].includes(proposal.status))
        throw new AppError("This proposal cannot be updated", 400);

      const updated = await prisma.proposal.update({
        where: { id: proposal.id },
        data: { status: req.body.status, reviewedAt: new Date() },
      });

      // Notify society
      try {
        await sendEmail({
          to: proposal.society.user.email,
          subject: `Proposal Update: ${proposal.eventName}`,
          html: emailTemplates.proposalStatusUpdate({
            societyName: proposal.society.name,
            sponsorCompany: sponsor.companyName,
            eventName: proposal.eventName,
            status: req.body.status,
          }),
        });
      } catch (e) {
        console.error("Email notification failed:", e);
      }

      await prisma.notification.create({
        data: {
          userId: proposal.society.userId,
          title: `Proposal ${req.body.status}`,
          body: `Your proposal "${proposal.eventName}" has been ${req.body.status.toLowerCase()} by ${sponsor.companyName}`,
          link: `/society/proposals`,
        },
      });

      // Recalculate society reputation on acceptance
      if (req.body.status === "ACCEPTED") {
        await recalculateReputation(proposal.societyId);
      }

      res.json({ success: true, data: updated });
    } catch (err) {
      next(err);
    }
  }
);

export { societyRouter as societyProposalRouter, sponsorRouter as sponsorProposalRouter };
