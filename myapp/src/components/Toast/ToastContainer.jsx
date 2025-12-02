import { useState, forwardRef, useImperativeHandle } from "react";
import Toast from "./Toast.jsx";
import "./Toast.css";


const ToastContainer = forwardRef((props, ref) => {
  const [toast, setToast] = useState(null);

  useImperativeHandle(ref, () => ({
    show(message, type = "success") {
      setToast({ message, type });
    },
  }));

  return (
    <>
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </>
  );
});

export default ToastContainer;
