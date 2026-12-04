import { getAuth } from "@clerk/express";
import type { Request, Response, NextFunction } from "express";

export function requireClerkAuth(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const { isAuthenticated } = getAuth(req);

  if (!isAuthenticated) {
    res.status(401).json({ error: "Authentication required" });
    return;
  }

  next();
}
