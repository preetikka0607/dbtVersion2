const express = require("express");
const router = express.Router();
const Task = require("../models/Task");
const User = require("../models/User");
const Progress = require("../models/Progress");
const { checkAndAwardBadges } = require("..//controllers/dashController");
//Tasks
// ADD NEW TASK
router.post("/add", async (req, res) => {
  try {
    const { userId, taskName, taskDescription, priority, dueDate } = req.body;

    const taskCount = await Task.countDocuments({ userId });

    const newTask = new Task({
      userId,
      taskId: taskCount + 1,
      taskName,
      taskDescription,
      priority,
      dueDate,
      status: "Pending",
      completed: false,
      subtasks: []
    });

    await newTask.save();
    res.status(201).json({ message: "Task added successfully", task: newTask });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET ALL TASKS OF A USER
router.get("/:userId", async (req, res) => {
  try {
    const tasks = await Task.find({ userId: req.params.userId });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// UPDATE TASK
router.put("/update/:taskId", async (req, res) => {
  try {
    const updatedTask = await Task.findOneAndUpdate(
      { taskId: req.params.taskId, userId: req.body.userId },
      req.body,
      { new: true }
    );

    res.json({ message: "Task updated", task: updatedTask });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE TASK
router.delete("/delete/:taskId/:userId", async (req, res) => {
  try {
    await Task.findOneAndDelete({
      taskId: req.params.taskId,
      userId: req.params.userId,
    });

    res.json({ message: "Task deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


//Subtasks
//Add New SubTask
router.post("/:taskId/subtasks/add", async (req, res) => {
  try {
    const { subId, desc, done } = req.body;

    const task = await Task.findOneAndUpdate(
      { taskId: req.params.taskId },
      {
        $push: {
          subtasks: { subId, desc, done }
        }
      },
      { new: true }  // return updated doc
    );

    res.json({ message: "Subtask added", task });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

//To check subtask 
// UPDATE SUBTASK STATUS
router.put("/:taskId/subtasks/:subId/toggle", async (req, res) => {
  try {
    const { taskId, subId } = req.params;
    const { userId } = req.body; // sent from frontend

    // find the task belonging to the user
    const task = await Task.findOne({ taskId, userId });

    if (!task) return res.status(404).json({ message: "Task not found" });

    // find subtask
    const subtask = task.subtasks.find((s) => s.subId === subId);
    if (!subtask) return res.status(404).json({ message: "Subtask not found" });

    // toggle status
    subtask.done = !subtask.done;

    await task.save();
  
    res.json({
      message: "Subtask status updated",
      task,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// COMPLETE / UNDO TASK
router.put("/complete/:taskId/:userId/toggleC", async (req, res) => {
  try {
    const { taskId } = req.params;
    const { userId } = req.body;

    const task = await Task.findOne({ taskId, userId });

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    // Subtask validation
    if (task.subtasks?.length > 0) {
      const allDone = task.subtasks.every(s => s.done);
      if (!allDone) {
        return res.status(400).json({
          message: "Complete all subtasks before completing the main task.",
        });
      }
    }

    const today = new Date().toISOString().slice(0, 10);
        // Find progress entry for today
        let progress = await Progress.findOne({ userId, date: today });
        // console.log(today);
    
        if (progress) {
          // Update points if entry exists
          progress.pointsEarned += task.completed ? -1 : 1;
        } else {
          // Create new entry for today
          progress = new Progress({
            userId,
            date: today,
            pointsEarned: 1,
          });
        }
        await progress.save();

    // Toggle
    task.completed = !task.completed;
    task.status = task.completed ? "Completed" : "Pending";
    await task.save();

    // Fetch user & adjust points
    const user = await User.findById(userId);
    user.points += task.completed ? 1 : -1;
    await user.save();

    await checkAndAwardBadges(userId);
    

    // SEND RESPONSE BACK
    return res.json({
      message: "Task status updated",
      task,
      points: user.points,
    });

  } catch (error) {
    console.log(error);
    console.log(error.message);
    return res.status(500).json({ error: error.message });
  }
});


module.exports = router;
