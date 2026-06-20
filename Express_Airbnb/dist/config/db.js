"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const MONGO_URI = "mongodb://127.0.0.1:27017/sample_airbnb";
const connectDB = async () => {
    try {
        await mongoose_1.default.connect(MONGO_URI);
        console.log("✅ MongoDB connecté");
    }
    catch (error) {
        console.error("❌ Erreur connexion MongoDB :", error);
        process.exit(1);
    }
};
exports.default = connectDB;
