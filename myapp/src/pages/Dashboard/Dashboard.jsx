// import { useState, useEffect } from "react";
// import { Outlet } from "react-router-dom";
// import axios from "axios";
// import coin from ".//..//..//assets/coin.png";

// import "./Dashboard.css";
// import SidePanel from "../../components/SidePanel/SidePanel";

// const Dashboard = () => {

//   const [userName, setUserName] = useState("");
//   const [points, setPoints] = useState(0);
//   const [dueTodayTasks, setDueTodayTasks] = useState([]);
//   const [overdueTasks, setOverdueTasks] = useState([]);

//   useEffect(() => {
//     const userId = localStorage.getItem("userId");

//     if (!userId) {
    
//       return;
//     }
//     axios
//       .get(`http://localhost:5000/api/dashboard/user/${userId}`)
//       .then((response) => {
//         setUserName(response.data.userName);
//         setPoints(response.data.points);
//       })
//       .catch((err) => {
        
//         console.error(err);
//       });
       
//        axios
//       .get(`http://localhost:5000/api/dashboard/task/${userId}`)
//       .then((res) => {
//         setDueTodayTasks(res.data.dueTodayTasks);
//         setOverdueTasks(res.data.overdueTasks);
//       })
//       .catch((err) => {
//         console.error(err);
        
//       });

//   }, []);

  


//   return (
//     <div className="db-container">
//      <div className="user-info-container">
//   <div>
//   <p className="welcome-text">Hi {userName}!!</p>
//   <p>Welcome to Dashboard</p>
//   </div>
//   <div className="points-wrapper">
//     <div className="points-rectangle-animation"></div>

//     <div className="points-box">
//       <img
//         src={coin}
//         alt="coin"
//         className="coin-img"
//       />
//       <p className="points-text">{points}</p>
//     </div>
//   </div>
// </div>

        
//         <div className="widgets">

//         {/* Widget 1: Tasks Due Today */}
//         <div className="widget">
//           <h2>Tasks Due Today</h2>
//           <table>
//             <thead>
//               <tr>
//                 <th>Task Name</th>
//                 <th>Priority</th>
//               </tr>
//             </thead>
//             <tbody>
//               {dueTodayTasks.length === 0 ? (
//                 <tr>
//                   <td colSpan="2">No tasks due today</td>
//                 </tr>
//               ) : (
//                 dueTodayTasks.map((task) => (
//                   <tr key={task._id}>
//                     <td>{task.taskName}</td>
//                     <td>{task.priority}</td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>

//         {/* Widget 2: Overdue Tasks */}
//         <div className="widget">
//           <h2>Overdue Tasks</h2>
//           <table>
//             <thead>
//               <tr>
//                 <th>Task Name</th>
//                 <th>Due Date</th>
//               </tr>
//             </thead>
//             <tbody>
//               {overdueTasks.length === 0 ? (
//                 <tr>
//                   <td colSpan="2">No overdue tasks</td>
//                 </tr>
//               ) : (
//                 overdueTasks.map((task) => (
//                   <tr key={task._id}>
//                     <td>{task.taskName}</td>
//                     <td>{new Date(task.dueDate).toLocaleDateString()}</td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>

//         {/* Placeholder widgets 3,4,5 */}
//         <div className="widget">
//           <h2>Widget 3</h2>
//         </div>
//         <div className="widget">
//           <h2>Widget 4</h2>
//         </div>
//         <div className="widget">
//           <h2>Widget 5</h2>
//         </div>

//       </div>
//     </div>
//   );
// };

// export default Dashboard;

import { useState, useEffect } from "react";
import axios from "axios";
import coin from "../../assets/coin.png";
import "./Dashboard.css";
import DailyPointsChart from "../../components/DailyPointChart/DailyPointChart";
import WeeklySummChart from "../../components/WeeklySummChart/WeeklySummChart";
import { FaTasks, FaChartPie, FaBolt, FaCalendarCheck, FaClock, FaMedal, FaArrowUp, FaChartBar, FaChartLine } from "react-icons/fa";
import bronze from "../../assets/bronze.png";
import silverImg from "../../assets/silver.png";
import goldImg from "../../assets/gold.png";
// import platinumImg from "../../assets/platinum.png";
// import diamondImg from "../../assets/diamond.png";



