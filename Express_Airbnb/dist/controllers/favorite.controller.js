"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getFavorites = exports.toggleFavorite = exports.removeFavorite = exports.addFavorite = void 0;
const Favoris_1 = require("../models/Favoris");
const addFavorite = async (req, res) => {
    try {
        const { listingId } = req.body;
        const userId = req.session.userId;
        if (!userId)
            return res.status(401).json({ error: "Utilisateur non connecté" });
        const existing = await Favoris_1.Favoris.findOne({ userId, listingId });
        if (existing)
            return res.status(400).json({ error: "Déjà en favoris" });
        const favoris = new Favoris_1.Favoris({ userId, listingId });
        await favoris.save();
        res.json({ success: true });
    }
    catch (err) {
        console.error("Erreur addFavorite :", err);
        res.status(500).json({ error: "Erreur serveur" });
    }
};
exports.addFavorite = addFavorite;
const removeFavorite = async (req, res) => {
    try {
        const { listingId } = req.body;
        const userId = req.session.userId;
        if (!userId)
            return res.status(401).json({ error: "Utilisateur non connecté" });
        await Favoris_1.Favoris.findOneAndDelete({ userId, listingId });
        res.json({ success: true });
    }
    catch (err) {
        console.error("Erreur removeFavorite :", err);
        res.status(500).json({ error: "Erreur serveur" });
    }
};
exports.removeFavorite = removeFavorite;
const toggleFavorite = async (req, res) => {
    try {
        const { listingId } = req.body;
        const userId = req.session.userId;
        if (!userId)
            return res.status(401).json({ error: "Utilisateur non connecté" });
        const existing = await Favoris_1.Favoris.findOne({ userId, listingId });
        if (existing) {
            await Favoris_1.Favoris.findOneAndDelete({ userId, listingId });
            res.json({ success: true, action: "removed" });
        }
        else {
            const favoris = new Favoris_1.Favoris({ userId, listingId });
            await favoris.save();
            res.json({ success: true, action: "added" });
        }
    }
    catch (err) {
        console.error("Erreur toggleFavorite :", err);
        res.status(500).json({ error: "Erreur serveur" });
    }
};
exports.toggleFavorite = toggleFavorite;
const getFavorites = async (req, res) => {
    try {
        const userId = req.session.userId;
        if (!userId)
            return res.status(401).json({ error: "Utilisateur non connecté" });
        const favorites = await Favoris_1.Favoris.find({ userId }).select("listingId");
        const listingIds = favorites.map(f => f.listingId);
        res.json({ favorites: listingIds });
    }
    catch (err) {
        console.error("Erreur getFavorites :", err);
        res.status(500).json({ error: "Erreur serveur" });
    }
};
exports.getFavorites = getFavorites;
