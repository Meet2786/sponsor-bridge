import { Router, Request, Response, NextFunction } from "express";
import { body } from "express-validator";
import bcrypt from "bcryptjs";
import prisma from "../../config/prisma";
import { generateTokens, authenticate } from "../../middleware/auth";
import { validate } from "../../middleware/validate";
import { AppError } from "../../middleware/errorHandler";
import { USER_ROLES } from "../../config/constants";

const router = Router();

// ── POST /auth/register/society ───────────────
router.post(
  "/register/society",
  [
    body("name").trim().notEmpty().withMessage("Society name is required"),
    body("university").trim().notEmpty().withMessage("University is required"),
    body("category").trim().notEmpty().withMessage("Category is required"),
    body("email").isEmail().normalizeEmail().withMessage("Valid email required"),
    body("password")
      .isLength({ min: 8 })
      .withMessage("Password must be at least 8 characters"),
    body("termsAccepted")
      .equals("true")
      .withMessage("You must accept the terms"),
  ],
  validate,
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { name, university, category, email, password } = req.body;

      const existing = await prisma.user.findUnique({ where: { email } });
      if (existing) throw new AppError("Email already registered", 409);

      const passwordHash = await bcrypt.hash(password, 12);

      const user = await prisma.user.create({
        data: {
          email,
          passwordHash,
          role: USER_ROLES.SOCIETY,
          termsAcceptedAt: new Date(),
          society: {
            create: { name, university, category },
          },
        },
        include: { society: true },
      });

      const tokens = generateTokens({
        userId: user.id,
        role: user.role,
        email: user.email,
      });

      res.status(201).json({
        success: true,
        message: "Society registered successfully",
        data: {
          ...tokens,
          user: {
            id: user.id,
            email: user.email,
            role: user.role,
            isOnboarded: user.isOnboarded,
            society: user.society,
          },
        },
      });
    } catch (err) {
      next(err);
    }
  }
);

// ── POST /auth/register/sponsor ───────────────
router.post(
  "/register/sponsor",
  [
    body("companyName").trim().notEmpty().withMessage("Company name is required"),
    body("industry").trim().notEmpty().withMessage("Industry is required"),
    body("companySize").trim().notEmpty().withMessage("Company size is required"),
    body("contactRole").trim().notEmpty().withMessage("Your role is required"),
    body("email").isEmail().normalizeEmail().withMessage("Valid email required"),
    body("password")
      .isLength({ min: 8 })
      .withMessage("Password must be at least 8 characters"),
    body("termsAccepted")
      .equals("true")
      .withMessage("You must accept the terms"),
  ],
  validate,
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { companyName, industry, companySize, contactRole, email, password } =
        req.body;

      const existing = await prisma.user.findUnique({ where: { email } });
      if (existing) throw new AppError("Email already registered", 409);

      const passwordHash = await bcrypt.hash(password, 12);

      const user = await prisma.user.create({
        data: {
          email,
          passwordHash,
          role: USER_ROLES.SPONSOR,
          termsAcceptedAt: new Date(),
          sponsor: {
            create: {
              companyName,
              industry,
              companySize,
              contactRole,
              workEmail: email,
            },
          },
        },
        include: { sponsor: true },
      });

      const tokens = generateTokens({
        userId: user.id,
        role: user.role,
        email: user.email,
      });

      res.status(201).json({
        success: true,
        message: "Sponsor registered successfully",
        data: {
          ...tokens,
          user: {
            id: user.id,
            email: user.email,
            role: user.role,
            isOnboarded: user.isOnboarded,
            sponsor: user.sponsor,
          },
        },
      });
    } catch (err) {
      next(err);
    }
  }
);

// ── POST /auth/login ───────────────────────────
router.post(
  "/login",
  [
    body("email").isEmail().normalizeEmail(),
    body("password").notEmpty(),
    body("role")
      .isIn([USER_ROLES.SOCIETY, USER_ROLES.SPONSOR])
      .withMessage("Role must be SOCIETY or SPONSOR"),
  ],
  validate,
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { email, password, role } = req.body;

      const user = await prisma.user.findUnique({
        where: { email },
        include: { society: true, sponsor: true },
      });

      if (!user) throw new AppError("Invalid credentials", 401);
      if (user.role !== role)
        throw new AppError(
          `This account is registered as a ${user.role}. Please use the ${user.role.toLowerCase()} login.`,
          403
        );

      const valid = await bcrypt.compare(password, user.passwordHash);
      if (!valid) throw new AppError("Invalid credentials", 401);

      const tokens = generateTokens({
        userId: user.id,
        role: user.role,
        email: user.email,
      });

      res.json({
        success: true,
        data: {
          ...tokens,
          user: {
            id: user.id,
            email: user.email,
            role: user.role,
            isOnboarded: user.isOnboarded,
            society: user.society ?? undefined,
            sponsor: user.sponsor ?? undefined,
          },
        },
      });
    } catch (err) {
      next(err);
    }
  }
);

// ── GET /auth/me ───────────────────────────────
router.get(
  "/me",
  authenticate,
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const user = await prisma.user.findUnique({
        where: { id: req.user!.userId },
        include: { society: true, sponsor: true },
      });

      if (!user) throw new AppError("User not found", 404);

      const { passwordHash, ...safeUser } = user;
      res.json({ success: true, data: safeUser });
    } catch (err) {
      next(err);
    }
  }
);

// ── POST /auth/change-password ─────────────────
router.post(
  "/change-password",
  authenticate,
  [
    body("currentPassword").notEmpty(),
    body("newPassword")
      .isLength({ min: 8 })
      .withMessage("New password must be at least 8 characters"),
  ],
  validate,
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { currentPassword, newPassword } = req.body;

      const user = await prisma.user.findUnique({
        where: { id: req.user!.userId },
      });
      if (!user) throw new AppError("User not found", 404);

      const valid = await bcrypt.compare(currentPassword, user.passwordHash);
      if (!valid) throw new AppError("Current password is incorrect", 400);

      const passwordHash = await bcrypt.hash(newPassword, 12);
      await prisma.user.update({
        where: { id: user.id },
        data: { passwordHash },
      });

      res.json({ success: true, message: "Password updated successfully" });
    } catch (err) {
      next(err);
    }
  }
);

export default router;
