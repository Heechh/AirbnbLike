"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const favorite_controller_1 = require("../controllers/favorite.controller");
const auth_middleware_1 = require("../middlewares/auth.middleware");
const router = (0, express_1.Router)();
// POST /favorites/toggle
router.post('/toggle', auth_middleware_1.requireLogin, favorite_controller_1.toggleFavorite);
exports.default = router;