const Dashboard = () => {
  const [userName, setUserName] = useState("");
  const [points, setPoints] = useState(0);
  const [dueTodayTasks, setDueTodayTasks] = useState([]);
  const [overdueTasks, setOverdueTasks] = useState([]);
  const [todayHabitsNotCompleted, setTodayHabitsNotCompleted] = useState([]);
  const [priorityTable, setPriorityTable] = useState([]);
  const [priorityCounts, setPriorityCounts] = useState({});
const [dailyPoints, setDailyPoints] = useState([]);
const [weeklyPoints, setWeeklyPoints] = useState([]);
const [badges, setBadges] = useState([]);


  const [activeTab, setActiveTab] = useState(0); // 0 = Tasks, 1 = Stats

  useEffect(() => {
    const userId = localStorage.getItem("userId");
    if (!userId) return;

    axios.get(`http://localhost:5000/api/dashboard/user/${userId}`)
      .then((response) => {
        setUserName(response.data.userName);
        setPoints(response.data.points);
      })
      .catch(console.error);

    axios.get(`http://localhost:5000/api/dashboard/task/${userId}`)
      .then((res) => {
        setDueTodayTasks(res.data.dueTodayTasks);
        setOverdueTasks(res.data.overdueTasks);
      })
      .catch(console.error);

     axios
    .get(`http://localhost:5000/api/habits/today-not-completed/${userId}`)
    .then(res => setTodayHabitsNotCompleted(res.data.habits))
    .catch(console.error);
    
    axios.get(`http://localhost:5000/api/dashboard/priority/${userId}`)
    .then(res => {
      setPriorityCounts(res.data.priorityCounts);
      setPriorityTable(res.data.priorityTable);
    })
    .catch(console.error);

     axios.get(`http://localhost:5000/api/dashboard/daily-points/${userId}`)
    .then(res => setDailyPoints(res.data))
    .catch(console.error);

     axios.get(`http://localhost:5000/api/dashboard/weekly-points/${userId}`)
    .then((res) => setWeeklyPoints(res.data))
    .catch(console.error);

      axios.get(`http://localhost:5000/api/dashboard/badges/${userId}`)
    .then(res => {
    console.log("Badges API Response:", res.data);   // <-- PRINT THE RESPONSE HERE
    setBadges(res.data);
  })
    .catch(err => console.error(err));

  }, []);

  return (
    <div className="db-container">

      {/* USER INFO */}
      <div className="user-info-container">
        <div>
          <p className="welcome-text" style={{marginBottom:"10px", margin:"5px"}}>Hi {userName}!!</p>
          <p style={{margin:"0px"}}>Welcome to Dashboard</p>
        </div>

        <div className="points-wrapper">
          <div className="points-rectangle-animation"></div>
          <div className="points-box">
            <img src={coin} alt="coin" className="coin-img" />
            <p className="points-text">{points}</p>
          </div>
        </div>
      </div>

      {/* ------------ NAV TABS --------------- */}
      <div className="tab-container">
        <button
          className={`tab-btn ${activeTab === 0 ? "active" : ""}`}
          onClick={() => setActiveTab(0)}
        >
          <FaTasks size={20} className="widget-icon" /> Task Widgets
        </button>

        <button
          className={`tab-btn ${activeTab === 1 ? "active" : ""}`}
          onClick={() => setActiveTab(1)}
        >
          <FaChartPie size={20} className="widget-icon" /> Stats Widgets
        </button>
      </div>

      {/* ------------ SLIDER WRAPPER --------------- */}
      <div className="slider-wrapper">
        <div className="slider" style={{ transform: `translateX(-${activeTab * 50}%)` }}>

          {/* ---------- SECTION 1 (4 widgets) ---------- */}
          <div className="section">

            <div className="widget">
               <div className="widget-head-container">
              <div className="widget-icon-wrapper-Calendar">
                <FaCalendarCheck className="widget-icon-Calendar" />
              </div> 
              <h2>Tasks Due Today</h2>
              </div>
              <table>
                <thead>
                  <tr>
                    <th>Task Name</th>
                    <th>Priority</th>
                  </tr>
                </thead>
                <tbody>
                  {dueTodayTasks.length === 0 ? (
                    <tr><td colSpan="2">No tasks due today</td></tr>
                  ) : (
                    dueTodayTasks.map((task) => (
                      <tr key={task._id}>
                        <td>{task.taskName}</td>
                        <td>{task.priority}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            <div className="widget">
              <div className="widget-head-container">
              <div className="widget-icon-wrapper-Clock">
                <FaClock className="widget-icon-Clock" />
              </div> 
              <h2>Overdue Tasks</h2>
              </div>
              <table>
                <thead>
                  <tr>
                    <th>Task Name</th>
                    <th>Due Date</th>
                  </tr>
                </thead>
                <tbody>
                  {overdueTasks.length === 0 ? (
                    <tr><td colSpan="2">No overdue tasks</td></tr>
                  ) : (
                    overdueTasks.map((task) => (
                      <tr key={task._id}>
                        <td>{task.taskName}</td>
                        <td>{new Date(task.dueDate).toLocaleDateString()}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            <div className="widget"><div className="widget-head-container">
              <div className="widget-icon-wrapper-ArrowUp">
                <FaArrowUp className="widget-icon-ArrowUp" />
              </div> 
              <h2>Task By Priority</h2>
              </div>
            <table>
                <thead>
                  <tr>
                    <th>Priority</th>
                    <th>Count</th>
                  </tr>
                </thead>

                <tbody>
                  {priorityTable.map((row) => (
                    <tr key={row.priority}>
                      <td>{row.priority}</td>
                      <td>{row.count}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="widget">
              <div className="widget-head-container">
              <div className="widget-icon-wrapper-ChartLine">
                <FaBolt className="widget-icon-ChartLine" />
              </div> 
              <h2>Habit Due Today</h2>
              </div>
                  {todayHabitsNotCompleted.length === 0 ? (
                  <p>All habits completed 🎉</p>
                ) : (
                  <ul>
                    {todayHabitsNotCompleted.map(h => (
                      <li key={h.habitId}>{h.title}</li>
                    ))}
                  </ul>
                    )}
            </div>
          </div>

          {/* ---------- SECTION 2 (3 widgets) ---------- */}
          <div className="section">

            <div className="widget" >
              <div className="widget-head-container">
              <div className="widget-icon-wrapper-Medal">
                <FaMedal className="widget-icon-Medal" />
              </div> 
              <h2>Badges Earned</h2>
              </div>
              <div className="badges-container">
                    {badges.map(b => {
                      const badgeImages = {
                          Bronze: bronze,
                          Silver: silverImg,
                          Gold: goldImg,
                          // Platinum: platinumImg,
                          // Diamond: diamondImg,
                        };


                      const badgeName = b.badgeId.name;
                      const badgeImg = badgeImages[badgeName];

                      return (
                        <div className="badge-card" key={b._id}>
                          <img
                            src={badgeImg}
                            alt="badge"
                            className="badge-img"
                          />
                          {/* <h4>{b.badgeId.name}</h4> */}
                        </div>
                      );
                    })}
                  </div>

            </div>
            <div className="widget" >
              <div className="widget-head-container">
              <div className="widget-icon-wrapper-ChartLine">
                <FaChartLine className="widget-icon-ChartLine" />
              </div> 
              <h2>Daily Points Chart</h2>
              </div>
               <DailyPointsChart data={dailyPoints} />
            </div>
            <div className="widget">
            <div className="widget-head-container">
              <div className="widget-icon-wrapper-ChartBar">
                <FaChartBar className="widget-icon-ChartBar" />
              </div> 
              <h2>Weekly Summary Chart</h2>
              </div>
              <WeeklySummChart data={weeklyPoints} />
             </div>   
          </div>

        </div>
      </div>
    </div>
  );
};

export default Dashboard;
