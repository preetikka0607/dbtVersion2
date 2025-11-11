import React, { useEffect } from "react";
import "./AuthPopUp.css";

const AuthPopUp = ({ message, type = "error", onClose }) => {

  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000); // auto hide after 3s

    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={`auth-popup ${type}`}>
      <p>{message}</p>
    </div>
  );
};

export default AuthPopUp;
