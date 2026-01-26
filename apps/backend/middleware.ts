import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

declare global {
   namespace Express {
      interface Request {
         user_id?: string
      }
   }
}

export function middleware() {
   return async (req: Request, res: Response, next: NextFunction) => {
      const token = req.headers.authorization?.split(" ")[1];
      if (!token) {
         res.status(401).json({ error: "Unauthorized" });
         return
      }
      try {
         const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as jwt.JwtPayload;
         req.user_id = decoded.id;
         next();
      } catch (e) {
         res.status(401).json({ error: "Unauthorized" });
         return
      }
   }
}

