const Recommendation = require("../models/Recommendation");
const Cours = require("../models/Cours");

// Générer recommandations pour un étudiant
exports.genererPourEtudiant = async (req, res) => {
  try {
    const { etudiantId } = req.params;

    // مثال بسيط: نرجعو آخر 3 cours
    const coursRecommandes = await Cours.find().limit(3);

    const recommendation = new Recommendation({
      etudiant: etudiantId,
      cours: coursRecommandes.map(c => c._id)
    });

    await recommendation.save();

    res.status(201).json(recommendation);
  } catch (error) {
    res.status(400).json({
      message: "Erreur lors de la génération de la recommandation",
      error: error.message
    });
  }
};

// Lister recommandations
exports.listerRecommendations = async (req, res) => {
  try {
    const recs = await Recommendation.find()
      .populate("etudiant", "nom prenom email")
      .populate("cours", "titre niveau categorie");

    res.json(recs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
