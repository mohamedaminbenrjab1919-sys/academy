// server.js
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./src/config/db");
const  path = require("path");



dotenv.config();
const app = express();
// Middleware
app.use(cors());
app.use(express.json());
// Connexion BDD
connectDB();
// Routes
app.use("/uploads", express.static(path.join(path.resolve(), "/uploads")));
app.use("/api/users", require("./src/routes/userRoutes"));
app.use("/api/cours",  require("./src/routes/coursRoutes"));
app.use("/api/lecon", require("./src/routes/leconRoutes"));
app.use("/api/progression", require("./src/routes/progressionRoutes"));
app.use("/api/recommendation", require("./src/routes/recommendationRoutes"));
app.use("/api/auth", require("./src/routes/authRoutes"));

// Lancer le serveur

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
console.log(`🚀 Serveur lancé sur http://localhost:${PORT}`);
});