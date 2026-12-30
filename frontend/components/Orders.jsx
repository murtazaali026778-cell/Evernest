import { X, MapPin, Navigation, Clock, CheckCircle2, User } from "lucide-react";
import "./OrderDetailsCard.css";



export default function OrderDetailsCard({
  orderId,
  customerName ,
  items ,
  currency,
  address,
  locality = "not mentioned" ,
  shippingState ,
  onClose,
  onToggleStatus,
}) {

  
  const isComplete = shippingState === "complete";

  const totalItems = items.reduce((sum, item) => sum + item.Quantity, 0);
  const totalPrice = items.reduce(
    (sum, item) => sum + item.price * item.Quantity,
    0
  );

  return (
    <div className="order-card" role="region" aria-label="Order details">
      <button
        type="button"
        className="order-card__close"
        aria-label="Close order details"
        onClick={()=>onClose(orderId)}
      >
        
        <X size={18} />
      </button>

      <p className="order-card__eyebrow">
        Order {orderId} • {totalItems} {totalItems === 1 ? "item" : "items"}
      </p>


      <div className="order-card__items">
        {items.map((item) => (
          <div key={item._id ?? item.name} className="order-card__product">
            <img
              src={item.pic}
              alt={item.name}
              className="order-card__image"
            />
            <div className="order-card__product-info">
              <h3 className="order-card__title">{item.name}</h3>
              <p className="order-card__qty">Qty: {item?.Quantity}</p>
              <p className="order-card__price">
                {currency}
                {(Number(item.price) *Number( item.Quantity)).toFixed(2)}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Order Total */}
      <div className="order-card__total">
        <span>Total</span>
        <span>
          {currency}
          {totalPrice.toFixed(2)}
        </span>
      </div>

      {/* Customer & Shipping Details */}
      <div className="order-card__details">
        <div className="order-card__row">
          <span className="order-card__label">
            <User size={15} aria-hidden="true" />
            <span>Customer</span>
          </span>
          <span className="order-card__value">{customerName}</span>
        </div>
        <div className="order-card__row">
          <span className="order-card__label">
            <MapPin size={15} aria-hidden="true" />
            <span>Address</span>
          </span>
          <span className="order-card__value">{address}</span>
        </div>
        <div className="order-card__row">
          <span className="order-card__label">
            <Navigation size={15} aria-hidden="true" />
            <span>Locality</span>
          </span>
          <span className="order-card__value">{locality}</span>
        </div>
      </div>

      <button
        type="button"
        onClick={()=>onToggleStatus(orderId,shippingState)}
        className={`order-card__status-btn ${
          isComplete ? "is-complete" : "is-pending"
        }`}
      >
        {isComplete ? (
          <CheckCircle2 size={16} aria-hidden="true" />
        ) : (
          <Clock size={16} aria-hidden="true" />
        )}
        <span>Shipping: {isComplete ? "Complete" : "Pending"}</span>
      </button>
    </div>
  );
}