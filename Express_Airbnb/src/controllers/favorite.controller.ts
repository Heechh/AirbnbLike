import { Request, Response } from "express";
import { Favoris } from "../models/Favoris";


//Récupère l'ID de l'utilisateur depuis la session.
//Renvoie null et un statut 401 si l'utilisateur n'est pas connecté.

const getUserId = (req: Request, res: Response): string | null => {
  const userId = req.session.userId;
  if (!userId) {
    res.status(401).json({ error: "Utilisateur non connecté" });
    return null;
  }
  return userId;
};


 //Ajouter un favori pour l'utilisateur connecté.
 //Vérifie que le favori n'existe pas déjà avant de le créer.
 
export const addFavorite = async (req: Request, res: Response) => {
  try {
    const userId = getUserId(req, res);
    if (!userId) return;

    const { listingId } = req.body;

    // Vérifie si le favori existe déjà pour cet utilisateur et ce listing
    const existing = await Favoris.findOne({ userId, listingId });
    if (existing) return res.status(400).json({ error: "Déjà en favoris" });

    // Création et sauvegarde du favori
    await new Favoris({ userId, listingId }).save();
    res.json({ success: true });
  } catch (err) {
    console.error("Erreur addFavorite :", err);
    res.status(500).json({ error: "Erreur serveur" });
  }
};


//Supprimer un favori pour l'utilisateur connecté.
 
export const removeFavorite = async (req: Request, res: Response) => {
  try {
    const userId = getUserId(req, res);
    if (!userId) return;

    const { listingId } = req.body;

    // Suppression du favori si présent
    await Favoris.findOneAndDelete({ userId, listingId });
    res.json({ success: true });
  } catch (err) {
    console.error("Erreur removeFavorite :", err);
    res.status(500).json({ error: "Erreur serveur" });
  }
};


//Basculer un favori : si le favori existe, le supprimer ; sinon le créer.

export const toggleFavorite = async (req: Request, res: Response) => {
  try {
    const userId = getUserId(req, res);
    if (!userId) return;

    const { listingId } = req.body;

    const existing = await Favoris.findOne({ userId, listingId });

    if (existing) {
      // Favori existant -> suppression
      await Favoris.findOneAndDelete({ userId, listingId });
      res.json({ success: true, action: "removed" });
    } else {
      // Favori non existant -> création
      await new Favoris({ userId, listingId }).save();
      res.json({ success: true, action: "added" });
    }
  } catch (err) {
    console.error("Erreur toggleFavorite :", err);
    res.status(500).json({ error: "Erreur serveur" });
  }
};


//Récupérer tous les favoris de l'utilisateur connecté.
//Renvoie uniquement la liste des listingId.

export const getFavorites = async (req: Request, res: Response) => {
  try {
    const userId = getUserId(req, res);
    if (!userId) return;

    // Récupération des favoris depuis la base
    const favorites = await Favoris.find({ userId }).select("listingId");
    const listingIds = favorites.map(f => f.listingId);

    res.json({ favorites: listingIds });
  } catch (err) {
    console.error("Erreur getFavorites :", err);
    res.status(500).json({ error: "Erreur serveur" });
  }
};
