import express from "express";
import cors from "cors";
import helmet from "helmet";
import quotationRouter from "./routes/quotation.routes";
import { errorHandler, notFoundHandler } from "./middleware/error.middleware";
import contactRouter from "./routes/contact.routes";

const app = express();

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

app.use("/api/quotations", quotationRouter);
app.use("/api/contact", contactRouter);
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
