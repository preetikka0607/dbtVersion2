// routes/auth.js
const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const User = require('../models/User');

const { login } = require("..//controllers//authController");

//POST /login 
router.post("/login", login);


// POST /api/auth/signup
router.post('/signup', async (req, res) => {
  try {
    const { userName, email, password, type } = req.body;

    if (!userName || !email || !password) {
      return res.status(400).json({ message: 'Please provide username, email and password.' });
    }

    // check duplicate email
    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) {
      return res.status(409).json({ message: 'Account already registered with this email.' }); // 409 Conflict
    }

    // hash password
    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(password, salt);

    const user = new User({
      userName,
      email: email.toLowerCase(),
      password: hashed,
      type: type || 'free'
    });

    await user.save();

    // do not send password back
    const userResponse = {
      id: user._id,
      userName: user.userName,
      email: user.email,
      points: user.points,
      type: user.type
    };

    return res.status(201).json({ message: 'User created', user: userResponse });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
