const Cours = require("../models/Cours");

// ➕ Ajouter un cours (enseignant seulement)
exports.ajouterCours = async (req, res) => {
  try {
    const cours = new Cours(req.body,  );

    await cours.save();
    res.status(201).json(cours);
  } catch (err) {
    res.status(400).json({
      message: "Erreur lors de l'ajout du cours",
      error: err.message
    });
  }
};

// 📄 Lister tous les cours
exports.listerCours = async (req, res) => {
  try {
    const cours = await Cours.find()
      .populate("enseignant", "nom prenom email");
    res.json(cours);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 📘 Récupérer un cours par id
exports.getCoursById = async (req, res) => {
  try {
    const cours = await Cours.findById(req.params.id)
      .populate("enseignant", "nom prenom");

    if (!cours) {
      return res.status(404).json({ message: "Cours non trouvé" });
    }

    res.json(cours);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
