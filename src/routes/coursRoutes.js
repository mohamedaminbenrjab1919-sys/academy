const express = require("express");
const router = express.Router();
const coursController = require("../controllers/coursControlles");

// POST ajouter cours
router.post("/ajouter", coursController.ajouterCours);

// GET tous les cours
router.get("/", coursController.listerCours);

// GET cours par id
router.get("/:id", coursController.getCoursById);

module.exports = router;
