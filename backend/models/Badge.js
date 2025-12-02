// models/Badge.js
const mongoose = require("mongoose");

const badgeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  pointsRequired: { type: Number, required: true, index: true },
  description: { type: String },
  rank: { type: Number, default: 0 } // ordering if needed
}, { timestamps: true });

module.exports = mongoose.model("Badge", badgeSchema);
