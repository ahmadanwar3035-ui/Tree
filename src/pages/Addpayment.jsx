import React from "react";
import Avator from "../Component/PostPage/avator";
import visa from "../images/Visa.png";
import masrtercard from "../images/MasterCard.png";
import { useNavigate } from "react-router-dom";

function Addpayment() {
  const navigate = useNavigate();

  const handleRedirect = (path) => {
    navigate(path);
  };

  const saveCard = () => { 
    localStorage.setItem("card", "yes");
    navigate("/payment");
  };

  return (
    <>
      <Avator />

      <div className="custom-container2">
        <h1 className="add-payment">Add a Payment Method</h1>
        <p className="add-para-payament">
          You will not be charged until you review this order on the next page.
        </p>
        <h1 className="payment-method">New payment method</h1>

        <div className="master-card-main">
          <div>
            <h1 className="master-card">Credit card</h1>
            <p className="master-para">Add a credit card</p>
          </div>
          <div className="img-trash">
            <img className="img-visa" src={visa} />
            <img className="img-visa" src={masrtercard} />
          </div>
        </div>

        <p className="requried-payment">
          Required to continue with your purchase
        </p>

        <div className="btn-container">
          <button className="btn btn-back" onClick={() => handleRedirect("/payment")}>
            Back
          </button>
          <button className="btn btn-continue" onClick={saveCard}>
            Continue
          </button>
        </div>
      </div>
    </>
  );
}

export default Addpayment;
