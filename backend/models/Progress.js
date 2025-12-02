const mongoose = require("mongoose");

const progressSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    date: { type: String, required: true }, // store as "YYYY-MM-DD"
    pointsEarned: { type: Number, default: 0 },
  },
  { timestamps: true } 
);

module.exports = mongoose.model("Progress", progressSchema);