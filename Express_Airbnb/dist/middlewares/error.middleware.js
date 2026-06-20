"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = void 0;
const errorHandler = (err, req, res, next) => {
    const isDev = process.env.NODE_ENV !== "production";
    res.status(500).json({
        success: false,
        message: err.message || "Erreur interne du serveur",
        stack: isDev ? err.stack : undefined
    });
};
exports.errorHandler = errorHandler;
