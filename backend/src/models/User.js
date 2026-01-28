const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema({
  nom: { type: String, required: true },
  prenom: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ["etudiant", "enseignant", "admin"], default: "etudiant" }
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);
