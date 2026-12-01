import { Router } from "express";
import { createQuotation } from "../controllers/quotation.controller";

const quotationRouter = Router();

quotationRouter.post("/", createQuotation);

export default quotationRouter;
