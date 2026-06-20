import { Request, Response, NextFunction } from "express";

//Middleware global de gestion des erreurs
//Renvoie le message d'erreur et, en dev, la stack trace

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const isDev = process.env.NODE_ENV !== "production";

  res.status(500).json({
    success: false,
    message: err.message || "Erreur interne du serveur",
    stack: isDev ? err.stack : undefined, // Affiche la stack uniquement en dev
  });
};
