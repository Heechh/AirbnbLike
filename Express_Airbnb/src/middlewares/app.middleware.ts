import { Express, Request, Response, NextFunction } from "express";
import morgan from "morgan";
import helmet from "helmet";
import cors from "cors";
import rateLimit from "express-rate-limit";


//Configure les middlewares globaux pour l'application

export const appMiddleware = (app: Express) => {
  // Logger des requêtes HTTP
  app.use(morgan("dev"));

  // Sécurisation des headers HTTP
  app.use(helmet());

  // Gestion du CORS pour le front local
  app.use(
    cors({
      origin: ["http://localhost:5173"],
      methods: ["GET", "POST"],
      credentials: true,
    })
  );

  // Limiteur de requêtes pour prévenir les abus
  const limiter = rateLimit({
    windowMs: 60 * 1000, // 1 minute
    max: 100, // max 100 requêtes par IP
    message: "Trop de requêtes, veuillez réessayer plus tard.",
  });
  app.use(limiter);

  // Middleware personnalisé pour loguer l'URL de chaque requête
  app.use((req: Request, res: Response, next: NextFunction) => {
    console.log("Requête reçue sur :", req.url);
    next();
  });
};
