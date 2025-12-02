import { motion } from "framer-motion";
import "./EditTaskModal.css";
import  { useState } from "react";

const EditTaskModal = ({ task, onClose, onUpdate }) => {
  const [form, setForm] = useState(task);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    onUpdate(form);
    onClose();
  };

  return (
    <motion.div 
      className="modal-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div 
        className="modal-container"
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <h2>Edit Task</h2>

        <label>Task Name</label>
        <input name="taskName" value={form.taskName} onChange={handleChange} />

        <label>Description</label>
        <textarea name="taskDescription" value={form.taskDescription} onChange={handleChange} />

        <label>Priority</label>
        <select name="priority" value={form.priority} onChange={handleChange}>
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>

        <label>Due Date</label>
        <input type="date" name="dueDate" value={form.dueDate} onChange={handleChange} />

        <div className="modal-btns">
          <button className="cancel-btn" onClick={onClose}>Cancel</button>
          <button className="save-btn" onClick={handleSubmit}>Save</button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default EditTaskModal;
