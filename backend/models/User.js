// models/User.js
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  userName: { type: String, required: true },
  email:    { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  points:   { type: Number, default: 0 },
  type:     { type: String, enum: ['free','premium'], default: 'free' },

}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
