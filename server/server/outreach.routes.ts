import { Router, Request, Response, NextFunction } from "express";
import { body, query } from "express-validator";
import prisma from "../../config/prisma";
import { authenticate, requireSociety } from "../../middleware/auth";
import { validate } from "../../middleware/validate";
import { AppError } from "../../middleware/errorHandler";
import { sendEmail, emailTemplates } from "../../utils/email";
import { recalculateReputation } from "../../utils/reputation";
import {
  OUTREACH_STAGES,
  EMAIL_AUTOMATION_TYPES,
} from "../../config/constants";

const router = Router();
router.use(authenticate, requireSociety);

// ── Helper: get society or throw ──────────────
const getSociety = async (userId: string) => {
  const society = await prisma.society.findUnique({
    where: { userId },
    select: { id: true, name: true },
  });
  if (!society) throw new AppError("Society not found", 404);
  return society;
};

// ══════════════════════════════════════════════
//  PIPELINE — OutreachContacts
// ══════════════════════════════════════════════

// ── GET /society/outreach/pipeline ────────────
router.get(
  "/pipeline",
  [
    query("stage").optional().isIn(OUTREACH_STAGES),
    query("search").optional().trim(),
    query("page").optional().isInt({ min: 1 }),
    query("limit").optional().isInt({ min: 1, max: 100 }),
  ],
  validate,
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const society = await getSociety(req.user!.userId);
      const stage = req.query.stage as string | undefined;
      const search = req.query.search as string | undefined;
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 20;

      const where: Record<string, unknown> = { societyId: society.id };
      if (stage) where.stage = stage;
      if (search)
        where.sponsorName = { contains: search, mode: "insensitive" };

      const [contacts, total] = await Promise.all([
        prisma.outreachContact.findMany({
          where,
          orderBy: { updatedAt: "desc" },
          skip: (page - 1) * limit,
          take: limit,
        }),
        prisma.outreachContact.count({ where }),
      ]);

      // Summary stats
      const now = new Date();
      const [totalContacts, inPipeline, closedWon, pendingFollowUps] =
        await Promise.all([
          prisma.outreachContact.count({ where: { societyId: society.id } }),
          prisma.outreachContact.count({
            where: {
              societyId: society.id,
              stage: { notIn: ["CLOSED_WON", "CLOSED_LOST"] },
            },
          }),
          prisma.outreachContact.count({
            where: { societyId: society.id, stage: "CLOSED_WON" },
          }),
          prisma.outreachContact.count({
            where: {
              societyId: society.id,
              nextFollowUpAt: { lte: now },
              stage: { notIn: ["CLOSED_WON", "CLOSED_LOST"] },
            },
          }),
        ]);

      // Response rate
      const all = await prisma.outreachContact.findMany({
        where: { societyId: society.id },
        select: { emailsSent: true, responsesCount: true },
      });
      const responseRate =
        all.length > 0
          ? Math.round(
              (all.filter((c) => c.responsesCount > 0).length / all.length) *
                100
            )
          : 0;

      res.json({
        success: true,
        data: {
          contacts,
          pagination: { total, page, limit, pages: Math.ceil(total / limit) },
          summary: {
            totalContacts,
            inPipeline,
            responseRate,
            closedWon,
            pendingFollowUps,
          },
        },
      });
    } catch (err) {
      next(err);
    }
  }
);

// ── POST /society/outreach/pipeline ───────────
router.post(
  "/pipeline",
  [
    body("sponsorName").trim().notEmpty().withMessage("Sponsor name required"),
    body("sponsorEmail").isEmail().normalizeEmail().withMessage("Valid sponsor email required"),
    body("sponsorId").optional().trim(),
    body("nextFollowUpAt").optional().isISO8601().toDate(),
  ],
  validate,
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const society = await getSociety(req.user!.userId);
      const { sponsorName, sponsorEmail, sponsorId, nextFollowUpAt } = req.body;

      // Prevent duplicate contact for same sponsor email
      const existing = await prisma.outreachContact.findFirst({
        where: { societyId: society.id, sponsorEmail },
      });
      if (existing)
        throw new AppError(
          "An outreach contact with this email already exists",
          409
        );

      const contact = await prisma.outreachContact.create({
        data: { societyId: society.id, sponsorName, sponsorEmail, sponsorId, nextFollowUpAt },
      });
      res.status(201).json({ success: true, data: contact });
    } catch (err) {
      next(err);
    }
  }
);

