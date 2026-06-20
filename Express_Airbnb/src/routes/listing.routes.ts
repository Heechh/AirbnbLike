import { Router } from "express";
import { searchListings } from "../controllers/listing.controller";
import { addFavorite, removeFavorite, toggleFavorite, getFavorites } from "../controllers/favorite.controller";
import { requireLogin } from "../middlewares/auth.middleware";

const router = Router();

// Route GET /search (protégée par requireLogin)
router.get("/search", requireLogin, searchListings);

// Routes favoris
router.post("/favorites/add", requireLogin, addFavorite);
router.post("/favorites/remove", requireLogin, removeFavorite);
router.post("/favorites/toggle", requireLogin, toggleFavorite);
router.get("/favorites", requireLogin, getFavorites);

export default router;
