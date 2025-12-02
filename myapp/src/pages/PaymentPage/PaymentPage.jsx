import axios from "axios";
import "./PaymentPage.css";
import { useRef } from "react";
import ToastContainer from "..//..//components/Toast/ToastContainer";

export default function PaymentPage({ plan, onClose }) {

   const toastRef = useRef();

  const handlePayment = async () => {
    const userId = localStorage.getItem("userId");

    const res = await axios.post(`http://localhost:5000/api/dashboard/subscribe/${userId}`, {
      userId,
      planName: plan.planName
    });

    if (res.data.success) {
      console.log(res.data);
      
      toastRef.current.show("Payment is done Successfully!", "success");
      
      setTimeout(() => {
            onClose();
            }, 2000);
      
    }
    else {
    
    toastRef.current.show(res.data.message, "error");

    setTimeout(() => {
            onClose();
            }, 2000);
    console.log(res.data.message);
    return;
}
  };

  return (
    <>
     <ToastContainer ref={toastRef} />
    <div className="payment-overlay">
      <div className="payment-box">
        
        <button className="close-btn" onClick={onClose}>✖</button>

        <h2>Confirm Payment</h2>
        <p>You selected: <strong>{plan.planName}</strong></p>
        <p className="amount">Amount: ₹{plan.amount}</p>

        <button className="pay-btn" onClick={handlePayment}>
          Proceed to Pay
        </button>
      </div>
    </div>
    </>
  );
}
