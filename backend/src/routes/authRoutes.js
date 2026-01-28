const express = require("express");
const router = express.Router();

const { register, login } = require("../controllers/AuthController");
const protect = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

router.post("/register", register);
router.post("/login", login);

router.get(
  "/users",
  protect,
  authorize(["etudiant", "enseignant", "admin"]),
  (req, res) => {
    res.json({ message: "Profil utilisateur", user: req.user });
  }
);

router.get(
  "/admin",
  protect,
  authorize(["admin"]),
  (req, res) => {
    res.json({ message: "Espace administrateur" });
  }
);

module.exports = router;
