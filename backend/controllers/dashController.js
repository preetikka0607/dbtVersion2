// controllers/dashboardController.js
const mongoose = require('mongoose');
const User = require("../models/User");
const Habit = require("../models/Habit");
const Task = require("../models/Task");
const Progress = require("../models/Progress");
const Badge = require("../models/Badge");
const UserBadge = require("../models/UserBadge");
const PremiumUser = require("../models/PremiumUser");

exports.getDashUserData = async (req, res) => {
  try {
    const userId = req.params.userId; // Get userId from the route parameters
    const user = await User.findById(userId); // Find the user by userId

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({
      userName: user.userName,
      points: user.points
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error });
  }
};

exports.getTasksDashboard = async (req, res) => {
  try {
    const userId = req.params.userId;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ message: "Invalid userId" });
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0); // start of today
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);

    // Tasks due today and pending
    const dueTodayTasks = await Task.find({
      userId,
      completed: false,
      status: "Pending",
      dueDate: { $gte: today.toISOString(), $lt: tomorrow.toISOString() },
    }).select("taskName priority");

    // Tasks overdue and pending
    const overdueTasks = await Task.find({
      userId,
      completed: false,
      status: "Pending",
      dueDate: { $lt: today.toISOString() },
    }).select("taskName dueDate");

    res.json({ dueTodayTasks, overdueTasks });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error });
  }
};

//Task priority counts 
exports.getTasksPriorityDashboard = async (req, res) => {
  try {
    const userId = req.params.userId;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ message: "Invalid userId" });
    }

    // All tasks pending (not completed)
    const pendingTasks = await Task.find({
      userId,
      completed: false,
      status: "Pending"
    }).select("taskName priority dueDate");

    // Priority grouping
    const priorityCounts = {
      High: 0,
      Medium: 0,
      Low: 0,
    };

    pendingTasks.forEach(task => {
      if (priorityCounts[task.priority] !== undefined) {
        priorityCounts[task.priority]++;
      }
    });

    // Format Table Style (if needed by frontend)
    const table = [
      { priority: "High", count: priorityCounts.High },
      { priority: "Medium", count: priorityCounts.Medium },
      { priority: "Low", count: priorityCounts.Low }
    ];

    return res.json({
      tasks: pendingTasks,
      priorityCounts,
      priorityTable: table
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error", error });
  }
};


//Daily Points Chart 
exports.getDailyPoints = async (req, res) => {
  try {
    const { userId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ message: "Invalid userId" });
    }

    // Get last 14 days (or any range you want)
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const daysAgo = new Date(today);
    daysAgo.setDate(today.getDate() - 13); // last 14 days

    // Query progress entries
    const progress = await Progress.find({
      userId,
      date: { 
        $gte: daysAgo.toISOString().slice(0, 10), 
        $lte: today.toISOString().slice(0, 10)
      }
    }).sort({ date: 1 });

    // Format: always return full date list even if 0 points
    const result = [];
    const pointer = new Map();

    // progress.forEach(p => pointer.set(p.date, p.pointsEarned));
    progress.forEach(p => {
      const dateKey = p.date.slice(0, 10); // take YYYY-MM-DD only
      pointer.set(dateKey, p.pointsEarned);
    });

    for (let i = 0; i < 14; i++) {
  const d = new Date(daysAgo.getTime());
  d.setDate(d.getDate() + i); // <-- fix here
  const dStr = d.toISOString().slice(0, 10);

      result.push({
        date: dStr,
        points: pointer.get(dStr) || 0
      });
    }

    return res.json(result);

  } catch (err) {
    console.error(err);
    console.log(err);
    console.log(err.message);
    res.status(500).json({ error: err.message });
  }
};



//Weekly Summary
exports.getWeeklyPointsSummary = async (req, res) => {
  try {
    const { userId } = req.params;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // last 6 weeks
    const startDate = new Date(today);
    startDate.setDate(today.getDate() - (7 * 5)); // 6 weeks including current
    const startStr = startDate.toLocaleDateString("en-CA");
    const endStr = today.toLocaleDateString("en-CA");

    // fetch progress range
    const progress = await Progress.find({
      userId,
      date: { $gte: startStr, $lte: endStr }
    }).sort({ date: 1 });

    // Group by week (ISO week)
    const weeklyMap = new Map();

    progress.forEach((entry) => {
      const d = new Date(entry.date);
      const isoWeek = getISOWeekString(d);  // helper

      weeklyMap.set(
        isoWeek,
        (weeklyMap.get(isoWeek) || 0) + entry.pointsEarned
      );
    });

    // Build response for last 6 weeks in order
    const result = [];

    for (let i = 5; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - (7 * i));

      const isoWeek = getISOWeekString(d);

      result.push({
        week: isoWeek,
        totalPoints: weeklyMap.get(isoWeek) || 0
      });
    }

    return res.json(result);

  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: err.message });
  }
};

