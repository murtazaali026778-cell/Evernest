
import { Link } from "react-router-dom";
import "./ThankYouCard.css";

export default function ThankYouCard() {
  return (
    <section className="ty-wrapper" aria-labelledby="ty-heading">
      <div className="ty-card">
        <div className="ty-badge" aria-hidden="true">
          <span className="ty-dot" />
        </div>

        <h1 id="ty-heading" className="ty-title">
          Thank you for shopping
        </h1>

        <p className="ty-subtitle">
          Your order is confirmed. We appreciate your support.
        </p>

        <Link to="/" className="ty-button">
          <span>Continue</span>
          <span className="ty-arrow" aria-hidden="true">
            &rarr;
          </span>
        </Link>
      </div>
    </section>
  );
}