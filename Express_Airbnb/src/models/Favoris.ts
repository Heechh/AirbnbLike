import mongoose, { Schema, Document } from "mongoose";

// Interface TypeScript pour un favori
export interface IFavoris extends Document {
  userId: mongoose.Types.ObjectId; // ObjectId de l'utilisateur
  listingId: string;               // ID du listing sous forme de string
}

// Schéma Mongoose pour les favoris
const favorisSchema = new Schema<IFavoris>({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  listingId: { type: String, required: true },
});

// Index unique pour éviter les doublons (même user + même listing)
favorisSchema.index({ userId: 1, listingId: 1 }, { unique: true });

// Export du modèle Favoris
export const Favoris = mongoose.model<IFavoris>("Favoris", favorisSchema, "Favoris");
