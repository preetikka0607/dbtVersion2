// models/UserBadge.js
const mongoose = require("mongoose");

const userBadgeSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  badgeId: { type: mongoose.Schema.Types.ObjectId, ref: "Badge", required: true },
  earnedOn: { type: Date, default: Date.now }
}, { timestamps: true });

// ensure uniqueness per user+badge
userBadgeSchema.index({ userId: 1, badgeId: 1 }, { unique: true });

module.exports = mongoose.model("UserBadge", userBadgeSchema);
