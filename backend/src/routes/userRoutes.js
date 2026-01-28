const express = require("express");
const router = express.Router();

const userController = require("../controllers/userController");
const protect = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");



// Routes
router.post("/create-admin", userController.createAdmin);

router.post("/ajouter", protect, authorize(["etudiant", "admin"]), userController.ajouterUtilisateur);

router.get("/", protect, authorize(["admin"]), userController.listerUtilisateurs);
router.put("/:id", protect, authorize(["admin"]), userController.updateUser);
router.delete("/:id",protect, authorize(["admin"]), userController.deleteUser);

module.exports = router;
