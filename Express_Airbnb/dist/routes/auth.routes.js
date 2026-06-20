"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const User_1 = require("../models/User");
const router = (0, express_1.Router)();
// GET login page
router.get("/login", (req, res) => {
    res.render("login", { error: null });
});
// POST login
router.post("/login", async (req, res) => {
    const { username, password } = req.body;
    const user = await User_1.User.findOne({ username });
    if (!user || user.password !== password) {
        return res.render("login", { error: "Nom d'utilisateur ou mot de passe incorrect" });
    }
    req.session.userId = user._id;
    res.redirect("/search");
});
// GET register page
router.get("/register", (req, res) => {
    res.render("register", { error: null });
});
// POST register
router.post("/register", async (req, res) => {
    const { username, password } = req.body;
    try {
        const exists = await User_1.User.findOne({ username });
        if (exists)
            return res.render("register", { error: "Nom déjà utilisé" });
        const user = new User_1.User({ username, password });
        await user.save();
        res.redirect("/login"); // après inscription, renvoie à login
    }
    catch (err) {
        res.render("register", { error: "Erreur lors de l'inscription" });
    }
});
// GET logout
router.get("/logout", (req, res) => {
    req.session.destroy(err => {
        if (err) {
            console.error("Erreur logout :", err);
            return res.status(500).send("Erreur serveur");
        }
        res.redirect("/login");
    });
});
exports.default = router;
