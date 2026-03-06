import React, { useEffect, useState } from "react"; // NEW
import Avator from "../Component/PostPage/avator";
import order from "../images/carr2.png";
import order2 from "../images/carr3.png";
import masrtercard from "../images/MasterCard.png";
import trash from "../images/trash.png";
import pencil from "../images/pencil.png";
import { useNavigate } from "react-router-dom";

function Confirmorder() {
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

  const deleteCard = () => { 
    localStorage.removeItem("card");
    setShowCard(false);
  };

  return (
    <>
      <Avator />
      <div className="custom-container2">
        <h1 className="confirm-order">Confirm your order</h1>
        <p className="para-oder">
          By clicking submit order, you agree to Tree’s
          <span className="span-inner"> Terms of Use</span> and{" "}
          <span className="span-inner"> Privacy Policy.</span>
        </p>

        <h1 className="purshase">Your purchase</h1>
        <p className="para-oder2">
          You're purchasing downloadable{" "}
          <span className="span-inner"> digital products</span>. You can access
          them from 'My Purchases' after payment.
        </p>

        <div className="order-flex">
          <div>
            <img className="idder-order" src={order} />
          </div>
          <div>
            <h1 className="fasfion-order">Fashion Design Project Kit</h1>
            <p className="fashion-para">Project</p>
            <p className="fashion-para2">
              Embark on your fashion design journey with our all-inclusive
              kit...
            </p>
          </div>
        </div>

        <div className="order-flex">
          <div>
            <img className="idder-order" src={order2} />
          </div>
          <div>
            <h1 className="fasfion-order">Wild West Story Starters</h1>
            <p className="fashion-para">Project</p>
            <p className="fashion-para2">
              Unleash your inner storyteller with our collection of Western...
            </p>
          </div>
        </div>

        <h1 className="payment-method">payment method</h1>

        {showCard && (
          <div className="main-visa">
            <div>
              <img className="img-visa" src={masrtercard} />
            </div>
            <div>
              <h1 className="visa-payment">Mastercard **** 3462</h1>
              <p className="visa-para">Business Expenses</p>
            </div>
            <div className="img-trash">
              <img
                className="trash-payment"
                src={trash}
                onClick={deleteCard}
                style={{ cursor: "pointer" }}
              />
              <img
                className="trash-payment"
                src={pencil}
                onClick={() => handleRedirect("/payment")}
                style={{ cursor: "pointer" }}
              />
            </div>
          </div>
        )}

        <div className="subtotal">
          <div>
            <h1 className="total-dollor">Subtotal</h1>
            <h1 className="total-dollor">Taxes</h1>
            <h1 className="total-dollor">Total</h1>
          </div>
          <div>
            <h1 className="total-dollor">$599.99</h1>
            <h1 className="total-dollor">$2.00</h1>
            <h1 className="total-dollor1">$601.00</h1>
          </div>
        </div>

        <div className="btn-container">
          <button
            className="btnn btn-back"
            onClick={() => handleRedirect("/pay")}
          >
            Back
          </button>
          <button
            className="btnn btn-continue"
            onClick={() => handleRedirect("/success")}
          >
            Confirm and pay
          </button>
        </div>
      </div>
    </>
  );
}

export default Confirmorder;
