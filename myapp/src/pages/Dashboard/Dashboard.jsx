import { useState } from "react";

import "./Dashboard.css";
import SidePanel from "../../components/SidePanel/SidePanel";

const Dashboard = () => {
  const [active, setActive] = useState("Dashboard");

  return (
    <div className="dashboard-container">
      <SidePanel active={active} setActive={setActive} />

      <div className="page-content">
        <h1>{active}</h1>
        <p>Content of the Page...</p>
      </div>
    </div>
  );
};

export default Dashboard;
