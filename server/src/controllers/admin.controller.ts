import type { Request, Response, NextFunction } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { z } from "zod";
import { Quotation } from "../models/quotation.model";
import { ContactMessage } from "../models/contact.model";

const loginSchema = z.object({
  email: z.string().trim().email().max(254),
  password: z.string().min(1).max(200)
});

export async function adminLogin(req: Request, res: Response): Promise<void> {
  const parsed = loginSchema.safeParse(req.body);

  if (!parsed.success) {
    res.status(400).json({ success: false, message: "Enter a valid email and password." });
    return;
  }

  const configuredEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const passwordHash = process.env.ADMIN_PASSWORD_HASH;
  const jwtSecret = process.env.JWT_SECRET;

  if (!configuredEmail || !passwordHash || !jwtSecret) {
    res.status(500).json({ success: false, message: "Admin login is not configured on the server." });
    return;
  }

  const emailMatches = parsed.data.email.toLowerCase() === configuredEmail;
  const passwordMatches = await bcrypt.compare(parsed.data.password, passwordHash);

  if (!emailMatches || !passwordMatches) {
    res.status(401).json({ success: false, message: "Incorrect email or password." });
    return;
  }

  const expiresIn = process.env.ADMIN_TOKEN_EXPIRES_IN || "8h";
  const token = jwt.sign(
    { email: configuredEmail, role: "admin" },
    jwtSecret,
    { expiresIn: expiresIn as jwt.SignOptions["expiresIn"] }
  );

  res.status(200).json({
    success: true,
    message: "Login successful.",
    token,
    admin: { email: configuredEmail }
  });
}

export async function getAdminOverview(
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const [quotationTotal, contactTotal, newQuotations, newContacts, inProgress] =
      await Promise.all([
        Quotation.countDocuments(),
        ContactMessage.countDocuments(),
        Quotation.countDocuments({ status: "new" }),
        ContactMessage.countDocuments({ status: "new" }),
        Quotation.countDocuments({ status: "in-progress" })
      ]);

    res.status(200).json({
      success: true,
      data: {
        quotationTotal,
        contactTotal,
        newEnquiries: newQuotations + newContacts,
        inProgress
      }
    });
  } catch (error) {
    next(error);
  }
}

const listQuerySchema = z.object({
  search: z.string().trim().max(150).optional().default(""),
  status: z.string().trim().max(30).optional().default("")
});

export async function getAdminQuotations(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const query = listQuerySchema.parse(req.query);
    const filter: Record<string, unknown> = {};

    if (query.status) filter.status = query.status;
    if (query.search) {
      const safeSearch = query.search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      filter.$or = [
        { name: { $regex: safeSearch, $options: "i" } },
        { email: { $regex: safeSearch, $options: "i" } },
        { projectType: { $regex: safeSearch, $options: "i" } }
      ];
    }

    const items = await Quotation.find(filter).sort({ createdAt: -1 }).limit(200).lean();
    res.status(200).json({ success: true, data: items });
  } catch (error) {
    next(error);
  }
}

export async function getAdminContacts(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const query = listQuerySchema.parse(req.query);
    const filter: Record<string, unknown> = {};

    if (query.status) filter.status = query.status;
    if (query.search) {
      const safeSearch = query.search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      filter.$or = [
        { name: { $regex: safeSearch, $options: "i" } },
        { email: { $regex: safeSearch, $options: "i" } },
        { subject: { $regex: safeSearch, $options: "i" } }
      ];
    }

    const items = await ContactMessage.find(filter).sort({ createdAt: -1 }).limit(200).lean();
    res.status(200).json({ success: true, data: items });
  } catch (error) {
    next(error);
  }
}

const quotationStatuses = ["new", "contacted", "in-progress", "completed", "cancelled"] as const;
const contactStatuses = ["new", "read", "replied", "closed"] as const;

export async function updateQuotationStatus(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const parsed = z.object({ status: z.enum(quotationStatuses) }).safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ success: false, message: "Invalid quotation status." });
      return;
    }

    const updated = await Quotation.findByIdAndUpdate(
      req.params.id,
      { status: parsed.data.status },
      { new: true, runValidators: true }
    );

    if (!updated) {
      res.status(404).json({ success: false, message: "Quotation not found." });
      return;
    }

    res.status(200).json({ success: true, data: updated });
  } catch (error) {
    next(error);
  }
}

export async function updateContactStatus(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const parsed = z.object({ status: z.enum(contactStatuses) }).safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ success: false, message: "Invalid contact status." });
      return;
    }

    const updated = await ContactMessage.findByIdAndUpdate(
      req.params.id,
      { status: parsed.data.status },
      { new: true, runValidators: true }
    );

    if (!updated) {
      res.status(404).json({ success: false, message: "Contact message not found." });
      return;
    }

    res.status(200).json({ success: true, data: updated });
  } catch (error) {
    next(error);
  }
}
