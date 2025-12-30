const mongoose = require("mongoose");
const userSchema = new mongoose.Schema({

nom: String,
prenom: String,
email: { type: String, unique: true, required: false },
mdp: String,
role: { type: String, enum: ['etudiant', 'ensenigant', 'admin'],
default: 'etudiant' },
}, { timestamps: true });
module.exports = mongoose.model("User", userSchema);