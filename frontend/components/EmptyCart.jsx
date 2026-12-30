
import '../pages/Checkout.css'
import { Link } from 'react-router-dom'

const EmptyCart = () => {
  return (
     <div className="empty-cart-wrapper">
      <div className="empty-cart-container">
        <h2 className="empty-cart-title">There is nothing to check out</h2>
        <p className="empty-cart-subtitle">Your cart is empty.</p>
        <Link to={'/shop'}>
        <button className="empty-cart-button">Start shopping</button>
        </Link>
      </div>
    </div>
  )
}

export default EmptyCart
