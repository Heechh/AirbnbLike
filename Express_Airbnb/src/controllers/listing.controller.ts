import { Request, Response } from "express";
import Listing from "../models/Listing";
import { Favoris } from "../models/Favoris";

export const searchListings = async (req: Request, res: Response) => {
  try {
    const userId = req.session.userId;
    const { country, minPrice, maxPrice, minBedrooms, showFavorites } = req.query;

    // Récupération des favoris si demandé
    let favoriteIds: string[] = [];
    if (userId) {
      const favs = await Favoris.find({ userId }).select("listingId").lean();
      favoriteIds = favs.map(f => f.listingId);
    }

    // Construction du filtre
    const filter: any = {};

    if (country) filter["address.country"] = country;
    if (minPrice) filter.price = { ...filter.price, $gte: Number(minPrice) };
    if (maxPrice) filter.price = { ...filter.price, $lte: Number(maxPrice) };
    if (minBedrooms) filter.bedrooms = { $gte: Number(minBedrooms) };

    // Si on affiche uniquement les favoris
    if (showFavorites === "true") {
      if (!userId) {
        // Pas connecté → aucun résultat
        return res.render("searchForm", { results: [], query: req.query, countries: [] });
      }
      filter["_id"] = { $in: favoriteIds };
    }

    // Récupération des 30 premiers appartements
    let results = await Listing.find(filter).limit(30).lean();

    // Ajouter le flag isFavorite
    results = results.map(r => ({
      ...r,
      isFavorite: favoriteIds.includes(r._id.toString())
    }));

    // Liste des pays pour la dropdown
    const countries = await Listing.distinct("address.country");

    res.render("searchForm", {
      results,
      query: req.query,
      countries
    });

  } catch (err) {
    console.error("Erreur searchListings :", err);
    res.status(500).send("Erreur serveur");
  }
};
