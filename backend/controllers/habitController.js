// controllers/habitController.js
const Habit = require("../models/Habit");
const User = require("../models/User");
const Progress = require("../models/Progress");
const { checkAndAwardBadges } = require("..//controllers/dashController");

// helper to get YYYY-MM-DD in local timezone
function isoDateString(date = new Date()) {
  const d = new Date(date);
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

// check if habit due today
function isDueToday(habit, today = new Date()) {
  if (!habit || !habit.frequency) return false;
  const freq = habit.frequency;
  const todayStr = isoDateString(today);
  const day = today.getDay(); // 0..6
  const dateNum = today.getDate(); // 1..31
  const month = today.getMonth();
  const year = today.getFullYear();

  // Custom: specificDates
  if (freq.type === "Custom" && Array.isArray(freq.specificDates)) {
    return freq.specificDates.includes(todayStr);
  }

  if (freq.type === "Daily") return true;

  if (freq.type === "Weekends") return day === 0 || day === 6;
  if (freq.type === "Weekdays") return day >= 1 && day <= 5;

  if (freq.type === "Weekly") {
    return Array.isArray(freq.daysOfWeek) && freq.daysOfWeek.includes(day);
  }

  if (freq.type === "MonthlySpecificDay") {
    // if specified day > last day of month, treat as last day
    const lastDay = new Date(year, month + 1, 0).getDate();
    const target = Math.min(freq.dayOfMonth || 1, lastDay);
    return dateNum === target;
  }

  if (freq.type === "MonthlyLastDay") {
    const lastDay = new Date(year, month + 1, 0).getDate();
    return dateNum === lastDay;
  }

  return false;
}

// Create habit
exports.createHabit = async (req, res) => {
  try {
    const { userId, title, description, frequency } = req.body;
    if (!userId || !title) return res.status(400).json({ message: "Missing userId or title" });

    const habit = new Habit({
      userId,
      title,
      description: description || "",
      frequency: frequency || { type: "Daily" },
    });

    await habit.save();
    return res.status(201).json({ message: "Habit created", habit });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: err.message });
  }
};

// Get all habits for user
exports.getHabitsByUser = async (req, res) => {
  try {
    const { userId } = req.params;
    const habits = await Habit.find({ userId, active: true }).sort({ createdAt: -1 });
    return res.json(habits);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: err.message });
  }
};

// Get today's habits (compute due today)
exports.getTodayHabits = async (req, res) => {
  try {
    const { userId } = req.params;
    const habits = await Habit.find({ userId, active: true });

    const today = new Date();
    const todayStr = isoDateString(today);

    // map habits to include completion state for today
    const due = habits
      .filter(h => isDueToday(h, today))
      .map(h => {
        const doneToday = Array.isArray(h.completions) && h.completions.some(c => c.date === todayStr);
        return {
          habitId: h._id,
          title: h.title,
          description: h.description,
          frequency: h.frequency,
          doneToday,
          completions: h.completions || [],
        };
      });

    return res.json({ date: todayStr, habits: due });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: err.message });
  }
};

// Update habit (title, description, frequency)
exports.updateHabit = async (req, res) => {
  try {
    const { habitId } = req.params;
    const update = req.body;
    const habit = await Habit.findOneAndUpdate({ _id: habitId }, update, { new: true });
    return res.json({ message: "Habit updated", habit });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: err.message });
  }
};

// Delete habit
exports.deleteHabit = async (req, res) => {
  try {
    const { habitId } = req.params;
    await Habit.findByIdAndDelete(habitId);
    return res.json({ message: "Habit deleted" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: err.message });
  }
};

// Toggle completion for today's habit (mark/unmark)
// exports.toggleHabitCompletion = async (req, res) => {
//   try {
//     // const { habitId } = req.params;
//     const { habitId, userId } = req.params; 
//     if (!userId) return res.status(400).json({ message: "Missing userId" });

