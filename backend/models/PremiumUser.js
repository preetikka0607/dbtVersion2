const mongoose = require("mongoose");

const premiumUserSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  planName: { type: String, enum: ["Monthly", "Yearly"], required: true },
  planStartDate: { type: Date, required: true },
  planEndDate: { type: Date, required: true }
}, { timestamps: true });

module.exports = mongoose.model("PremiumUser", premiumUserSchema);
