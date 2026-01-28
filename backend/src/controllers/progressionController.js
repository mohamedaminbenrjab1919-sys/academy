const Progression = require("../models/Progression");

// ➕ Créer une progression (inscription étudiant à un cours)
exports.creerProgression = async (req, res) => {
  try {
    const progression = new Progression(req.body);
    await progression.save();
    res.status(201).json(progression);
  } catch (err) {
    res.status(400).json({
      message: "Erreur lors de la création de la progression",
      error: err.message
    });
  }
};

// 🔄 Mettre à jour la progression (%)
exports.mettreAJourProgression = async (req, res) => {
  try {
    const { pourcentage } = req.body;

    const progression = await Progression.findById(req.params.id);

    if (!progression) {
      return res.status(404).json({ message: "Progression non trouvée" });
    }

    progression.pourcentage = pourcentage;
    await progression.save();

    res.json(progression);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 📄 Lister toutes les progressions
exports.listerProgressions = async (req, res) => {
  try {
    const progressions = await Progression.find()
      .populate("etudiant", "nom prenom email")
      .populate("cours", "titre");

    res.json(progressions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 📘 Progression d’un étudiant dans un cours
exports.getProgressionEtudiantCours = async (req, res) => {
  try {
    const { etudiantId, coursId } = req.params;

    const progression = await Progression.findOne({
      etudiant: etudiantId,
      cours: coursId
    });

    if (!progression) {
      return res.status(404).json({ message: "Progression non trouvée" });
    }

    res.json(progression);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
