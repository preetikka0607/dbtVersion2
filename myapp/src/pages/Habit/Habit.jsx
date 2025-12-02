// src/pages/Habit/Habit.jsx
import { useState } from "react"; 
import "./Habit.css";
import TodayHabit from "../../components/TodayHabit/TodayHabit.jsx";
import MyHabits from "../../components/MyHabit/MyHabit.jsx";

const Habit = () => {
  const [activePanel, setActivePanel] = useState("today"); // 'today' | 'myhabits'

  return (
    <div className="habit-page">
      <div className="habit-top">
        <div
          className={`habit-panel ${activePanel === "today" ? "active" : ""}`}
          onClick={() => setActivePanel("today")}
        >
          <h3>Today's Habits</h3>
          <p className="sub">Mark the habits scheduled for today</p>
        </div>

        <div
          className={`habit-panel ${activePanel === "myhabits" ? "active" : ""}`}
          onClick={() => setActivePanel("myhabits")}
        >
          <h3>My Habits</h3>
          <p className="sub">Manage habit details & frequency</p>
        </div>
      </div>

      <div className="habit-content">
        {activePanel === "today" ? <TodayHabit /> : <MyHabits />}
      </div>
    </div>
  );
};

export default Habit;
