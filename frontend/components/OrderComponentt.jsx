
import Summary from './Summary'
import ProductOrder from './ProductOrder'
import '../pages/Order.css'
import { useNavigate } from 'react-router-dom'

const OrderComponentt = ({ProductPrice,Product}) => {
  const Navigate = useNavigate()
  const confirm = () =>{
    localStorage.clear()
   Navigate('/thankyou')
  }
  
  return (
    <div className="order-success-wrapper">
      <div className="order-success-container">
       
        
        <div className="success-header-row">
          <div className="success-header-left">
            <div className="success-badge-title">
              <svg className="check-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span>Thank you — your order is placed</span>
            </div>
            <h1 className="success-main-title"></h1>
          
          </div>
          <div className="success-header-right desktop-only">
            <button type="button" onClick={confirm} className="continue-shopping-btn">
             Confirm
            </button>
          </div>
        </div>

        {/* Mobile Continue Shopping Button */}


        
        <div className="notice-banner">
          We have your order and the stock is held for you. Pay the courier in cash when it arrives — Click Confirm to order
        </div>

        {/* Main Content Grid */}
        <div className="order-content-grid">
          
          {/* Left Column: Order Items */}
          {Array.isArray(Product)&&Product.map((e)=>{
            return <ProductOrder Id={e.id} Name={e.name} Pic={e.pic} key={e.id} Quantity={e.quantity} Price={e.price} Product={'order'}/>
          })}
          
        
         

          {/* Right Column: Breakdown & Address */}
          <div className="order-sidebar-column">
            
            {/* Price Summary Card */}
            <div className='checkout-card sticky-summary'>
         {ProductPrice&&<Summary Product={ProductPrice}/>}
            </div>

            
        
          </div>

        </div>

      </div>
    </div>
  )
}

export default OrderComponentt
