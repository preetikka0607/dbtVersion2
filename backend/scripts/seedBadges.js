// scripts/seedBadges.js
const mongoose = require("mongoose");
const Badge = require(".//..//models/Badge.js");
require("dotenv").config();

console.log(Badge);
const badges = [
  { name: "Bronze", pointsRequired: 1000, description: "Bronze tier", rank: 1 },
  { name: "Silver", pointsRequired: 5000, description: "Silver tier", rank: 2 },
  { name: "Gold", pointsRequired: 10000, description: "Gold tier", rank: 3 },
  { name: "Diamond", pointsRequired: 50000, description: "Diamond tier", rank: 4 },
  { name: "Platinum", pointsRequired: 25000, description: "Platinum tier", rank: 4 }
  // add more if you want
];

async function run() {
  await mongoose.connect(process.env.MONGO_URI);
  for (const b of badges) {
    await Badge.findOneAndUpdate(
      { name: b.name },
      b,
      { upsert: true, new: true }
    );
  }
  console.log("Badges seeded");
  mongoose.disconnect();
}

run().catch(err => { console.error(err); process.exit(1); });
