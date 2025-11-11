import "./SidePanel.css";
import logoRT from "..//..//assets/logoRT.png";
import { FaHome, FaTasks, FaHeart, FaGift, FaCrown } from "react-icons/fa";

const menuItems = [
  { name: "Dashboard", icon: <FaHome /> },
  { name: "Task", icon: <FaTasks /> },
  { name: "Habit", icon: <FaHeart /> },
  { name: "Redeem Points", icon: <FaGift /> },
  { name: "Subscription", icon: <FaCrown /> }
];

const SidePanel = ({ active, setActive }) => {
  return (
    <div className="side-panel">
      <div className="SPlogo-section">
        <img src={logoRT} className="SPlogo-img" alt="logo" />
        <h3>RiseTracker</h3>
      </div>

      <ul className="menu-list">
        {menuItems.map((item) => (
          <li
            key={item.name}
            className={active === item.name ? "active" : ""}
            onClick={() => setActive(item.name)}
          >
            <>
            <span className="SPicon">{item.icon}</span>
            <span className="SPtext">{item.name}</span>
            </>
            
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SidePanel;
