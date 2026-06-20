module.exports = {
  apps: [
    {
      name: "my-airbnb",              // Nom de l'application
      script: "dist/server.js",       // Fichier JS compilé à exécuter
      instances: "max",               // Utilise tous les cores CPU disponibles
      exec_mode: "cluster",           // Mode cluster pour scalabilité
      autorestart: true,              // Redémarre automatiquement si crash
      watch: false,                   // Pas de reload automatique sur changement de fichier
      max_memory_restart: "300M",     // Redémarre si utilisation mémoire > 300MB

      // Variables d'environnement en développement
      env: {
        NODE_ENV: "development",
        PORT: 3000,
        MONGO_URI: process.env.MONGO_URI,
        JWT_SECRET: process.env.JWT_SECRET
      },

      // Variables d'environnement en production
      env_production: {
        NODE_ENV: "production",
        PORT: 3000,
        MONGO_URI: process.env.MONGO_URI,
        JWT_SECRET: process.env.JWT_SECRET
      }
    }
  ]
};
