// routes/habitRoutes.js
const express = require("express");
const router = express.Router();
const habitCtrl = require("../controllers/habitController.js");

// Create
router.post("/add", habitCtrl.createHabit);

// Get all habits for user
router.get("/user/:userId", habitCtrl.getHabitsByUser);

// Get today's habits
router.get("/today/:userId", habitCtrl.getTodayHabits);

// Update habit
router.put("/update/:habitId", habitCtrl.updateHabit);

// Delete habit
router.delete("/delete/:habitId", habitCtrl.deleteHabit);

// Toggle completion (mark/unmark today's habit)
router.put("/toggle/:habitId/:userId", habitCtrl.toggleHabitCompletion);

router.put("/today/:userId  ", habitCtrl.getTodayHabits);

router.get("/today-not-completed/:userId", habitCtrl.getTodayHabitsNotCompleted);

 
module.exports = router;
