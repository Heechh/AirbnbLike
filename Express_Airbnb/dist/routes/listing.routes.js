"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const listing_controller_1 = require("../controllers/listing.controller");
const favorite_controller_1 = require("../controllers/favorite.controller");
const auth_middleware_1 = require("../middlewares/auth.middleware");
const router = (0, express_1.Router)();
// Route GET /search (protégée par requireLogin)
router.get("/search", auth_middleware_1.requireLogin, listing_controller_1.searchListings);
// Routes favoris
router.post("/favorites/add", auth_middleware_1.requireLogin, favorite_controller_1.addFavorite);
router.post("/favorites/remove", auth_middleware_1.requireLogin, favorite_controller_1.removeFavorite);
router.post("/favorites/toggle", auth_middleware_1.requireLogin, favorite_controller_1.toggleFavorite);
router.get("/favorites", auth_middleware_1.requireLogin, favorite_controller_1.getFavorites);
exports.default = router;
