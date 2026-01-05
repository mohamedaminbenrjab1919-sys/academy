const express = require("express");
const router = express.Router();
const leconController = require("../controllers/leconControlles");


router.post("/ajouter", leconController.ajouterLecon);


router.get("/", leconController.listerLecons);


router.get("/:id", leconController.getLeconById);


router.delete("/:id", leconController.supprimerLecon);

module.exports = router;
