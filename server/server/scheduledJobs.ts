import prisma from "../config/prisma";
import { sendEmail, emailTemplates } from "./email";

/**
 * Scheduled Email Dispatcher
 *
 * Call this function on a cron interval (e.g. every 5 minutes).
 * It finds all ScheduledEmails that are due and not yet sent,
 * sends them via Resend, and marks them as sent.
 *
 * In production, wire this to a proper job queue (BullMQ, etc.).
 * For now, a setInterval in index.ts is sufficient for dev/small scale.
 */
export const dispatchScheduledEmails = async (): Promise<void> => {
  const now = new Date();

  const due = await prisma.scheduledEmail.findMany({
    where: {
      isSent: false,
      scheduledFor: { lte: now },
    },
    include: {
      outreachContact: {
        include: {
          society: { select: { id: true, name: true } },
        },
      },
    },
    take: 50, // process max 50 per tick to avoid overloading Resend
  });

  if (due.length === 0) return;

  console.log(`[ScheduledEmailJob] Processing ${due.length} scheduled email(s)...`);

  for (const email of due) {
    try {
      const contact = email.outreachContact;

      await sendEmail({
        to: contact.sponsorEmail,
        subject: email.subject,
        html: emailTemplates.outreach({
          sponsorName: contact.sponsorName,
          societyName: contact.society.name,
          subject: email.subject,
          body: email.body,
        }),
      });

      // Mark sent and log in OutreachEmail history
      await prisma.$transaction([
        prisma.scheduledEmail.update({
          where: { id: email.id },
          data: { isSent: true, sentAt: now },
        }),
        prisma.outreachEmail.create({
          data: {
            outreachContactId: contact.id,
            subject: email.subject,
            body: email.body,
            isReply: false,
            sentAt: now,
          },
        }),
        prisma.outreachContact.update({
          where: { id: contact.id },
          data: { emailsSent: { increment: 1 } },
        }),
      ]);

      console.log(
        `[ScheduledEmailJob] Sent email to ${contact.sponsorEmail} (id: ${email.id})`
      );
    } catch (err) {
      console.error(
        `[ScheduledEmailJob] Failed to send email id=${email.id}:`,
        err
      );
      // Don't rethrow — continue processing remaining emails
    }
  }
};

/**
 * Email Automation Dispatcher
 *
 * For each active automation, checks if the trigger window has elapsed
 * since the last sent email on that contact. If so, fires the email.
 */
export const dispatchEmailAutomations = async (): Promise<void> => {
  const now = new Date();

  // Find all active automations with their contact's last sent email
  const automations = await prisma.emailAutomation.findMany({
    where: { isActive: true },
    include: {
      outreachContact: {
        include: {
          society: { select: { id: true, name: true } },
          emails: {
            where: { isReply: false },
            orderBy: { sentAt: "desc" },
            take: 1,
          },
        },
      },
    },
  });

  for (const automation of automations) {
    try {
      const contact = automation.outreachContact;

      // Don't fire automations for closed contacts
      if (["CLOSED_WON", "CLOSED_LOST"].includes(contact.stage)) continue;

      const lastEmail = contact.emails[0];
      if (!lastEmail) continue; // No emails sent yet — skip

      const daysSinceLast =
        (now.getTime() - lastEmail.sentAt.getTime()) / (1000 * 60 * 60 * 24);

      if (daysSinceLast < automation.triggerAfterDays) continue;

      // Fire automation email
      await sendEmail({
        to: contact.sponsorEmail,
        subject: automation.subject,
        html: emailTemplates.outreach({
          sponsorName: contact.sponsorName,
          societyName: contact.society.name,
          subject: automation.subject,
          body: automation.body,
        }),
      });

      // Log it and pause automation (isActive = false) to avoid re-firing
      await prisma.$transaction([
        prisma.outreachEmail.create({
          data: {
            outreachContactId: contact.id,
            subject: automation.subject,
            body: automation.body,
            isReply: false,
            sentAt: now,
          },
        }),
        prisma.outreachContact.update({
          where: { id: contact.id },
          data: { emailsSent: { increment: 1 } },
        }),
        // Deactivate after firing so it doesn't repeat every tick
        prisma.emailAutomation.update({
          where: { id: automation.id },
          data: { isActive: false },
        }),
      ]);

      console.log(
        `[AutomationJob] Fired automation "${automation.type}" to ${contact.sponsorEmail}`
      );
    } catch (err) {
      console.error(
        `[AutomationJob] Failed for automation id=${automation.id}:`,
        err
      );
    }
  }
};
