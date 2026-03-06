import React, { useEffect, useState } from "react"; 
import Avator from "../Component/PostPage/avator";
import visa from "../images/Visa.png";
import trash from "../images/trash.png";
import pencil from "../images/pencil.png";
import masrtercard from "../images/MasterCard.png";
import { useNavigate } from "react-router-dom";

function Payment() {
  const navigate = useNavigate();

  const [showCard, setShowCard] = useState(false); 

  useEffect(() => {
    if (localStorage.getItem("card")) {
      setShowCard(true);
    }
  }, []);

  const handleRedirect = (path) => {
    navigate(path);
  };

  const handleDelete = () => { 
    localStorage.removeItem("card");
    setShowCard(false);
  };

  const handleEdit = () => { 
    navigate("/addpayment");
  };

  return (
    <>
      <Avator />
      <div className="custom-container2">
        <h1 className="payment-chose">Choose a Payment Method</h1>
        <p className="para-payment">
          You will not be charged until you review this order on the next page.
        </p>
        <h1 className="save-payment">Saved methods</h1>

        {showCard && (
          <div className="main-visa">
            <div>
              <img className="img-visa" src={visa} />
            </div>
            <div>
              <h1 className="visa-payment">Visa **** 3462</h1>
              <p className="visa-para">Online Shopping</p>
            </div>
            <div className="img-trash">
              <img className="trash-payment" src={trash} onClick={handleDelete} />
              <img className="trash-payment" src={pencil} onClick={handleEdit} />
            </div>
          </div>
        )}

        <h1 className="payment-method">New payment method</h1>

        <div
          className="master-card-main"
          onClick={() => {
            localStorage.setItem("card", "yes"); 
            handleRedirect("/pay");
          }}
        >
          <div>
            <h1 className="master-card">Credit card</h1>
            <p className="master-para">Add a credit card</p>
          </div>
          <div className="img-trash">
            <img className="img-visa" src={visa} />
            <img className="img-visa" src={masrtercard} />
          </div>
        </div>

        <div className="btn-container">
          <button className="btn btn-back" onClick={() => handleRedirect("/mark")}>
            Back
          </button>
          <button
            className="btn btn-continue"
            onClick={() =>
              showCard ? handleRedirect("/order") : alert("Add payment method")
            }
          >
            Continue
          </button>
        </div>
      </div>
    </>
  );
}

export default Payment;
