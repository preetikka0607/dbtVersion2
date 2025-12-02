import "./SidePanel.css";
import logoRT from "..//..//assets/logoRT.png";
import { FaHome, FaTasks, FaHeart, FaGift, FaCrown } from "react-icons/fa";
import Dashboard from "../../pages/Dashboard/Dashboard";
import Task from "../../pages/Task/Task";
import { useNavigate, useLocation } from "react-router-dom";

const menuItems = [
  { name: "Dashboard", icon: <FaHome />, path: "/dashboard" },
  { name: "Task", icon: <FaTasks />, path: "/task" },
  { name: "Habit", icon: <FaHeart />, path: "/habit" },
  { name: "Redeem Points", icon: <FaGift />, path: "/redeem" },
  { name: "Subscription", icon: <FaCrown />, path: "/subscription" },
];

const SidePanel = ({ active, setActive }) => {
    const navigate = useNavigate();
     const location = useLocation();

   const handleClick = (route) => {
    // console.log("clicked");
    // console.log("path"+ page);
    // console.log("route"+ route);
    // setActive(page);
    navigate("/app"+route);
  };
  return (
    <div className="side-panel">
      <div className="SPlogo-section">
        <img src={logoRT} className="SPlogo-img" alt="logo" />
        <h3>RiseTracker</h3>
      </div>

      <ul className="menu-list">
        {/* {menuItems.map((item) => (
          <li
            key={item.name}
            className={active === item.name ? "active" : ""}
            onClick={() => handleClick(item.name, item.path)}
          >
            <>
            <span className="SPicon">{item.icon}</span>
            <span className="SPtext">{item.name}</span>
            </>
            
          </li>
        ))} */}
        {menuItems.map((item) => {
        const isActive = location.pathname === "/app" + item.path;

        return (
          <li
            key={item.name}
            className={isActive ? "active" : ""}
            onClick={() => handleClick(item.path)}
          >
            <span className="SPicon">{item.icon}</span>
            <span className="SPtext">{item.name}</span>
          </li>
        );
      })}
      </ul>
    </div>
  );
};

export default SidePanel;
