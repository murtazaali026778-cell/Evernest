
import { useNavigate } from "react-router-dom";
import "./CheckoutBar.css";

export default function CheckoutBar({
  go,
  subtotal
}) {

  console.log(
  subtotal);
  
  const navigate = useNavigate()
  let currency = "PKR"
  const formattedSubtotal = Number(subtotal).toFixed(2);

  return (
    <div
      className="checkout-bar"
      role="region"
      aria-label="Checkout summary"
    >
      <div className="checkout-summary">
     
        <span className="checkout-subtotal">
          {currency}
          {formattedSubtotal}
        </span>
      </div>

      <button
        type="button"
        className="checkout-btn"
       onClick={go}

      >
        Go to Checkout
      </button>
    </div>
  );
}