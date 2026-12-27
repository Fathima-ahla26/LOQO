import express from "express";
import cors from "cors";
import helmet from "helmet";
import quotationRouter from "./routes/quotation.routes";
import { errorHandler, notFoundHandler } from "./middleware/error.middleware";
import contactRouter from "./routes/contact.routes";
import { rateLimit } from "express-rate-limit";
import adminRouter from "./routes/admin.routes";

const app = express();

const formLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many requests. Please try again later."
  }
});
app.use(helmet());
app.use(cors({
  origin: process.env.CLIENT_URL ?? "http://localhost:5173"
}));
app.use(express.json({ limit: "20kb" }));

app.get("/api/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "LOQO API is running."
  });
});
app.use("/api/quotations", formLimiter, quotationRouter);
app.use("/api/contact", formLimiter, contactRouter);
app.use("/api/admin", adminRouter);
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