// Helper function to compute ISO week like "2025-W48"
function getISOWeekString(date) {
  const temp = new Date(date);
  temp.setHours(0, 0, 0, 0);

  // ISO Monday = 1, Sunday = 7
  const dayNumber = (temp.getDay() + 6) % 7 + 1;

  temp.setDate(temp.getDate() + 4 - dayNumber);
  const yearStart = new Date(temp.getFullYear(), 0, 1);
  const week = Math.ceil(((temp - yearStart) / 86400000 + 1) / 7);

  const yyyy = temp.getFullYear();
  const ww = String(week).padStart(2, "0");

  return `${yyyy}-W${ww}`;
}


// 2. Get badges earned by user
exports.checkAndAwardBadges = async (userId) => {
  const user = await User.findById(userId);
  const badges = await Badge.find();
  
  // already earned badges
  const earned = await UserBadge.find({ userId }).select("badgeId");

  const earnedIds = earned.map(e => e.badgeId.toString());

  for (const badge of badges) {
    if (user.points >= badge.pointsRequired && !earnedIds.includes(badge._id.toString())) {
      await UserBadge.create({
        userId,
        badgeId: badge._id
      });
      console.log(`🎉 Badge awarded: ${badge.name} to user ${userId}`);
    }
  }
};


//To Redeem Points
// Redeem a product
exports.redeemProduct = async (req, res) => {
  try {
    const { userId } = req.params;
    const { productName, cost } = req.body;

    if (!productName || !cost) {
      return res.status(400).json({ message: "Missing product details" });
    }

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Not enough points
    if (user.points < cost) {
      return res.status(400).json({ message: "Insufficient points" });
    }

    // Deduct points
    user.points -= cost;
    await user.save();

    return res.json({
      message: `${productName} redeemed successfully!`,
      updatedPoints: user.points,
    });

  } catch (error) {
    console.error("Redeem error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};


//To Subscribe
// STEP 1 → Select Plan
exports.SubscribePlan = async (req, res) => {
    const { userId } = req.params;
    const {planName } = req.body;

    try {
        // 1️⃣ Check if user already has an active plan
        const existing = await PremiumUser.findOne({ userId });

        if (existing && new Date(existing.planEndDate) > new Date()) {
            return res.json({
                success: false,
                message: `You already have an active ${existing.planName} plan. 
                          It ends on ${existing.planEndDate.toDateString()}.`
            });
        }

        // 2️⃣ Calculate new plan dates
        let months = planName === "Monthly" ? 1 : 12;

        let start = new Date();
        let end = new Date();
        end.setMonth(end.getMonth() + months);

        // 3️⃣ Update user type → premium
        await User.findByIdAndUpdate(userId, { type: "premium" });

        // 4️⃣ Create (or Replace) premium user entry
        const premium = await PremiumUser.findOneAndUpdate(
            { userId },
            {
                planName,
                planStartDate: start,
                planEndDate: end
            },
            { new: true, upsert: true }
        );

        // 5️⃣ Save subscription history
        // await Subscription.create({
        //     userId,
        //     planName,
        //     amount: planName === "Monthly" ? 99 : 999,
        //     startDate: start,
        //     endDate: end
        // });

        res.json({ success: true, premium });

    } catch (err) {
        console.log(err);
        res.status(500).json({ error: "Server error" });
    }
};


// CHECK IF USER IS PREMIUM
exports.CheckPremium = async (req, res) => {
  const { userId } = req.params;

  try {
    const premium = await PremiumUser.findOne({ userId });

    if (!premium || new Date(premium.planEndDate) < new Date()) {
      return res.json({
        success: false,
        isPremium: false,
        message: "You are not a Premium User. Please subscribe to redeem points."
      });
    }

    return res.json({
      success: true,
      isPremium: true,
      message: "Premium user verified"
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Server error" });
  }
};
