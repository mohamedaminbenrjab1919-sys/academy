const express = require("express");
const router = express.Router();
const recommendationController = require("../controllers/recommendationController");
const protect = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

router.post(
  "/generer/:etudiantId",
  protect,
  authorize(["admin", "etudiant", "ensengiant"]),
  recommendationController.genererPourEtudiant
);

router.get("/", recommendationController.listerRecommendations);

module.exports = router;
