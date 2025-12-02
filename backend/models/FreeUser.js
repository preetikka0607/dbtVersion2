const mongoose = require("mongoose");

const freeUserSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  planStartDate: { type: Date, required: true },
  planEndDate: { type: Date, required: true }
}, { timestamps: true });

module.exports = mongoose.model("FreeUser", freeUserSchema);
