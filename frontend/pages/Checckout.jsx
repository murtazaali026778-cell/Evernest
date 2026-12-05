
import { useEffect } from 'react';
import './Checkout.css';
import { Link, useParams } from 'react-router-dom';
import Summary from '../components/Summary';

export default function Checkout() {

  useEffect(()=>{
    window.scrollTo({
      top:0,
      left:0,
      behavior:'instant'
    })
  },[])

  const {checkout} = useParams()
  const Product ={
    name:"Water Cooler",
    price:999,
    shipping:300,
    quantity:1,
    checkout
  }
 
  if(!checkout) {
    return (
    <div className="empty-cart-wrapper">
      <div className="empty-cart-container">
        <h2 className="empty-cart-title">There is nothing to check out</h2>
        <p className="empty-cart-subtitle">Your cart is empty.</p>
        <button className="empty-cart-button">Start shopping</button>
      </div>
    </div>
  );
}

if(checkout){
  return (
    <div className="checkout-page-wrapper">
      <div className="checkout-grid">
        {/* Mobile Order Summary Accordion */}
        <details className="mobile-summary-accordion">
          <summary className="mobile-summary-toggle">
            <span className="mobile-toggle-left">
              <span>Order summary ({Product.quantity} item)</span>
              <svg
                className="chevron-icon"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </span>
            <span className="mobile-toggle-price">PKR {Product.price}</span>
          </summary>

          <div className="mobile-summary-content">
            <div className="summary-product-row">
              <div className="summary-product-info">
                <div className="summary-img-wrapper">
                  <img
                    src="https://via.placeholder.com/64x64/1f2937/ffffff?text=Watch"
                    alt="Skmei 2271 Dual Time Watch"
                    className="summary-img"
                  />
                  <span className="summary-qty-badge">1</span>
                </div>
                <span className="summary-product-title">{Product.name}</span>
              </div>
              <span className="summary-product-price">{Product.price }</span>
            </div>

          

            <div className="summary-breakdown">
              <div className="breakdown-row">
                <span>Subtotal</span>
                <span>PKR {Product.price}</span>
              </div>
              <div className="breakdown-row">
                <span>Shipping</span>
                <span>{Product.shipping}</span>
              </div>
              <div className="breakdown-subtext">Standard delivery</div>
            </div>

            <div className="summary-total-row">
              <span className="total-label">Total</span>
              <span className="total-amount">PKR {Product.price+Product.shipping} </span>
            </div>
          </div>
        </details>

        {/* Left Column: Checkout Form */}
        <form className="checkout-form-column">
          {/* Contact Section */}
          <section className="checkout-card">
            <h2 className="section-heading">Contact</h2>
            <div className="form-group">
              <label className="field-label" htmlFor="email">
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                className="checkout-input"
              />
              <p className="field-helper">
                Your confirmation and any delivery updates go here.
              </p>
            </div>
          </section>

          {/* Delivery Section */}
          <section className="checkout-card">
            <h2 className="section-heading">Delivery</h2>
            <p className="section-subtext">We deliver all across Pakistan.</p>

            <div className="form-row-two">
              <div className="form-group">
                <label className="field-label" htmlFor="firstName">
                  First name
                </label>
                <input
                  id="firstName"
                  name="firstName"
                  type="text"
                  className="checkout-input"
                />
              </div>
              <div className="form-group">
                <label className="field-label" htmlFor="lastName">
                  Last name
                </label>
                <input
                  id="lastName"
                  name="lastName"
                  type="text"
                  className="checkout-input"
                />
              </div>
            </div>

            <div className="form-group">
              <label className="field-label" htmlFor="address">
                Address
              </label>
              <input
                id="address"
                name="address"
                type="text"
                placeholder="House / flat number, street"
                className="checkout-input"
              />
            </div>

            <div className="form-group">
              <label className="field-label" htmlFor="area">
                Area / locality (optional)
              </label>
              <input
                id="area"
                name="area"
                type="text"
                placeholder="e.g. Gulshan-e-Iqbal Block 5, DHA Phase 6"
                className="checkout-input"
              />
              <p className="field-helper">
                Start typing and pick your area: the city and postal code fill in for you.
              </p>
            </div>

            <div className="form-row-two">
              <div className="form-group">
                <label className="field-label" htmlFor="city">
                  City
                </label>
                <input
                  id="city"
                  name="city"
                  type="text"
                  className="checkout-input"
                />
              </div>
              <div className="form-group">
                <label className="field-label" htmlFor="postalCode">
                  Postal code (optional)
                </label>
                <input
                  id="postalCode"
                  name="postalCode"
                  type="text"
                  className="checkout-input"
                />
                <p className="field-helper">Five digits, e.g. 75300.</p>
              </div>
            </div>

            <div className="form-group">
              <label className="field-label" htmlFor="whatsapp">
                WhatsApp number
              </label>
              <input
                id="whatsapp"
                name="whatsapp"
                type="tel"
                placeholder="03XX XXXXXXX"
                className="checkout-input"
              />
              <p className="field-helper">
                For delivery updates and the rider. A Pakistani mobile, e.g. 0300 1234567 or +92 300 1234567.
              </p>
            </div>
          </section>

          {/* Shipping Method Section */}
          <section className="checkout-card">
            <h2 className="section-heading">Shipping method</h2>
            <div className="option-box selected">
              <div className="option-header">
                <div className="radio-title-group">
                  <input
                    type="radio"
                    name="shipping"
                    defaultChecked
                    className="native-radio"
                  />
                  <div>
                    <div className="option-title">Standard delivery</div>
                    <div className="option-subtitle">2–4 working days</div>
                  </div>
                </div>
                <span className="option-price">PKR 300</span>
              </div>
            </div>
          </section>

          {/* Payment Section */}
          <section className="checkout-card">
            <h2 className="section-heading">Payment</h2>

            <div className="payment-options-list">
              <label className="option-box clickable">
                <div className="radio-title-group align-top">
                  <input
                    type="radio"
                    name="payment"
                    value="cod"
                    defaultChecked
                    className="native-radio"
                  />
                  <div>
                    <div className="option-title">Cash on delivery</div>
                    <div className="option-description">
                      Pay the rider in cash when your order arrives. Nothing is paid now — please keep the exact amount ready.
                    </div>
                  </div>
                </div>
              </label>

             
            </div>
          </section>

          {/* Submit Action */}
          <div className="submit-section">
            <Link  to={`/order/${Product.checkout}`}>
              <button type="button" className="complete-order-btn">Complete order</button>
            </Link>
            <p className="submit-note">
              Placing the order holds the stock for you. You pay the rider in cash when it arrives; nothing is taken online.
            </p>
          </div>
        </form>

        {/* Right Column: Sticky Desktop Order Summary */}
        <aside className="desktop-summary-column">
          <div className="checkout-card sticky-summary">
            <h2 className="section-heading">Your order</h2>

            <div className="summary-product-row">
              <div className="summary-product-info">
                <div className="summary-img-wrapper">
                  <img
                    src="https://via.placeholder.com/64x64/1f2937/ffffff?text=Watch"
                    alt="Skmei 2271 Dual Time Watch"
                    className="summary-img"
                  />
                  <span className="summary-qty-badge">{Product.quantity}</span>
                </div>
                <span className="summary-product-title">{Product.name}</span>
              </div>
              <span className="summary-product-price">PKR {Product.price}</span>
            </div>

           

            {/* <div className="summary-breakdown">
              <div className="breakdown-row">
                <span>Subtotal</span>
                <span>PKR {Product.price}</span>
              </div>
              <div className="breakdown-row">
                <span>Shipping</span>
                <span>PKR {Product.shipping}</span>
              </div>
              <div className="breakdown-subtext">Standard delivery</div>
            </div>

            <div className="summary-total-row">
              <span className="total-label">Total</span>
              <span className="total-amount">PKR {Product.shipping+Product.price}</span>
            </div> */}
            <Summary Product={Product} />
          </div>
        </aside>
        
      </div>
    </div>
  );
}
}





