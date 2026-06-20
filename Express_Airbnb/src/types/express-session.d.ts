import "express-session";

// Extension de l'interface SessionData pour stocker l'userId
declare module "express-session" {
  interface SessionData {
    userId?: string; // ID de l'utilisateur stocké dans la session (string ou number selon ton choix)
  }
}
