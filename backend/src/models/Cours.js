const mongoose = require("mongoose");

const coursSchema = new mongoose.Schema(
  {
    titre: {
      type: String, required: true, trim: true
    },
    description: {type: String, required: true
    },

    categorie: { type: String, required: true
    },
    niveau: { type: String,
      enum: ["debutant", "intermediaire", "avance"],
      required: true
    },
    contenu: {type: String, required: true
     },
     image: String,

  },
  { timestamps: true }
);
module.exports = mongoose.model("Cours", coursSchema);
