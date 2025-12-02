// src/components/Habit/HabitTable.jsx

import { useState } from "react";
import axios from "axios";
import './HabitTable.css';

const HabitTable = ({ habits = [], setHabits }) => {
  const [editHabit, setEditHabit] = useState(null);

  // -------------------------------------------
  // Fetch habits from backend
  // -------------------------------------------
  const fetchHabits = async () => {
    const userId = localStorage.getItem("userId");
    const res = await axios.get(`http://localhost:5000/api/habits/user/${userId}`);
    setHabits(res.data);
  };

  // -------------------------------------------
  // DELETE habit
  // -------------------------------------------
  const handleDelete = async (habitId) => {
    if (!window.confirm("Delete habit?")) return;

    try {
      await axios.delete(`http://localhost:5000/api/habits/delete/${habitId}`);
      await fetchHabits();
    } catch (err) {
      alert("Delete failed"); 
    }
  };

  // -------------------------------------------
  // SAVE EDIT
  // -------------------------------------------
  const saveEdit = async () => {
    try {
      await axios.put(
        `http://localhost:5000/api/habits/update/${editHabit._id}`,
        editHabit
      );

      await fetchHabits();
      setEditHabit(null);
    } catch (err) {
      alert("Update failed");
    }
  };

  // -------------------------------------------
  // Frequency display
  // -------------------------------------------
  const renderFrequency = (freq) => {
    if (!freq) return "";

    switch (freq.type) {
      case "Daily":
      case "Weekdays":
      case "Weekends":
      case "MonthlyLastDay":
        return freq.type;

      case "Weekly":
        return `Weekly: ${freq.daysOfWeek
          ?.map((d) => ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][d])
          .join(", ")}`;

      case "MonthlySpecificDay":
        return `Monthly on day ${freq.dayOfMonth}`;

      case "Custom":
        return `Custom: ${freq.specificDates?.join(", ")}`;

      default:
        return freq.type;
    }
  };

  // -------------------------------------------
  // Render UI
  // -------------------------------------------
  return (
    <div className="habit-table-container" style={{ background: "#111217", padding: 12, borderRadius: 12 }}>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead style={{ background: "#151616", color: "rgb(44,144,137)" }}>
          <tr>
            <th style={{ padding: 12 }}>Habit</th>
            <th style={{ padding: 12 }}>Description</th>
            <th style={{ padding: 12 }}>Frequency</th>
            <th style={{ padding: 12, textAlign: "center" }}>Actions</th>
          </tr>
        </thead>

        <tbody>
          {habits.map((h) => (
            <tr key={h._id} style={{ borderBottom: "1px solid rgba(255,255,255,0.03)" }}>
              <td style={{ padding: 12 }}>{h.title}</td>
              <td style={{ padding: 12 }}>{h.description}</td>
              <td style={{ padding: 12 }}>{renderFrequency(h.frequency)}</td>

              <td style={{ padding: 12, textAlign: "center" }}>
                <button
                  className="habit-action-btn"
                  style={{ padding: "10px 20px", marginRight: 8 }}
                  onClick={() => setEditHabit(h)}
                >
                  Edit
                </button>

                <button
                  className="habit-action-btn"
                  style={{ background: "#ff5252" }}
                  onClick={() => handleDelete(h._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* ------------------------------------------- */}
      {/* EDIT MODAL */}
      {/* ------------------------------------------- */}
      {editHabit && (
        <div className="habit-add-modal" >
          <div className="habit-add-inner" style={{display:"flex", alignItems:"center", flexDirection:"column", gap: 10}}>
            <h3>Edit Habit</h3>

            {/* TITLE */}
            <input
              className="modal-input-habit"
              value={editHabit.title}
              onChange={(e) => setEditHabit({ ...editHabit, title: e.target.value })}
            />

            {/* DESCRIPTION */}
            <input
              className="modal-input-habit"
              value={editHabit.description}
              onChange={(e) => setEditHabit({ ...editHabit, description: e.target.value })}
            />

            {/* FREQUENCY SELECT */}
            <select
              className="modal-input"
              value={editHabit.frequency?.type}
              onChange={(e) =>
                setEditHabit({
                  ...editHabit,
                  frequency: { type: e.target.value },
                })
              }
            >
              <option value="Daily">Daily</option>
              <option value="Weekdays">Weekdays</option>
              <option value="Weekends">Weekends</option>
              <option value="Weekly">Weekly</option>
              <option value="MonthlySpecificDay">Monthly (day)</option>
              <option value="MonthlyLastDay">Monthly (last day)</option>
              <option value="Custom">Custom Dates</option>
            </select>

            {/* WEEKLY DAYS */}
            {editHabit.frequency?.type === "Weekly" && (
              <div style={{ marginTop: 5 }}>
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d, i) => (
                  <label key={i} style={{ marginRight: 8 }}>
                    <input
                      type="checkbox"
                      checked={editHabit.frequency.daysOfWeek?.includes(i)}
                      onChange={() => {
                        let list = editHabit.frequency.daysOfWeek || [];
                        if (list.includes(i)) list = list.filter((x) => x !== i);
                        else list.push(i);

                        setEditHabit({
                          ...editHabit,
                          frequency: { type: "Weekly", daysOfWeek: list },
                        });
                      }}
                    />
                    {d}
                  </label>
                ))}
              </div>
            )}

            {/* MONTHLY SPECIFIC DAY */}
            {editHabit.frequency?.type === "MonthlySpecificDay" && (
              <input
                className="modal-input-habit"
                type="number"
                min="1"
                max="31"
                value={editHabit.frequency.dayOfMonth || 1}
                onChange={(e) =>
                  setEditHabit({
                    ...editHabit,
                    frequency: { type: "MonthlySpecificDay", dayOfMonth: Number(e.target.value) },
                  })
                }
              />
            )}

            {/* CUSTOM DATES */}
            {editHabit.frequency?.type === "Custom" && (
              <div style={{ marginTop: 5 }}>
                <input
                  type="date"
                  onChange={(e) => {
                    const date = e.target.value;
                    const current = editHabit.frequency.specificDates || [];
                    if (!current.includes(date)) {
                      setEditHabit({
                        ...editHabit,
                        frequency: {
                          type: "Custom",
                          specificDates: [...current, date],
                        },
                      });
                    }
                  }}
                />

                {(editHabit.frequency.specificDates || []).map((d) => (
                  <div key={d} style={{ fontSize: 13, marginTop: 5 }}>
                    {d}
                  </div>
                ))}
              </div>
            )}

            {/* ACTION BUTTONS */}
            <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
              <button className="habit-action-btn" onClick={saveEdit}>
                Save
              </button>
              <button
                className="habit-action-btn"
                style={{ background: "#333" }}
                onClick={() => setEditHabit(null)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HabitTable;