// ── PATCH /society/outreach/pipeline/:id ──────
router.patch(
  "/pipeline/:id",
  [
    body("stage").optional().isIn(OUTREACH_STAGES),
    body("nextFollowUpAt").optional().isISO8601().toDate(),
    body("sponsorName").optional().trim().notEmpty(),
  ],
  validate,
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const society = await getSociety(req.user!.userId);
      const contact = await prisma.outreachContact.findFirst({
        where: { id: req.params.id, societyId: society.id },
      });
      if (!contact) throw new AppError("Contact not found", 404);

      const updateData: Record<string, unknown> = {};
      if (req.body.stage !== undefined) updateData.stage = req.body.stage;
      if (req.body.nextFollowUpAt !== undefined)
        updateData.nextFollowUpAt = req.body.nextFollowUpAt;
      if (req.body.sponsorName !== undefined)
        updateData.sponsorName = req.body.sponsorName;

      // If closing as won, trigger reputation recalc
      if (req.body.stage === "CLOSED_WON") {
        await recalculateReputation(society.id);
      }

      const updated = await prisma.outreachContact.update({
        where: { id: req.params.id },
        data: updateData,
      });
      res.json({ success: true, data: updated });
    } catch (err) {
      next(err);
    }
  }
);

// ── DELETE /society/outreach/pipeline/:id ─────
router.delete(
  "/pipeline/:id",
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const society = await getSociety(req.user!.userId);
      const contact = await prisma.outreachContact.findFirst({
        where: { id: req.params.id, societyId: society.id },
      });
      if (!contact) throw new AppError("Contact not found", 404);

      await prisma.outreachContact.delete({ where: { id: req.params.id } });
      res.json({ success: true, message: "Contact removed from pipeline" });
    } catch (err) {
      next(err);
    }
  }
);

// ══════════════════════════════════════════════
//  EMAILS — Send and log emails
// ══════════════════════════════════════════════

// ── GET /society/outreach/:contactId/emails ───
router.get(
  "/:contactId/emails",
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const society = await getSociety(req.user!.userId);
      const contact = await prisma.outreachContact.findFirst({
        where: { id: req.params.contactId, societyId: society.id },
      });
      if (!contact) throw new AppError("Contact not found", 404);

      const emails = await prisma.outreachEmail.findMany({
        where: { outreachContactId: contact.id },
        orderBy: { sentAt: "asc" },
      });
      res.json({ success: true, data: emails });
    } catch (err) {
      next(err);
    }
  }
);

// ── POST /society/outreach/:contactId/emails ──
// Send an outreach email via Resend and log it
router.post(
  "/:contactId/emails",
  [
    body("subject").trim().notEmpty().withMessage("Subject required"),
    body("body").trim().notEmpty().withMessage("Email body required"),
  ],
  validate,
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const society = await getSociety(req.user!.userId);
      const contact = await prisma.outreachContact.findFirst({
        where: { id: req.params.contactId, societyId: society.id },
      });
      if (!contact) throw new AppError("Contact not found", 404);

      const { subject, body: emailBody } = req.body;

      // Send via Resend
      await sendEmail({
        to: contact.sponsorEmail,
        subject,
        html: emailTemplates.outreach({
          sponsorName: contact.sponsorName,
          societyName: society.name,
          subject,
          body: emailBody,
        }),
      });

      // Log the email and increment counter
      const [emailLog] = await prisma.$transaction([
        prisma.outreachEmail.create({
          data: {
            outreachContactId: contact.id,
            subject,
            body: emailBody,
            isReply: false,
          },
        }),
        prisma.outreachContact.update({
          where: { id: contact.id },
          data: { emailsSent: { increment: 1 } },
        }),
      ]);

      // Auto-advance stage from INITIAL_CONTACT to FOLLOW_UP after first email
      if (contact.stage === "INITIAL_CONTACT" && contact.emailsSent === 0) {
        await prisma.outreachContact.update({
          where: { id: contact.id },
          data: { stage: "FOLLOW_UP" },
        });
      }

      // Recalculate response rate after email activity
      await recalculateReputation(society.id);

      res.status(201).json({ success: true, data: emailLog });
    } catch (err) {
      next(err);
    }
  }
);

// ── POST /society/outreach/:contactId/responses ──
// Log an incoming response from the sponsor
router.post(
  "/:contactId/responses",
  [
    body("subject").trim().notEmpty(),
    body("body").trim().notEmpty(),
  ],
  validate,
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const society = await getSociety(req.user!.userId);
      const contact = await prisma.outreachContact.findFirst({
        where: { id: req.params.contactId, societyId: society.id },
      });
      if (!contact) throw new AppError("Contact not found", 404);

      const [response] = await prisma.$transaction([
        prisma.outreachEmail.create({
          data: {
            outreachContactId: contact.id,
            subject: req.body.subject,
            body: req.body.body,
            isReply: true,
          },
        }),
        prisma.outreachContact.update({
          where: { id: contact.id },
          data: { responsesCount: { increment: 1 } },
        }),
      ]);

      await recalculateReputation(society.id);

      res.status(201).json({ success: true, data: response });
    } catch (err) {
      next(err);
    }
  }
);

// ══════════════════════════════════════════════
//  SCHEDULED EMAILS
// ══════════════════════════════════════════════

