
import { getAuth, clerkClient } from "@clerk/express";
import type { Request, Response, NextFunction } from "express";

export async function requireAdmin(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const { isAuthenticated, userId } = getAuth(req);

  if (!isAuthenticated || !userId) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  try {
    const user = await clerkClient.users.getUser(userId);

    if (user.publicMetadata.role !== "admin") {
      return res.status(403).json({ message: "Admin access required" });
    }

    next();
  } catch (error) {
    next(error);
  }
}
