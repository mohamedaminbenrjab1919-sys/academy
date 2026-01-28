const express = require("express");
const router = express.Router();
const leconController = require("../controllers/leconController");


router.post("/ajouter", leconController.ajouterLecon);


router.get("/", leconController.listerLecons);


router.get("/:id", leconController.getLeconById);


router.delete("/:id", protect, authorize(["enseignant", "admin"]), supprimerLecon);

router.put("/:id", protect, authorize(["enseignant", "admin"]), updateLecon);

module.exports = router;
