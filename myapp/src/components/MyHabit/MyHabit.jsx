import { useState, useEffect } from "react";
import axios from "axios";
import HabitTable from "../../components/HabitTable/HabitTable.jsx";
import './MyHabit.css';

const MyHabits = () => {
  const [habits, setHabits] = useState([]);
  const [showAdd, setShowAdd] = useState(false);

  useEffect(() => {
    const userId = localStorage.getItem("userId");

    axios.get(`http://localhost:5000/api/habits/user/${userId}`)
      .then(res => setHabits(res.data))
      .catch(err => console.log(err));
      
  }, []);

  const handleAdd = async (habit) => {
    try {
      const userId = localStorage.getItem("userId");

      const payload = {
        userId,
        title: habit.name,
        description: habit.desc || "",
        frequency: habit.freq
      };

      const res = await axios.post(
        "http://localhost:5000/api/habits/add",
        payload
      );

      setHabits(prev => [...prev, res.data.habit]);
      setShowAdd(false);

    } catch (err) {
      console.error(err);
      alert("Failed to create habit");
    }
  };

  return (
    <div className="myhabits-card" style={{ paddingTop: 6 }}>
      <div className="today-header" style={{ justifyContent: "space-between" }}>
        <h2>My Habits</h2>
        <button className="habit-action-btn" onClick={() => setShowAdd(true)}>
          + Add Habit
        </button>
      </div>

      <div style={{ marginTop: 18 }}>
        <HabitTable habits={habits} setHabits={setHabits} />
      </div>

      {showAdd && (
        <div className="habit-add-modal">
          <div className="habit-add-inner">
            <h3>Add New Habit</h3>
            <AddHabitForm onCancel={() => setShowAdd(false)} onAdd={handleAdd} />
          </div>
        </div>
      )}
    </div>
  );
};

const AddHabitForm = ({ onCancel, onAdd }) => {
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");

  // frequency should be an OBJECT, not a string
  const [freq, setFreq] = useState({ type: "Daily" });

  const handleFreqTypeChange = (e) => {
    setFreq({ type: e.target.value });
  };

  const submit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    onAdd({
      name,
      desc,
      freq
    });
  };

  return (
    <form onSubmit={submit} style={{ display:"flex", flexDirection:"column", gap:10, marginTop:10 }}>
      <input
        value={name}
        onChange={e=>setName(e.target.value)}
        placeholder="Habit name"
        className="modal-input-habit"
        
      />

      <input
        value={desc}
        onChange={e=>setDesc(e.target.value)}
        placeholder="Description"
        className="modal-input-habit"
      />

      <select value={freq.type} onChange={handleFreqTypeChange} className="modal-input">
        <option value="Daily">Daily</option>
        <option value="Weekdays">Weekdays</option>
        <option value="Weekends">Weekends</option>
        <option value="Weekly">Weekly</option>
        <option value="MonthlySpecificDay">Monthly (specific day)</option>
        <option value="MonthlyLastDay">Monthly (last day)</option>
        <option value="Custom">Custom Dates</option>
      </select>


      {/* WEEKLY */}
      {freq.type === "Weekly" && (
        <div>
          <label>Select Days:</label>
          {["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map((d,i)=>(
            <label key={i} style={{ marginRight:10 }}>
              <input
                type="checkbox"
                checked={freq.daysOfWeek?.includes(i)}
                onChange={()=>{
                  let updated = freq.daysOfWeek || [];
                  if(updated.includes(i)) {
                    updated = updated.filter(day => day !== i);
                  } else {
                    updated = [...updated, i];
                  }
                  setFreq({ type:"Weekly", daysOfWeek: updated });
                }}
              />
              {d}
            </label>
          ))}
        </div>
      )}

      {/* MONTHLY SPECIFIC DAY */}
      {freq.type === "MonthlySpecificDay" && (
        <div>
          <label>Day of month (1–31):</label>
          <input
            type="number"
            min="1"
            max="31"
            value={freq.dayOfMonth || 1}
            onChange={(e)=>setFreq({ type:"MonthlySpecificDay", dayOfMonth:Number(e.target.value) })}
          />
        </div>
      )}

      {/* CUSTOM */}
      {freq.type === "Custom" && (
        <div>
          <label>Select dates:</label>
          <input
            type="date"
            onChange={(e)=>{
              const date = e.target.value;
              if(!freq.specificDates?.includes(date)){
                const updated = [...(freq.specificDates || []), date];
                setFreq({ type:"Custom", specificDates: updated });
              }
            }}
          />
          <div style={{ marginTop:5 }}>
            {(freq.specificDates || []).map(d => (
              <div key={d}>{d}</div>
            ))}
          </div>
        </div>
      )}

      <div style={{display:"flex", gap:10, marginTop:6}}>
        <button type="submit" className="habit-action-btn">Add</button>
        <button type="button" onClick={onCancel} className="habit-action-btn" style={{ background: "#333" }}>
          Cancel
        </button>
      </div>
    </form>
  );
};

export default MyHabits;