import mongoose, { Document, Schema } from "mongoose";

// Interface TypeScript pour un utilisateur
export interface IUser extends Document {
  username: string;
  password: string;
}

// Schéma Mongoose pour les utilisateurs
const userSchema: Schema = new mongoose.Schema({
  username: { type: String, required: true, unique: true }, // Nom unique et obligatoire
  password: { type: String, required: true },               // Mot de passe obligatoire
});

// Export du modèle User
export const User = mongoose.model<IUser>("User", userSchema, "users");
