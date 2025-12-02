const mongoose = require("mongoose");

const subtaskSchema = new mongoose.Schema({
  subId: { type: String, required: true },
  desc: { type: String, required: true },
  done: { type: Boolean, default: false }
});

const taskSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    taskId: { type: Number, required: true },
    taskName: { type: String, required: true },
    taskDescription: { type: String, required: true },
    priority: { type: String, enum: ["Low", "Medium", "High"], default: "Low" },
    dueDate: { type: String },
    status: { type: String, default: "Pending" },
    completed: { type: Boolean, default: false },

    subtasks: [subtaskSchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Task", taskSchema);