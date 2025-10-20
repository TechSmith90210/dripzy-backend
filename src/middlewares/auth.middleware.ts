import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export const verifyToken = (req: Request, res: Response, next: NextFunction) => {
  const authToken = req.headers["access-token"] as string | undefined;

  if (!authToken) {
    return res.status(401).json({ message: "No token provided" });
  }

  try {
    jwt.verify(authToken, process.env.JWT_SECRET_KEY!);
    next(); // ✅ token valid, continue
  } catch {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};
