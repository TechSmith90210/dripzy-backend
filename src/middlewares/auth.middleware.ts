import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export interface CustomRequest extends Request {
  userId?: string;
}

export const verifyToken = (req: Request, res: Response, next: NextFunction) => {
  const customReq = req as CustomRequest;
  const authToken = customReq.headers["access-token"] as string | undefined;

  if (!authToken) {
    return res.status(401).json({ message: "No token provided" });
  }

  try {
    const decoded: any = jwt.verify(authToken, process.env.JWT_SECRET_KEY!);

    if (typeof decoded === 'object' && decoded != null && 'id' in decoded) {
      customReq.userId = decoded.id;
    } else {
      //handle case where payload is not as expected
      return res.status(401).json({ message: `Token payload not as expected ${decoded}` });
    }

    next(); // ✅ token valid, continue
  } catch (error) {
    console.error("JWT Verification Failed:", error);
    return res.status(401).json({ message: "Invalid or expired token"});
  }
};
