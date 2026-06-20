import express from "express";
import session from "express-session";
import connectDB from "./config/db";
import authRoutes from "./routes/auth.routes";
import listingRoutes from "./routes/listing.routes";
import { errorHandler } from "./middlewares/error.middleware";
import 'dotenv-flow/config';
import path from "path";

const app = express();
const PORT = 3000;

// Connexion à MongoDB
connectDB();

// Config EJS
app.set("view engine", "ejs");

// Middleware pour servir les fichiers statiques
app.use(express.static(path.join(__dirname, "../public")));

// Middleware pour parser le body
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Session utilisateur
app.use(
  session({
    secret: "secret123",     // Clé secrète pour les sessions
    resave: false,           // Ne pas réécrire la session si non modifiée
    saveUninitialized: false // Ne pas sauvegarder les sessions vides
  })
);

// Routes
app.use(authRoutes);        // Routes login & register
app.use(listingRoutes);     // Routes pour /search

// Route racine : redirige vers /search si connecté, sinon vers /login
app.get("/", (req, res) => {
  if (req.session && req.session.userId) {
    return res.redirect("/search");
  }
  return res.redirect("/login");
});

// Middleware global de gestion des erreurs
app.use(errorHandler);

// Lancement du serveur
app.listen(PORT, () =>
  console.log(`Serveur lancé sur http://localhost:${PORT}`)
);
