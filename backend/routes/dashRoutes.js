const express = require("express");
const router = express.Router();
const DashCtrl = require("../controllers/dashController.js");
const UserBadge = require("../models/UserBadge"); 


//  user data
router.get("/user/:userId", DashCtrl.getDashUserData);
router.get("/task/:userId", DashCtrl.getTasksDashboard);
router.get("/priority/:userId", DashCtrl.getTasksPriorityDashboard);
// router.get("/priority/:userId", DashCtrl.getDailyPoints);
router.get("/daily-points/:userId", DashCtrl.getDailyPoints);
router.get("/weekly-points/:userId",DashCtrl.getWeeklyPointsSummary);

router.get("/badges/:userId", async (req, res) => {
  const { userId } = req.params;

  const earned = await UserBadge.find({ userId })
    .populate("badgeId");

  res.json(earned);
});

router.post("/redeem/:userId", DashCtrl.redeemProduct);
router.post("/subscribe/:userId", DashCtrl.SubscribePlan);
router.get("/checkPremium/:userId", DashCtrl.CheckPremium);

module.exports = router;