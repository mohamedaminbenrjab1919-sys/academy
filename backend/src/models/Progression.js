const mongoose = require("mongoose");

const progressionSchema = new mongoose.Schema(
  {
    etudiant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    cours: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Cours",
      required: true
    },

    pourcentage: {
      type: Number,
      min: 0,
      max: 100,
      default: 0
    }
  },
  { timestamps: true }
);

// طالب واحد عنده progression واحدة لكل cours
progressionSchema.index(
  { etudiant: 1, cours: 1 },
  { unique: true }
);

module.exports = mongoose.model("Progression", progressionSchema);
