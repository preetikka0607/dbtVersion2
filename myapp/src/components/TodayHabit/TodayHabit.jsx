// src/components/Habit/TodayHabit.jsx
import React, { useState, useEffect } from "react";
import "./TodayHabit.css"; // optional; we'll keep styling in Habit.css by default
import axios from "axios";
 


const TodayHabit = () => {
  
  const [todayHabits, setTodayHabits] = useState([]);

  useEffect(() => {
  const fetchTodayHabits = async () => {
    try {
      const userId = localStorage.getItem("userId");

      const res = await axios.get(`http://localhost:5000/api/habits/today/${userId}`);

      // 🟢 Store habits in React state
      setTodayHabits(res.data.habits);

    } catch (err) {
      console.log("Error fetching habits", err.response?.data);
    }
  };

  fetchTodayHabits();
}, []);


  const toggleHabit = async (h_id, done) => {
    console.log(h_id);
    try {
      const userId = localStorage.getItem("userId");

      const res = await axios.put(
        `http://localhost:5000/api/habits/toggle/${h_id}/${userId}`,
        { done }
      );

      setTodayHabits(prev =>
      prev.map(h =>
        h._id === h_id ? { ...h, done: res.data.done } : h
      )
    );

      localStorage.setItem("points", res.data.points);

    } catch (err) {
      console.log("ERROR:", err.response?.data);
      alert("Failed to update habit");
    }
  };

  return (
    <div className="today-habit-card">
      <div className="today-header1">
        <h2>Today's Habits</h2>
        {/* <button className="habit-action-btn">View History</button> */}
      </div>
      {/* {todayHabits.length === 0 && <p>No habits scheduled today.</p>} */}
      <div className="today-list" style={{ marginTop: 14 }}>
        {  console.log(todayHabits)}
        {todayHabits.map(h => (
          <div key={h._id} className="today-item" style={{
            display: "flex", alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
            padding: "12px 14px",
            borderRadius: 10,
            background: h.done ? "rgba(44,144,137,0.08)" : "rgba(255,255,255,0.02)",
            marginBottom: 10,
          }}>
            <div style={{display:"flex", alignItems:"center", gap:12}}>
              <input
                type="checkbox"
                checked={h.done}
                onChange={() => toggleHabit(h._id, !h.done)}
                style={{width:20, height:20, accentColor:"rgb(44,144,137)"}}
              />
              <div>
                <div style={{fontWeight:600}}>{h.title}</div>
                {/* optional small meta */}
                <div style={{fontSize:12, color:"#98a2a6"}}>Habit • Today</div>
              </div>
            </div>

            <div style={{color: h.done ? "rgb(44,144,137)" : "#9aa0a6", fontWeight:700}}>
              {h.done ? "Done" : "Pending"}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TodayHabit;
