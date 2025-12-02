import  { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./TaskTable.css";
import EditTaskModal from "../EditTaskModal/EditTaskModal";
import { FaEdit } from "react-icons/fa";
import { RiDeleteBin6Line } from "react-icons/ri";
import axios from "axios"; 

const TaskTable = ({tasks, setTasks}) => {
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [openRow, setOpenRow] = useState(null);



const handleTaskUpdate = async(updatedTask) => {
  // setTasks(prev =>
  //   prev.map(t => t.taskId === updatedTask.taskId ? updatedTask : t)
  // );
  
  try {
    const res = await axios.put(
      `http://localhost:5000/api/tasks/update/${updatedTask.taskId}`,
      updatedTask
    );

      setTasks(prev =>
      prev.map(t =>
        t.taskId === updatedTask.taskId ? res.data.task : t
      )
    );

    alert("Task updated!");
  } catch (err) {
    console.error(err);
    alert("Failed to update task!");
  }
};
const handleDelete = async(taskId) => {
  // setTasks(prev => prev.filter(t => t.taskId !== taskId));
    try {
    const userId = localStorage.getItem("userId");

    const res = await axios.delete(
      `http://localhost:5000/api/tasks/delete/${taskId}/${userId}`,
      { data: { userId } }     // axios requires data for DELETE
    );

    // Update UI
    setTasks(prev => prev.filter(t => t.taskId !== taskId));

    alert("Task deleted!");
    
  } catch (err) {
    console.error(err);
    alert("Failed to delete task!");
  }
};

const handleCheck = async (taskId) => {
  try {
    const userId = localStorage.getItem("userId");

    const res = await axios.put(
      `http://localhost:5000/api/tasks/complete/${taskId}/${userId}/toggleC`,
      { userId }
    );


    setTasks(prev =>
      prev.map(t => (t.taskId === taskId ? res.data.task : t))
    );

    alert("Task status updated successfully");

    localStorage.setItem("points", res.data.points);

  } catch (err) {
    alert(err.response?.data?.message || "Error updating task");
  }
};



  const toggleSubtaskStatus = async(taskId, subId) => {
     const userId = localStorage.getItem("userId");

  try {
    const res = await axios.put(
      `http://localhost:5000/api/tasks/${taskId}/subtasks/${subId}/toggle`,
      { userId }
    );
    
    // Update UI using returned task data
    setTasks((prev) =>
      prev.map((t) => (t.taskId === taskId ? res.data.task : t))
    );
  } catch (err) {
    console.error(err);
    alert("Failed to update subtask status");
  }
  };

const handleSubtaskAdd = async(taskId, desc) => {
  try {
    const task = tasks.find(t => t.taskId === taskId);
    const subIndex = task.subtasks ? task.subtasks.length + 1 : 1;

    const subtask = {
      subId: `${taskId}.${subIndex}`,
      desc,
      done: false
    };

   
    const res = await axios.post(
      `http://localhost:5000/api/tasks/${taskId}/subtasks/add`,
      subtask
    );

    const updatedTask = res.data.task;

    
    setTasks(prev =>
      prev.map(t => t.taskId === taskId ? updatedTask : t)
    );
    console.log("Subtask added sucessfully");

  } catch (err) {
    console.error(err);
    alert("Failed to add subtask!");
  }
};


  return (
    <motion.div
      className="task-table-container"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="table-title">My Tasks</h2>

      <div className="table-wrapper">
        <table className="task-table">
          <thead>
            <tr>
              <th>✔</th>
              <th>Task ID</th>
              <th>Task Name</th>
              <th>Description</th>
              <th>Priority</th>
              <th>Due Date</th>
              <th>Subtasks</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {tasks.map((task) => (
              <>
                <motion.tr
                  key={task.taskId}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: task.taskId * 0.1 }}
                  className={task.completed ? "completed-row" : ""}
                >
                  <td>
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => handleCheck(task.taskId)}
                      className="checkbox"
                    />
                  </td>
                  <td>{task.taskId}</td>
                  <td>{task.taskName}</td>
                  <td>{task.taskDescription}</td>
                  <td>
                    <span className={`priority ${task.priority}`}>
                      {task.priority}
                    </span>
                  </td>
                  <td>{task.dueDate}</td>
                  <td>
                    {task.subtasks && task.subtasks.length > 0 ? (
                      <button
                        className="expand-btn"
                        onClick={() =>
                          setOpenRow(openRow === task.taskId ? null : task.taskId)
                        }
                      >
                        {openRow === task.taskId ? "Hide" : "View"}
                      </button>
                    ) : (
                      <button
                        className="expand-btn"
                        onClick={() => {
                          // Create empty subtask array if missing
                          setTasks(prev =>
                            prev.map(t =>
                              t.taskId === task.taskId
                                ? { ...t, subtasks: [] }
                                : t
                            )
                          );
                          // Open the row
                          setOpenRow(task.taskId);
                        }}
                      >
                        Add +
                      </button>
                    )}
                  </td>
                  <td className={task.completed ? "status-done" : "status-pending"}>
                    {task.status}
                  </td>
                  <td className="action-buttons">
                          <FaEdit className="edit-icon" onClick={() => { setSelectedTask(task); setShowEditModal(true); }} />
                          <RiDeleteBin6Line className="delete-icon" onClick={() => handleDelete(task.taskId)} />
                  </td>

                </motion.tr>

                {/* Expandable Subtask Section */}
                <AnimatePresence>
                  {openRow === task.taskId && task.subtasks && (
                    <motion.tr
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="subtask-row"
                    >
                      <td colSpan="8">
                        <div className="subtask-container">
                          <table className="subtask-table">
                            <thead>
                              <tr>
                                <th>Subtask ID</th>
                                <th>Description</th>
                                <th>Status</th>
                              </tr>
                            </thead>
                            <tbody>
                              {task.subtasks.map((sub) => (
                                <tr key={sub.subId}>
                                  <td>{sub.subId}</td>
                                  <td>{sub.desc}</td>
                                  <td>
                                    <input
                                      className="subCheckbox"
                                      type="checkbox"
                                      checked={sub.done}
                                      onChange={() =>
                                        toggleSubtaskStatus(task.taskId, sub.subId)
                                      }
                                    />
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>

                          <input
                            type="text"
                            className="add-subtask-input"
                            placeholder="Add new subtask..."
                            onKeyDown={(e) => {
                              if (e.key === "Enter" && e.target.value.trim()) {
                                handleSubtaskAdd(task.taskId, e.target.value);
                                e.target.value = "";
                              }
                            }}
                          />
                        </div>
                      </td>
                    </motion.tr>
                  )}
                </AnimatePresence>
              </>
            ))}
          </tbody>
        </table>
      </div>
      {showEditModal && (
        <EditTaskModal 
          task={selectedTask} 
          onClose={() => setShowEditModal(false)}
          onUpdate={handleTaskUpdate}
        />
)}

    </motion.div>
  );
};

export default TaskTable;