// ── GET /society/outreach/scheduled ───────────
router.get(
  "/scheduled",
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const society = await getSociety(req.user!.userId);
      const contacts = await prisma.outreachContact.findMany({
        where: { societyId: society.id },
        select: { id: true },
      });
      const contactIds = contacts.map((c) => c.id);

      const scheduled = await prisma.scheduledEmail.findMany({
        where: { outreachContactId: { in: contactIds } },
        include: { outreachContact: { select: { sponsorName: true, sponsorEmail: true } } },
        orderBy: { scheduledFor: "asc" },
      });
      res.json({ success: true, data: scheduled });
    } catch (err) {
      next(err);
    }
  }
);

// ── POST /society/outreach/:contactId/scheduled ──
router.post(
  "/:contactId/scheduled",
  [
    body("subject").trim().notEmpty(),
    body("body").trim().notEmpty(),
    body("scheduledFor")
      .isISO8601()
      .toDate()
      .custom((date) => new Date(date) > new Date())
      .withMessage("Scheduled time must be in the future"),
  ],
  validate,
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const society = await getSociety(req.user!.userId);
      const contact = await prisma.outreachContact.findFirst({
        where: { id: req.params.contactId, societyId: society.id },
      });
      if (!contact) throw new AppError("Contact not found", 404);

      const scheduled = await prisma.scheduledEmail.create({
        data: {
          outreachContactId: contact.id,
          subject: req.body.subject,
          body: req.body.body,
          scheduledFor: req.body.scheduledFor,
        },
      });
      res.status(201).json({ success: true, data: scheduled });
    } catch (err) {
      next(err);
    }
  }
);

// ── DELETE /society/outreach/scheduled/:id ────
router.delete(
  "/scheduled/:id",
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const society = await getSociety(req.user!.userId);
      const contacts = await prisma.outreachContact.findMany({
        where: { societyId: society.id },
        select: { id: true },
      });
      const contactIds = contacts.map((c) => c.id);

      const scheduled = await prisma.scheduledEmail.findFirst({
        where: { id: req.params.id, outreachContactId: { in: contactIds } },
      });
      if (!scheduled) throw new AppError("Scheduled email not found", 404);
      if (scheduled.isSent)
        throw new AppError("Cannot delete an already-sent email", 400);

      await prisma.scheduledEmail.delete({ where: { id: req.params.id } });
      res.json({ success: true, message: "Scheduled email cancelled" });
    } catch (err) {
      next(err);
    }
  }
);

// ══════════════════════════════════════════════
//  EMAIL AUTOMATIONS
// ══════════════════════════════════════════════

// ── GET /society/outreach/:contactId/automations
router.get(
  "/:contactId/automations",
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const society = await getSociety(req.user!.userId);
      const contact = await prisma.outreachContact.findFirst({
        where: { id: req.params.contactId, societyId: society.id },
      });
      if (!contact) throw new AppError("Contact not found", 404);

      const automations = await prisma.emailAutomation.findMany({
        where: { outreachContactId: contact.id },
        orderBy: { triggerAfterDays: "asc" },
      });
      res.json({ success: true, data: automations });
    } catch (err) {
      next(err);
    }
  }
);

// ── POST /society/outreach/:contactId/automations
router.post(
  "/:contactId/automations",
  [
    body("type").isIn(EMAIL_AUTOMATION_TYPES).withMessage("Invalid automation type"),
    body("triggerAfterDays")
      .isInt({ min: 1 })
      .withMessage("Trigger days must be at least 1"),
    body("subject").trim().notEmpty(),
    body("body").trim().notEmpty(),
  ],
  validate,
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const society = await getSociety(req.user!.userId);
      const contact = await prisma.outreachContact.findFirst({
        where: { id: req.params.contactId, societyId: society.id },
      });
      if (!contact) throw new AppError("Contact not found", 404);

      const automation = await prisma.emailAutomation.create({
        data: {
          outreachContactId: contact.id,
          type: req.body.type,
          triggerAfterDays: req.body.triggerAfterDays,
          subject: req.body.subject,
          body: req.body.body,
        },
      });
      res.status(201).json({ success: true, data: automation });
    } catch (err) {
      next(err);
    }
  }
);

// ── PATCH /society/outreach/automations/:id ───
router.patch(
  "/automations/:id",
  [body("isActive").isBoolean()],
  validate,
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const society = await getSociety(req.user!.userId);
      const contacts = await prisma.outreachContact.findMany({
        where: { societyId: society.id },
        select: { id: true },
      });
      const contactIds = contacts.map((c) => c.id);

      const automation = await prisma.emailAutomation.findFirst({
        where: { id: req.params.id, outreachContactId: { in: contactIds } },
      });
      if (!automation) throw new AppError("Automation not found", 404);

      const updated = await prisma.emailAutomation.update({
        where: { id: req.params.id },
        data: { isActive: req.body.isActive },
      });
      res.json({ success: true, data: updated });
    } catch (err) {
      next(err);
    }
  }
);

export default router;
