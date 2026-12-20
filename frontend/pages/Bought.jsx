import { useEffect, useState } from 'react';
import {
  Plus,
  Minus,
  ShoppingCart,
  Landmark,
  Truck,
  RotateCcw,
  MessageCircle,
  Loader,
} from 'lucide-react';


import './Bought.css';

import {  useNavigate, useParams } from 'react-router-dom';
import NotificationPro from '../components/Notification';
import { getSpecificProduct } from '../queryoptions/Queries';


const Bought = () => {
  const [Count, setCount] = useState(1);
  const [Open, setOpen] = useState(false )
  const {id} = useParams()
   const existingCart = localStorage.getItem('Cart');
  const parsed = existingCart ? JSON.parse(existingCart) : [];
  let paramLink;
 
 if (Array.isArray(parsed)&&parsed.length != 0)   paramLink = parsed.map(item =>item.id).join('-')


const { data, isError, isPending ,error} = getSpecificProduct(id);
const navigate = useNavigate()
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    });
  }, []);
const addObjectForShop = (check) => {
  let cart = [];

  
  try {
    
    
    if (Array.isArray(parsed)) cart = parsed;
  } catch (error) {
    console.error('Failed to parse cart from localStorage:', error);
  }

  
  const existingItemIndex = cart.findIndex((item) => item.id === id);

  if (existingItemIndex > -1) {
    cart[existingItemIndex].quantity += Count;
  } else {
    cart.push({  id,Quantity: Count,pic:data?.Product[0]?.pic,name:data?.Product[0]?.name, price:data?.Product[0]?.price });
  }

  localStorage.setItem('Cart', JSON.stringify(cart));

  
  if (check !== 'cart') {
    navigate(`/checkout/${id}`);
  } else {
    setOpen(true);
    setTimeout(() => {
      setOpen(false);
    }, 3000);
  }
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
     if(isPending) return <Loader />
  return (

    <div className="product-page">
      <div className="product-container">
        <div className="product-grid">
        
          <div className="product-image-column">
            <div className="product-image-wrapper">
             
             
              <img
                src={data?.Product[0]?.pic}
                alt="Skmei 2271 Dual Time Digital Steel Watch - Silver Gold"
                className="product-main-image"
              />
            </div>
          </div>

        
          <div className="product-info-column">
            <span className="product-brand">{isError? isError?.data : data?.Product[0]?.name}</span>

            <h1 className="product-title">
              {data?.Product[0]?.name}
            </h1>
              {isError && error.message}
            <div className="purchase-card">
              <div className="product-price">PKR {data?.Product[0]?.price}</div>

              <div className="stock-status">
                <span className="stock-dot"></span>
                <span>In stock</span>
                
              </div>

             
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

                <button type="button" className="add-to-cart-btn" onClick={()=>addObjectForShop('cart')}>
                  <ShoppingCart className="w-4 h-4" />
                  <span>Add to cart</span>
                </button>
              </div>

             
              
              <button type="button" onClick={()=>addObjectForShop('bk')} className="buy-now-btn">
                Buy it now
              </button>
             

             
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