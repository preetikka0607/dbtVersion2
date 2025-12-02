import { useEffect } from "react";;
import "./Toast.css";

const Toast = ({ message, type = "success", onClose, duration = 5000 }) => {
  useEffect(() => {
    const timer = setTimeout(() => onClose(), duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const isSuccess = type === "success";

  return (
    <div
      className="toast-box"
      style={{
        borderLeft: `6px solid ${
          isSuccess ? "rgb(34,197,94)" : "rgb(239,68,68)"
        }`,
      }}
    >
      {/* ICON */}
      <div className="toast-icon">
        {isSuccess ? (
          <span className="success-icon">✔</span>
        ) : (
          <span className="error-icon">✖</span>
        )}
      </div>

      {/* MESSAGE */}
      <div className="toast-content">
        <p className="toast-title" style={{ color: "rgb(20,184,166)" }}>
          {isSuccess ? "Success" : "Error"}
        </p>
        <p className="toast-text">{message}</p>
      </div>

      {/* CLOSE BUTTON */}
      <button className="toast-close" onClick={onClose}>
        ✖
      </button>
    </div>
  );
};

export default Toast;
