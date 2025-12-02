import { useState } from "react";
import { Outlet } from "react-router-dom";

import "./MainLayout.css";
import SidePanel from "../components/SidePanel/SidePanel";

const MainLayout = () => {
  const [active, setActive] = useState("Dashboard");

  return (
    <div className="mainLayout-container">
      <SidePanel active={active} setActive={setActive} />

      <div className="page-content">
        {/* <h1>{active}</h1> */}
        <Outlet />
       
      </div>
    </div>
  );
};

export default MainLayout;
