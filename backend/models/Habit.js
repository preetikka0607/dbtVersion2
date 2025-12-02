// models/Habit.js
const mongoose = require("mongoose");

const completionSchema = new mongoose.Schema({
  date: { type: String }, // store ISO YYYY-MM-DD string for easy equality
  // optionally you can store meta like time, note etc.
});

const habitSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },

  title: { type: String, required: true },
  description: { type: String, default: "" },

  // frequency object:
  frequency: {
    type: {
      type: String,
      enum: [
        "Daily",
        "Weekly",
        "Weekends",
        "Weekdays",
        "MonthlySpecificDay",
        "MonthlyLastDay",
        "Custom"
      ],
      default: "Daily"
    },
    // for Weekly
    daysOfWeek: [{ type: Number }],     // [0..6] Sun..Sat
    // for MonthlySpecificDay
    dayOfMonth: { type: Number },       // 1..31 (if > month last day handled in logic)
    // for Custom
    specificDates: [{ type: String }]   // ISO date strings 'YYYY-MM-DD'
  },

  // optional: whether habit is active/archived
  active: { type: Boolean, default: true },

  // completions: list of dates when user completed the habit
  completions: [completionSchema],

}, { timestamps: true });

module.exports = mongoose.model("Habit", habitSchema);
