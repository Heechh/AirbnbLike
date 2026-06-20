import { Schema, model, Document } from "mongoose";
import bcrypt from "bcryptjs";

// Interface TypeScript pour le User
export interface IUser extends Document {
  username: string;
  password: string;
  comparePassword(candidatePassword: string): Promise<boolean>;
}

// Schéma Mongoose pour l'utilisateur
const userSchema = new Schema<IUser>({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
});

// Middleware avant la sauvegarde pour hasher le mot de passe
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next(); // Ne hash que si le password a changé
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Méthode pour comparer un mot de passe fourni avec le hash en DB
userSchema.methods.comparePassword = async function (
  candidatePassword: string
): Promise<boolean> {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Export du modèle User
export const UserModel = model<IUser>("User", userSchema);
