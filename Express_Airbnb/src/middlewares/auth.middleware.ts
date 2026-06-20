import { Request, Response, NextFunction } from "express";

// Middleware pour protéger les routes
export const requireLogin = (req: Request, res: Response, next: NextFunction) => {
  if (!req.session.userId) {
    return res.redirect("/login");
  }
  next();
};
