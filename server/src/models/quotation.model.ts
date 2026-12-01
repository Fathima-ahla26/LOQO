import { model, Schema } from "mongoose";

export const PROJECT_TYPES = [
  "Web Development",
  "Mobile Apps",
  "Custom Software",
  "POS System",
  "Other"
] as const;

export const BUDGET_RANGES = [
  "Under LKR 50,000",
  "LKR 50,000 - 150,000",
  "LKR 150,000 - 500,000",
  "Above LKR 500,000"
] as const;

const quotationSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 254 },
    phone: { type: String, trim: true, maxlength: 30, default: "" },
    projectType: { type: String, required: true, enum: PROJECT_TYPES },
    budgetRange: { type: String, enum: [...BUDGET_RANGES, ""], default: "" },
    projectDetails: { type: String, required: true, trim: true, maxlength: 5000 },
    status: {
      type: String,
      enum: ["new", "contacted", "in-progress", "completed", "cancelled"],
      default: "new"
    }
  },
  { timestamps: true }
);

export const Quotation = model("Quotation", quotationSchema);
