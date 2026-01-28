const Lecon = require("../models/Lecon");

exports.ajouterLecon = async (req, res) => {
  try {
    const lecon = new Lecon(req.body);
    await lecon.save();
    res.status(201).json(lecon);
  } catch (err) {
    res.status(400).json({
      message: "Erreur lors de l'ajout de la leçon",
      error: err.message
    });
  }
};

exports.listerLecons = async (req, res) => {
  try {
    const lecons = await Lecon.find().populate("cours", "titre");
    res.json(lecons);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.getLeconById = async (req, res) => {
  try {
    const lecon = await Lecon.findById(req.params.id).populate("cours", "titre");

    if (!lecon) {
      return res.status(404).json({ message: "Leçon non trouvée" });
    }

    res.json(lecon);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.supprimerLecon = async (req, res) => {
  try {
    const lecon = await Lecon.findByIdAndDelete(req.params.id);

    if (!lecon) {
      return res.status(404).json({ message: "Leçon non trouvée" });
    }

    res.json({ message: "Leçon supprimée avec succès" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
// ✏️ Mettre à jour une leçon
exports.updateLecon = async (req, res) => {
  try {
    const lecon = await Lecon.findById(req.params.id);

    if (!lecon) {
      return res.status(404).json({ message: "Leçon non trouvée" });
    }

    // تحديث الحقول (partial update)
    Object.keys(req.body).forEach((key) => {
      lecon[key] = req.body[key];
    });

    await lecon.save();

    res.json({
      message: "Leçon mise à jour avec succès",
      lecon
    });
  } catch (err) {
    res.status(400).json({
      message: "Erreur lors de la mise à jour de la leçon",
      error: err.message
    });
  }
};
