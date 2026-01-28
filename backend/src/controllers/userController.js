const User = require("../models/User");
const bcrypt = require("bcryptjs");

// Créer admin
// src/controllers/userController.js

const createAdmin = async (req, res) => {
  try {
    const adminExiste = await User.findOne({ role: "admin" });
    if (adminExiste) return res.status(400).json({ message: "Admin déjà existant" });

    const hashedPassword = await bcrypt.hash("Admin@123.", 10);

    const admin = await User.create({
      nom: "Admin",
      prenom: "Soufa",
      email: "admin@soufa.tn",
      password: hashedPassword,
      role: "admin"
    });

    res.status(201).json({ message: "Admin créé avec succès", admin });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};




// Ajouter utilisateur
const ajouterUtilisateur = async (req, res) => {
  try {
    const { nom, prenom, email, password, role } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) return res.status(400).json({ message: "Utilisateur déjà existant" });

    const user = await User.create({
      nom,
      prenom,
      email,
      password,
      role: role || "etudiant"
    });

    res.status(201).json({ message: "Utilisateur ajouté avec succès", user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Lister utilisateurs
const listerUtilisateurs = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
const updateUser = async (req, res) => {
  try {
    const userId = req.params.id;

    // Vérification des permissions
    if (req.user.role !== "admin" && req.user.id !== userId) {
      return res.status(403).json({ message: "Accès refusé" });
    }

    const updates = req.body;

    // Si mot de passe modifié → hash obligatoire
    if (updates.password) {
      updates.password = await bcrypt.hash(updates.password, 10);
    }

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      updates,
      { new: true, runValidators: true }
    ).select("-password");

    if (!updatedUser) {
      return res.status(404).json({ message: "Utilisateur introuvable" });
    }

    res.json(updatedUser);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Supprimer un utilisateur
 * Admin uniquement
 */
const deleteUser = async (req, res) => {
  try {
    const userId = req.params.id;

    const deletedUser = await User.findByIdAndDelete(userId);

    if (!deletedUser) {
      return res.status(404).json({ message: "Utilisateur introuvable" });
    }

    res.json({ message: "Utilisateur supprimé avec succès" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


module.exports = { createAdmin, ajouterUtilisateur, listerUtilisateurs, updateUser, deleteUser };
