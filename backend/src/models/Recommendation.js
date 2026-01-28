const mongoose = require("mongoose");

const recommendationSchema = new mongoose.Schema(
  {
    etudiant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    cours: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Cours"
      }
    ],
    message: {
      type: String,
      default: "Cours recommandés pour vous"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Recommendation", recommendationSchema);
