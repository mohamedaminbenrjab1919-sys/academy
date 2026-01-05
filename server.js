// server.js
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./src/config/db");



dotenv.config();
const app = express();
// Middleware
app.use(cors());
app.use(express.json());
// Connexion BDD
connectDB();
// Routes
app.use("/api/users", require("./src/routes/userRoutes"));
app.use("/api/cours",  require("./src/routes/coursRoutes"));
app.use("/api/lecon", require("./src/routes/leconRoutes"));
// Lancer le serveur
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
console.log(`🚀 Serveur lancé sur http://localhost:${PORT}`);
});