const Cours = require("../models/Cours");

// ➕ Ajouter un cours (enseignant seulement)
exports.ajouterCours = async (req, res) => {
  try {
    const {titre, description, categorie, niveau, contenu } = req.body;
    const cours = new Cours({
      titre,
description,
niveau,
contenu,
categorie,
image: req.file ? req.file.filename : null

    });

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
// ✏️ Mettre à jour un cours
exports.updateCours = async (req, res) => {
  try {
    const { titre, description, categorie, niveau, contenu } = req.body;

    const cours = await Cours.findById(req.params.id);

    if (!cours) {
      return res.status(404).json({ message: "Cours non trouvé" });
    }

    cours.titre = titre || cours.titre;
    cours.description = description || cours.description;
    cours.categorie = categorie || cours.categorie;
    cours.niveau = niveau || cours.niveau;
    cours.contenu = contenu || cours.contenu;

    if (req.file) {
      cours.image = req.file.filename;
    }

    await cours.save();

    res.json({
      message: "Cours mis à jour avec succès",
      cours
    });
  } catch (err) {
    res.status(400).json({
      message: "Erreur lors de la mise à jour du cours",
      error: err.message
    });
  }
};

// 🗑️ Supprimer un cours
exports.deleteCours = async (req, res) => {
  try {
    const cours = await Cours.findById(req.params.id);

    if (!cours) {
      return res.status(404).json({ message: "Cours non trouvé" });
    }

    await cours.deleteOne();

    res.json({ message: "Cours supprimé avec succès" });
  } catch (err) {
    res.status(500).json({
      message: "Erreur lors de la suppression du cours",
      error: err.message
    });
  }
};
