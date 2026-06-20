"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const express_session_1 = __importDefault(require("express-session"));
const db_1 = __importDefault(require("./config/db"));
const auth_routes_1 = __importDefault(require("./routes/auth.routes"));
const listing_routes_1 = __importDefault(require("./routes/listing.routes"));
const error_middleware_1 = require("./middlewares/error.middleware");
require("dotenv-flow/config");
const path_1 = __importDefault(require("path"));
const app = (0, express_1.default)();
app.use(express_1.default.static(path_1.default.join(__dirname, "../public")));
const PORT = 3000;
// Connexion à MongoDB
(0, db_1.default)();
// Config EJS
app.set("view engine", "ejs");
// Middlewares
app.use(express_1.default.urlencoded({ extended: true }));
app.use(express_1.default.json());
app.use(express_1.default.static(__dirname + "/public"));
app.use((0, express_session_1.default)({
    secret: "secret123",
    resave: false,
    saveUninitialized: false,
}));
// Routes
app.use(auth_routes_1.default); // routes login & register
app.use(listing_routes_1.default); // route /search
// Gestion d'erreur
app.use(error_middleware_1.errorHandler);
app.listen(PORT, () => console.log(`Serveur lancé sur http://localhost:${PORT}`));
