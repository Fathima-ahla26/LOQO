import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export interface AdminRequest extends Request {
  adminEmail?: string;
}

interface AdminTokenPayload extends jwt.JwtPayload {
  email: string;
  role: "admin";
}

export function requireAdmin(
  req: AdminRequest,
  res: Response,
  next: NextFunction
): void {
  const authorization = req.headers.authorization;

  if (!authorization?.startsWith("Bearer ")) {
    res.status(401).json({ success: false, message: "Admin authentication required." });
    return;
  }

  const token = authorization.slice("Bearer ".length);
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    res.status(500).json({ success: false, message: "Admin authentication is not configured." });
    return;
  }

  try {
    const payload = jwt.verify(token, secret) as AdminTokenPayload;

    if (payload.role !== "admin" || typeof payload.email !== "string") {
      res.status(401).json({ success: false, message: "Invalid admin token." });
      return;
    }

    req.adminEmail = payload.email;
    next();
  } catch {
    res.status(401).json({ success: false, message: "Your session has expired. Please log in again." });
  }
}
