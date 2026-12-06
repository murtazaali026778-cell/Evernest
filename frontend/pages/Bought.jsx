import { useEffect, useState } from 'react';
import {
  Plus,
  Minus,
  ShoppingCart,
  Landmark,
  Truck,
  RotateCcw,
  MessageCircle,
} from 'lucide-react';
import {  Link } from 'react-router-dom';
import './Bought.css';
import { useParams } from 'react-router-dom';
import NotificationPro from '../components/Notification';


const Bought = () => {
  const [Count, setCount] = useState(1);
  const [Open, setOpen] = useState(false )

  const {id} = useParams()



  const data = {
    Name:"Premium Stewel Water Bottle",
    Price:999
  }
  
  

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    });
  }, []);
 const addCart = () => {
  // 1. Parse the JSON string from localStorage, or default to an empty array
  const existingCart = localStorage.getItem('Cart');
  const Cart = existingCart ? JSON.parse(existingCart) : [];

 
  if (Array.isArray(Cart)) {
    Cart.push({ ObjectID: id });
  }


  localStorage.setItem('Cart', JSON.stringify(Cart));

  
  setOpen(true);
  setTimeout(() => {
    setOpen(false);
  }, 3000);
};

  const trustBadges = [
    {
      id: 'cod',
      label: 'Cash on delivery',
      icon: <Landmark className="badge-icon" />,
    },
    {
      id: 'delivery',
      label: 'Nationwide delivery',
      icon: <Truck className="badge-icon" />,
    },
    {
      id: 'returns',
      label: '7-day returns',
      icon: <RotateCcw className="badge-icon" />,
    },
    {
      id: 'whatsapp',
      label: 'Help on WhatsApp',
      href: '#whatsapp',
      icon: <MessageCircle className="badge-icon" />,
    },
  ];

  return (
    <div className="product-page">
      <div className="product-container">
        <div className="product-grid">
        
          <div className="product-image-column">
            <div className="product-image-wrapper">
              <img
                src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=80"
                alt="Skmei 2271 Dual Time Digital Steel Watch - Silver Gold"
                className="product-main-image"
              />
            </div>
          </div>

        
          <div className="product-info-column">
            <span className="product-brand">SKMEI</span>

            <h1 className="product-title">
              {data.Name}
            </h1>

            <div className="purchase-card">
              <div className="product-price">PKR {data.Price}</div>

              <div className="stock-status">
                <span className="stock-dot"></span>
                <span>In stock</span>
                
              </div>

              {/* Quantity & Add to Cart Row */}
              <div className="cart-actions-row">
                <div className="quantity-selector">
                  <button
                    type="button"
                    onClick={() => setCount((prev) => (prev > 1 ? prev - 1 : 1))}
                    className="qty-btn"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="qty-value">{Count}</span>
                  <button
                    type="button"
                    onClick={() => setCount((prev) => prev + 1)}
                    className="qty-btn"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button type="button" className="add-to-cart-btn" onClick={addCart}>
                  <ShoppingCart className="w-4 h-4" />
                  <span>Add to cart</span>
                </button>
              </div>

              {/* Buy It Now Button */}
              <Link to={`/checkout/${id}`}>
              <button type="button" className="buy-now-btn">
                Buy it now
              </button>
              </Link>

              {/* Trust Badges Grid Mapped Dynamically */}
              <div className="badges-grid">
                {trustBadges.map((badge) => {
                  const Component = badge.href ? 'a' : 'div';
                  const extraProps = badge.href ? { href: badge.href } : {};
                  return (
                    <Component
                      key={badge.id}
                      {...extraProps}
                      className="badge-box"
                    >
                      {badge.icon}
                      <span>{badge.label}</span>
                    </Component>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {Open&& <NotificationPro />}
     
    </div>
  );
};

export default Bought;