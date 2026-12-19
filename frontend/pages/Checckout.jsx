import { useEffect } from "react";
import "./Checkout.css";
import { useNavigate, useParams } from "react-router-dom";
import Summary from "../components/Summary";
import { useState } from "react";
import EmptyCart from "../components/EmptyCart";
import { getSpecificProduct, SubmitFormData } from "../queryoptions/Queries";
import Loader from "../components/loader";

export default function Checkout() {
  const navigate = useNavigate();
  const mutation = SubmitFormData();
  const [formData, setformData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    address: "",
    area: "",
    city: "",
    postalCode: "",
    whatsappNo: 92,
  });

  const { checkout } = useParams();
  const Quantity = JSON.parse(localStorage.getItem(checkout));

  const HandleSubmit = (e) => {
    console.log("submitted");

    e.preventDefault();
    const payload = {
       Information: {
        email: formData.email,
        name: formData.first_name + " " + formData.last_name,
        address: formData.address,
        city: formData.city,
        whatsAppNumber: formData.whatsappNo,
        ...(formData.postalCode && { PostalCode: formData.postalCode }),
        ...(formData.area && { Locality: formData.area }),
      },
      id: [
        {
          Quantity,
          id: Number(checkout),
        },
      ]
     
    }
    mutation.mutate(payload,{
      onSuccess:()=>{
        navigate(`/order/${checkout}`)
      }
    });
  };

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, []);

  const { data, error, isError, isPending } = getSpecificProduct(checkout);

  const Product = {
    name: "Water Cooler",
    price: 999,
    shipping: 300,
    quantity: 1,
    checkout,
  };

  if (!checkout) {
    return <EmptyCart />;
  }
  if (isPending) {
    return <Loader />;
  }
  if (isError) {
    return <p>{error.message}</p>;
  }

  if (checkout) {
    return (
      <div className="checkout-page-wrapper">
        <div className="checkout-grid">
          <details className="mobile-summary-accordion">
            <summary className="mobile-summary-toggle">
              <span className="mobile-toggle-left">
                {console.log(Quantity, checkout)}
                <span>Order summary ({Quantity} item)</span>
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
              <span className="mobile-toggle-price">
                PKR {data?.Product[0]?.price}
              </span>
            </summary>

            <div className="mobile-summary-content">
              <div className="summary-product-row">
                <div className="summary-product-info">
                  <div className="summary-img-wrapper">
                    <img
                      src={data?.Product[0]?.pic}
                      alt="Skmei 2271 Dual Time Watch"
                      className="summary-img"
                    />
                    <span className="summary-qty-badge">1</span>
                  </div>
                  <span className="summary-product-title">
                    {data?.Product[0]?.name}
                  </span>
                </div>
                <span className="summary-product-price">{Product.price}</span>
              </div>

              <div className="summary-breakdown">
                <div className="breakdown-row">
                  <span>Subtotal</span>
                  <span>PKR {data?.Product[0]?.price}</span>
                </div>
                <div className="breakdown-row">
                  <span>Shipping</span>
                  <span>{Product.shipping}</span>
                </div>
                <div className="breakdown-subtext">Standard delivery</div>
              </div>

              <div className="summary-total-row">
                <span className="total-label">Total</span>
                <span className="total-amount">
                  PKR {data?.Product[0]?.price + Product.shipping}{" "}
                </span>
              </div>
            </div>
          </details>

          <form className="checkout-form-column" onSubmit={HandleSubmit}>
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
                  onChange={(e) => {
                    setformData((pre) => ({
                      ...pre,
                      email: e.target.value,
                    }));
                  }}
                  value={formData.email}
                  required
                />
                <p className="field-helper">
                  Your confirmation and any delivery updates go here.
                </p>
              </div>
            </section>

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
                    required
                    onChange={(e) => {
                      setformData((pre) => ({
                        ...pre,
                        first_name: e.target.value,
                      }));
                    }}
                    value={formData.first_name}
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
                    required
                    className="checkout-input"
                    onChange={(e) => {
                      setformData((pre) => ({
                        ...pre,
                        last_name: e.target.value,
                      }));
                    }}
                    value={formData.last_name}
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
                  onChange={(e) => {
                    setformData((pre) => ({
                      ...pre,
                      address: e.target.value,
                    }));
                  }}
                  value={formData.address}
                  required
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
                  onChange={(e) => {
                    setformData((pre) => ({
                      ...pre,
                      area: e.target.value,
                    }));
                  }}
                  value={formData.area}
                />
                <p className="field-helper">
                  Start typing and pick your area: the city and postal code fill
                  in for you.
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
                    onChange={(e) => {
                      setformData((pre) => ({
                        ...pre,
                        city: e.target.value,
                      }));
                    }}
                    value={formData.city}
                    required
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
                    onChange={(e) => {
                      setformData((pre) => ({
                        ...pre,
                        postalCode: e.target.value,
                      }));
                    }}
                    value={formData.postalCode}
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
                  required
                  onChange={(e) => {
                    setformData((pre) => ({
                      ...pre,
                      whatsappNo: e.target.value,
                    }));
                  }}
                  value={formData.whatsappNo}
                />
                <p className="field-helper">
                  For delivery updates and the rider. A Pakistani mobile, e.g.
                  0300 1234567 or +92 300 1234567.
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

            <section className="checkout-card">
              <h2 className="section-heading">Payment</h2>

              <div className="payment-options-list">
                <label className="option-box clickable">
                  <div className="radio-title-group align-top">
                    <input
                      type="radio"
                      name="payment"
                      required
                      value="cod"
                      defaultChecked
                      className="native-radio"
                    />
                    <div>
                      <div className="option-title">Cash on delivery</div>
                      <div className="option-description">
                        Pay the rider in cash when your order arrives. Nothing
                        is paid now — please keep the exact amount ready.
                      </div>
                    </div>
                  </div>
                </label>
              </div>
            </section>

            {/* Submit Action */}
            <div className="submit-section">
              <p className="error">{mutation.isError&&mutation.error.message}</p>
              <button type="submit" disabled={mutation.isPending} className="complete-order-btn">
                Complete order
              </button>

              <p className="submit-note">
                Placing the order holds the stock for you. You pay the rider in
                cash when it arrives; nothing is taken online.
              </p>
            </div>
          </form>
          <aside className="desktop-summary-column">
            <div className="checkout-card sticky-summary">
              <h2 className="section-heading">Your order</h2>

              <div className="summary-product-row">
                <div className="summary-product-info">
                  <div className="summary-img-wrapper">
                    <img
                      src={data?.Product[0]?.pic}
                      alt="Skmei 2271 Dual Time Watch"
                      className="summary-img"
                    />
                    <span className="summary-qty-badge">{Quantity}</span>
                  </div>
                  <span className="summary-product-title">
                    {data?.Product[0]?.name}
                  </span>
                </div>
                <span className="summary-product-price">
                  PKR {data?.Product[0]?.price}
                </span>
              </div>

              <Summary Product={data?.Product[0]} />
            </div>
          </aside>
        </div>
      </div>
    );
  }
}
