# 🏡 Express Airbnb – Application Web Fullstack

Application web développée avec **Node.js, Express, TypeScript et MongoDB**, permettant de rechercher des logements Airbnb, de gérer un système d’authentification et d’ajouter des logements en favoris.

---

## 📌 Fonctionnalités

### 🔐 Authentification
- Inscription (register)
- Connexion (login)
- Déconnexion (logout)
- Gestion de session sécurisée

### 🔍 Recherche de logements
- Recherche dans la base Airbnb (`listingsAndReviews`)
- Filtres dynamiques (pays, prix, capacité, etc.)
- Limitation à 30 résultats affichés
- Affichage des images des logements

### ❤️ Favoris
- Ajout / suppression de logements en favoris
- Icône cœur interactive
- Page “Voir Favoris” affichant uniquement les logements favoris
- Favoris persistés en base de données

---

## 🗄️ Base de données MongoDB

### Base utilisée

- sample_airbnb

### Collections

#### 1️⃣ listingsAndReviews
- Collection **fournie**
- Contient les logements Airbnb
- **Non modifiée par l’application**

#### 2️⃣ users *(créée automatiquement)*
- Utilisateurs inscrits via l’application
- Créée automatiquement lors de l’inscription

#### 3️⃣ favoris *(créée automatiquement)*
- Logements ajoutés en favoris par les utilisateurs
- Créée automatiquement lors de l’utilisation du système de favoris

⚠️ **Aucune donnée n’est fournie pour `users` et `favoris`**  
👉 MongoDB crée automatiquement ces collections lors de l’utilisation de l’application.

---

## ⚙️ Configuration

### Prérequis
- Node.js (v18+ recommandé)
- MongoDB installé en local
- Base MongoDB **sample_airbnb** disponible avec la collection `listingsAndReviews`

---

### Fichier `.env`

Créer un fichier `.env` à la racine du projet :

```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/sample_airbnb
JWT_SECRET=secret123
