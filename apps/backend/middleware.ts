import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

declare global {
   namespace Express {
      interface Request {
         user_id?: string
      }
   }
}

export function middleware(req: Request, res: Response, next: NextFunction) {
   const authHeader = req.headers["authorization"];
   if (!authHeader) {
      console.log("No auth header")
      res.status(401).json({ message: "Unauthorized" });
      return
   }
   const token = authHeader?.split(" ")[1];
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
      console.log("Error verifying token: ", e);
      return
   }
}


