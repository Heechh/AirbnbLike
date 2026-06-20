"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.searchListings = void 0;
const Listing_1 = __importDefault(require("../models/Listing"));
const Favoris_1 = require("../models/Favoris");
const searchListings = async (req, res) => {
    try {
        const userId = req.session.userId;
        const { country, minPrice, maxPrice, minBedrooms, showFavorites } = req.query;
        // Récupération des favoris si demandé
        let favoriteIds = [];
        if (userId) {
            const favs = await Favoris_1.Favoris.find({ userId }).select("listingId").lean();
            favoriteIds = favs.map(f => f.listingId);
        }
        // Construction du filtre
        const filter = {};
        if (country)
            filter["address.country"] = country;
        if (minPrice)
            filter.price = { ...filter.price, $gte: Number(minPrice) };
        if (maxPrice)
            filter.price = { ...filter.price, $lte: Number(maxPrice) };
        if (minBedrooms)
            filter.bedrooms = { $gte: Number(minBedrooms) };
        // Si on affiche uniquement les favoris
        if (showFavorites === "true") {
            if (!userId) {
                // Pas connecté → aucun résultat
                return res.render("searchForm", { results: [], query: req.query, countries: [] });
            }
            filter["_id"] = { $in: favoriteIds };
        }
        // Récupération des 30 premiers appartements
        let results = await Listing_1.default.find(filter).limit(30).lean();
        // Ajouter le flag isFavorite
        results = results.map(r => ({
            ...r,
            isFavorite: favoriteIds.includes(r._id.toString())
        }));
        // Liste des pays pour la dropdown
        const countries = await Listing_1.default.distinct("address.country");
        res.render("searchForm", {
            results,
            query: req.query,
            countries
        });
    }
    catch (err) {
        console.error("Erreur searchListings :", err);
        res.status(500).send("Erreur serveur");
    }
};
exports.searchListings = searchListings;
