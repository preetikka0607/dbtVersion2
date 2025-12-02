import { motion } from "framer-motion";
import "./AddTaskModal.css";
import  { useState } from "react";

const AddTaskModal = ({ onClose, onAdd }) => {
  
    const [newTask, setNewTask] = useState({
    taskName: '',
    taskDescription: '',
    priority: 'High',
    dueDate: '',
    status: 'Pending',
    subtasks: [],
  });

  const handleSubmitAdd = (e) => {

    e.preventDefault();
    // console.log(e);
  

    onAdd(newTask);
    onClose();
    
    
  };



  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewTask(prevState => ({
      ...prevState,
      [name]: value,
    }));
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
        <form  onSubmit={(e)=>handleSubmitAdd(e)} className="addTaskForm">
        <label>Task Name</label>
        <input name="taskName" required onChange={handleInputChange} />

        <label>Description</label>
        <textarea name="taskDescription" required onChange={handleInputChange} />

        <label>Priority</label>
        <select name="priority" onChange={handleInputChange}>
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>

        <label>Due Date</label>
        <input type="date" required name="dueDate" onChange={handleInputChange}/>

        <div className="modal-btns">
          <button className="cancel-btn" onClick={onClose}
          onClose={() => setShowEditModal(false)}
        //   onUpdate={handleTaskUpdate}
          >Cancel</button>

          <button className="save-btn" type="submit">Save</button>
          
        </div>
        </form>
      </motion.div>
    </motion.div>
  );
};

export default AddTaskModal;
