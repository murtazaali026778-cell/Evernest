import { useParams } from 'react-router-dom'
import Summary from '../components/Summary'
import './Order.css'

const Order = () => {

  const {item} = useParams()
  const Product ={
    name:"Water Cooler",
    price:999,
    shipping:300,
    quantity:1,
    checkout:item
  }


  return (
   <div className="order-success-wrapper">
      <div className="order-success-container">
        
        {/* Top Header Section */}
        <div className="success-header-row">
          <div className="success-header-left">
            <div className="success-badge-title">
              <svg className="check-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span>Thank you — your order is placed</span>
            </div>
            <h1 className="success-main-title">Order SF-2612-SFNJJ2</h1>
            <p className="success-subtitle">A confirmation is on its way to hairbibi@gmail.com.</p>
          </div>
          <div className="success-header-right desktop-only">
            <button type="button" className="continue-shopping-btn">
              Continue shopping
            </button>
          </div>
        </div>

        {/* Mobile Continue Shopping Button */}
        <div className="mobile-only-btn-wrapper">
          <button type="button" className="continue-shopping-btn">
            Continue shopping
          </button>
        </div>

        {/* Info Notice Banner */}
        <div className="notice-banner">
          We have your order and the stock is held for you. Pay the courier in cash when it arrives — nothing more is needed from you here.
        </div>

        {/* Main Content Grid */}
        <div className="order-content-grid">
          
          {/* Left Column: Order Items */}
          <div className="order-main-column">
            <div className="order-card">
              <div className="order-card-header">
                <div>
                  <h2 className="order-card-title">Order SF-2612-SFNJJ2</h2>
                  <p className="order-placed-date">Placed 4 December 2026</p>
                </div>
                <span className="order-received-tag">Order received</span>
              </div>

              <div className="order-divider" />

              <div className="order-item-row">
                <div className="order-item-info">
                  <div className="order-img-wrapper">
                    <img
                      src="https://via.placeholder.com/64x64/1f2937/ffffff?text=Watch"
                      alt="Crystal Time Chain Date Day Watch"
                      className="order-item-img"
                    />
                  </div>
                  <div className="order-item-details">
                    <h3 className="order-item-name">Crystal Time Chain Date Day Watch</h3>
                    <p className="order-item-variant">Two Tone Black</p>
                    <p className="order-item-qty">Quantity 1</p>
                  </div>
                </div>
                <span className="order-item-price">PKR 1,900</span>
              </div>
            </div>
          </div>

          {/* Right Column: Breakdown & Address */}
          <div className="order-sidebar-column">
            
            {/* Price Summary Card */}
            <div className='checkout-card sticky-summary'>
            <Summary Product={Product}/>
            </div>

            {/* Delivery Address Card */}
            <div className="order-card address-card">
              <h3 className="address-section-title">Delivery address</h3>
              <div className="address-content">
                <p>Hairbibi deen Muhhammad</p>
                <p>Siddique goth</p>
                <p>Karachi</p>
                <p>74200</p>
                <p>Pakistan</p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  )
}

export default Order
