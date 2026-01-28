const express = require("express");
const router = express.Router();
const coursController = require("../controllers/coursController");
const upload = require("../middleware/upload");
// POST ajouter cours
router.post("/ajouter",upload.single("image"), coursController.ajouterCours);

// GET tous les cours
router.get("/", coursController.listerCours);

// GET cours par id
router.get("/:id", coursController.getCoursById);
router.put("/:id", protect, authorize(["enseignant", "admin"]), updateCours);
router.delete("/:id", protect, authorize(["enseignant", "admin"]), deleteCours);

module.exports = router;
