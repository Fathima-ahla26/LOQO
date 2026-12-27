import type { Request, Response, NextFunction } from "express";
import { z } from "zod";
import { BUDGET_RANGES, PROJECT_TYPES, Quotation } from "../models/quotation.model";
import { sendInquiryNotification } from "../config/mailer";

const quotationInputSchema = z.object({
  name: z.string().trim().min(2, "Name must contain at least 2 characters.").max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(254),
  phone: z.string().trim().max(30).optional().default(""),
  projectType: z.enum(PROJECT_TYPES),
  budgetRange: z.enum(["", ...BUDGET_RANGES]).optional().default(""),
  projectDetails: z.string().trim().min(10, "Please describe your project in at least 10 characters.").max(5000)
});

export async function createQuotation(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const parsed = quotationInputSchema.safeParse(req.body);

    if (!parsed.success) {
      res.status(400).json({
        success: false,
        message: "Please check the information you entered.",
        errors: parsed.error.flatten().fieldErrors
      });
      return;
    }

    const quotation = await Quotation.create(parsed.data);
    try {
  await sendInquiryNotification(
    `New Quotation Request - ${quotation.name}`,
    `Name: ${quotation.name}
Email: ${quotation.email}
Phone: ${quotation.phone || "Not provided"}
Project Type: ${quotation.projectType}
Budget: ${quotation.budgetRange || "Not specified"}

Project Details:
${quotation.projectDetails}

Submitted: ${quotation.createdAt}`
  );
} catch (emailError) {
  console.error("Quotation notification email failed:", emailError);
}

    res.status(201).json({
      success: true,
      message: "Your quotation request has been submitted successfully.",
      data: {
        id: quotation._id,
        name: quotation.name,
        projectType: quotation.projectType,
        status: quotation.status,
        createdAt: quotation.createdAt
      }
    });
  } catch (error) {
    next(error);
  }
}
