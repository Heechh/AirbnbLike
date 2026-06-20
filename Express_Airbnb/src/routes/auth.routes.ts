import { Router, Request, Response } from "express";
import { User } from "../models/User";

const router = Router();

// GET login page
router.get("/login", (req: Request, res: Response) => {
  res.render("login", { error: null });
});

// POST login
router.post("/login", async (req: Request, res: Response) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username });
  if (!user || user.password !== password) {
    return res.render("login", { error: "Nom d'utilisateur ou mot de passe incorrect" });
  }
  req.session.userId = user._id;
  res.redirect("/search");
});

// GET register page
router.get("/register", (req: Request, res: Response) => {
  res.render("register", { error: null });
});

// POST register
router.post("/register", async (req: Request, res: Response) => {
  const { username, password } = req.body;
  try {
    const exists = await User.findOne({ username });
    if (exists) return res.render("register", { error: "Nom déjà utilisé" });
    const user = new User({ username, password });
    await user.save();
    res.redirect("/login"); // après inscription, renvoie à login
  } catch (err) {
    res.render("register", { error: "Erreur lors de l'inscription" });
  }
});

// GET logout
router.get("/logout", (req: Request, res: Response) => {
  req.session.destroy(err => {
    if (err) {
      console.error("Erreur logout :", err);
      return res.status(500).send("Erreur serveur");
    }
    res.redirect("/login");
  });
});

export default router;
