// server.js 
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');  
const cors = require('cors');
const taskRoutes = require("./routes/taskRoutes");
const habitRoutes = require("./routes/habitRoutes");
const authRoutes = require('./routes/auth');
const dashRoutes = require('./routes/dashRoutes');

const app = express();
app.use(cors());               // allow requests from your frontend during dev
app.use(express.json());       // parse JSON bodies

// routes
app.use('/api/auth', authRoutes);



const PORT = process.env.PORT || 5000;
mongoose.connect(process.env.MONGO_URI, { dbName: 'riseappdb', useNewUrlParser: true, useUnifiedTopology: true })
  .then(()=> {
    console.log('MongoDB connected');
    app.listen(PORT, ()=> console.log('Server running on', PORT));
  })
  .catch(err => console.error(err)); 

app.use("/api/tasks", taskRoutes);
app.use("/api/habits", habitRoutes);
app.use("/api/dashboard", dashRoutes);