//     const habit = await Habit.findOne({ _id: habitId, userId });
//     if (!habit) return res.status(404).json({ message: "Habit not found" });

//     const todayStr = isoDateString(new Date());
//     const already = habit.completions?.some(c => c.date === todayStr);

//     if (already) {
//       // unmark
//       habit.completions = habit.completions.filter(c => c.date !== todayStr);
//     } else {
//       // mark
//       habit.completions = habit.completions || [];
//       habit.completions.push({ date: todayStr });
//     }

//     await habit.save();

//     // update user points (+1 for mark, -1 for unmark)
//     const user = await User.findById(userId);
//     if (!user) return res.status(404).json({ message: "User not found" });

//     user.points = user.points + (already ? -1 : 1);
//     await user.save();

//     return res.json({ message: "Toggled", habit, points: user.points });
//   } catch (err) {
//     console.error(err);
//     console.log(err);
//     console.log(err.message);
//     return res.status(500).json({ error: err.message });
//   }
// };
// Controller for /api/habits/today/:userId
exports.toggleHabitCompletion = async (req, res) => {
  try {
    const { habitId, userId } = req.params;
    if (!userId) return res.status(400).json({ message: "Missing userId" });

    const habit = await Habit.findOne({ _id: habitId, userId });
    if (!habit) return res.status(404).json({ message: "Habit not found" });

    const todayStr = isoDateString(new Date());

    if (!Array.isArray(habit.completions)) {
      habit.completions = [];
    }

    const index = habit.completions.findIndex(c => c.date === todayStr);
    const alreadyCompleted = index !== -1;

    if (alreadyCompleted) {
      habit.completions.splice(index, 1);   // uncheck
    } else {
      habit.completions.push({ date: todayStr });  // check
    }

    await habit.save();

    const user = await User.findById(userId);
    user.points += alreadyCompleted ? -1 : 1;
    await user.save();

    await checkAndAwardBadges(userId);
    
    const today = new Date().toISOString().slice(0, 10);
    // Find progress entry for today
    let progress = await Progress.findOne({ userId, date: today });
    console.log(today);

    if (progress) {
      // Update points if entry exists
      progress.pointsEarned += alreadyCompleted ? -1 : 1;
    } else {
      // Create new entry for today
      progress = new Progress({
        userId,
        date: today,
        pointsEarned: 1,
      });
    }
    await progress.save();

    return res.json({
      message: alreadyCompleted ? "Unchecked" : "Checked",
      done: !alreadyCompleted,
      completions: habit.completions,
      points: user.points
    });

  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: err.message });
  }
};
exports.getTodayHabits = async (req, res) => {
  const today = new Date();
    const todayStr = isoDateString(today);
  try {
    const { userId } = req.params;
    if (!userId) return res.status(400).json({ message: "Missing userId" });

    const habits = await Habit.find({ userId, active: true });

    const todayStr = isoDateString(new Date());

    const habitsForToday = habits.filter(h => isDueToday(h, today)).map(h => {
      const doneToday = h.completions?.some(c => c.date === todayStr);
      return { ...h.toObject(), done: !!doneToday };
    });

    return res.json({ habits: habitsForToday });

  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: err.message });
  }
};


//To display it in dashboardss
exports.getTodayHabitsNotCompleted = async (req, res) => {
  try {
    const { userId } = req.params;
    const habits = await Habit.find({ userId, active: true });

    const today = new Date();
    const todayStr = isoDateString(today);

    const dueNotCompleted = habits
      .filter(h => isDueToday(h, today))         // habit is due today
      .filter(h => {                             // and NOT completed today
        return !(
          Array.isArray(h.completions) &&
          h.completions.some(c => c.date === todayStr)
        );
      })
      .map(h => ({
        habitId: h._id,
        title: h.title,
        description: h.description,
        frequency: h.frequency
      }));

    return res.json({
      date: todayStr,
      habits: dueNotCompleted
    });

  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: err.message });
  }
};

