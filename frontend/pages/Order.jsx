import { useParams } from 'react-router-dom'
import Summary from '../components/Summary'
import './Order.css'
import { getSpecificProduct } from '../queryoptions/Queries'
import ProductOrder from '../components/ProductOrder'

const Order = () => {
  

  const {item} = useParams()
  const Product ={
    name:"Water Cooler",
    price:999,
    shipping:300,
    quantity:1,
    checkout:item
  }

  const {data} = getSpecificProduct(item)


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
          <ProductOrder />
        
         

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
