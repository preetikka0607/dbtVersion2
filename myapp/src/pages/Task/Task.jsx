import { useState, useEffect } from 'react';
import TaskTable from '../../components/TaskTable/TaskTable';
import './Task.css';
import AddTaskModal from '../../components/AddTaskModal/AddTaskModal';
import axios from "axios";

const Task = () => {
  const[showAddModal, setAddModal] = useState(false);
  const [tasks, setTasks] = useState([]);
  
  const handleTaskAdd = async(newTask) => {
    const newTaskId = tasks.length ? Math.max(...tasks.map(t => Number(t.taskId))) + 1 : 1;
    // tasks.length ? Math.max(...tasks.map(t => t.taskId)) : 1;

     const taskToAdd = {
      ...newTask,
      taskId: newTaskId,  // Add the unique taskId
      completed: false,  // Default value for 'completed'
    };
    // setTasks(prevTasks => [...prevTasks, taskToAdd]);
    //  console.log(taskToAdd);
    
      try {
      const userId = localStorage.getItem("userId");  // <-- GET STORED USER ID

      if (!userId) {
        alert("User not logged in!");
        return;
      }

      const res = await axios.post("http://localhost:5000/api/tasks/add", {
        userId,
        taskId:newTaskId, 
        taskName:newTask.taskName,
        taskDescription:newTask.taskDescription,
        priority:newTask.priority,
        dueDate:newTask.dueDate,
        status:newTask.status
      });

      console.log("Task Added:", res.data);
    //   setTasks(prev => [...prev, res.data]);

     
        axios.get(`http://localhost:5000/api/tasks/${userId}`)
       .then(res => setTasks(res.data))
       .catch(err => console.log(err));

       alert("Task added successfully!");
      

    } catch (err) {
      console.error(err);
      alert("Something went wrong while adding task!");
    }

  }

  useEffect(() => {
  const userId = localStorage.getItem("userId");

  axios.get(`http://localhost:5000/api/tasks/${userId}`)
       .then(res => setTasks(res.data))
       .catch(err => console.log(err));
}, []);

    return(
        <div className="taskPage">
            <div className='addTaskBtn'>
                <button className="addTask-btn " onClick={()=>setAddModal(true)}>Add Task</button>
            </div>
   
            <div className='taskTable'>
            {/* Contents of Task title */}
             <TaskTable tasks ={tasks} setTasks={setTasks}/>
              
             </div>
           {showAddModal && (
                <AddTaskModal 
                    // onSave={handleAddTask}
                    onClose={() => setAddModal(false)}
                    onAdd={handleTaskAdd}
                />
                )} 
        </div>
    )
}

export default Task;
