import { Router } from "express";
import { rateLimit } from "express-rate-limit";
import {
  adminLogin,
  getAdminOverview,
  getAdminQuotations,
  getAdminContacts,
  updateQuotationStatus,
  updateContactStatus
} from "../controllers/admin.controller";
import { requireAdmin } from "../middleware/adminAuth.middleware";


const router = Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: { success: false, message: "Too many login attempts. Please try again later." }
});

router.post("/login", loginLimiter, adminLogin);
router.use(requireAdmin);
router.get("/overview", getAdminOverview);
router.get("/quotations", getAdminQuotations);
router.get("/contacts", getAdminContacts);
router.patch("/quotations/:id/status", updateQuotationStatus);
router.patch("/contacts/:id/status", updateContactStatus);

export default router;
