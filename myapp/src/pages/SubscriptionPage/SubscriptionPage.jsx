import { useState } from "react";
import "./SubscriptionPage.css";
import PaymentPage from "../PaymentPage/PaymentPage";


const SubscriptionPage = () => {
  const [showPayment, setShowPayment] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);

  const openPayment = (planName, amount) => {
    setSelectedPlan({ planName, amount });
    setShowPayment(true);
  };

  const closePayment = () => {
    setShowPayment(false);
  };

  return (
    <div className="sub-container">
      <h1 className="sub-title">Choose Your Plan</h1>

      <div className="sub-plans">

        <div className="sub-card">
          <h2 className="sub-name">Monthly Plan</h2>
          <div class="pricing-container">
                <div class="price-details">
                    <p class="original-price">Original: <span>₹499</span></p>
                    <p class="regular-price">Offer Price: ₹299 <span style={{padding:"5px", backgroundColor:"#14b8a6", color:"white", borderRadius:"5px"}} class="discount">(30% OFF)</span></p>
                    
                </div>
                </div>

          <ul className="sub-list">
            <li>Redeem Points</li>
            <li>Ads Free</li>
            <li>Validity: 30 days</li>
          </ul>

          <button className="sub-btn" onClick={() => openPayment("Monthly", 299)}>
            Subscribe
          </button>
        </div>

        <div className="sub-card sub-popular">
          <div className="badge">POPULAR</div>
          <h2 className="sub-name">Yearly Plan</h2>
          <p className="sub-price">₹2499 / year</p>
          <p className="sub-save">Save Upto 40%</p>

          <ul className="sub-list">
            <li>Redeem Points</li>
            <li>Ads free</li>
            <li>Validity: 24 months</li>
          </ul>

          <button className="sub-btn" onClick={() => openPayment("Yearly", 2499)}>
            Subscribe
          </button>
        </div>

      </div>

      {showPayment && (
        <PaymentPage
          plan={selectedPlan}
          onClose={closePayment}
        />
      )}
    </div>
  );
};

export default SubscriptionPage;
