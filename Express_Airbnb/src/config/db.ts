import mongoose from "mongoose";

// URI de connexion à la base MongoDB
const MONGO_URI = "mongodb://127.0.0.1:27017/sample_airbnb";

// Fonction pour connecter l'application à MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URI); // Connexion à MongoDB
    console.log("MongoDB connecté");
  } catch (error) {
    console.error("Erreur connexion MongoDB :", error); // Log d'erreur si échec
    process.exit(1); // Arrêt du process si la DB n'est pas accessible
  }
};

export default connectDB;
