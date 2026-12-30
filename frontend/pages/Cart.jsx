
import EmptyCart from "../components/EmptyCart";
import "./Cart.css";
import '../pages/Order.css'
import Bar from "../components/Bar";
import ProductOrder from "../components/ProductOrder";

import { useNavigate } from "react-router-dom";

const Cart = () => {


  const navigate = useNavigate()
  let Cart = JSON.parse(localStorage.getItem("Cart"));
   let subtotalArray
   let  ids
  
  if (Array.isArray(Cart)) {
      subtotalArray = Cart.map(e => e.price)
     
      
        ids = Cart.map(e => e.id).join('-')
  }
 
  let subtotall

 
 if (Array.isArray(subtotalArray)&&subtotalArray.length >=1)  subtotall = subtotalArray.reduce((pehla,dosra)=>pehla+dosra)
  const fn = () =>{
    navigate(`/checkout/${ids}`)
    
  
    
    
  }
  
  if (Array.isArray(Cart) && Cart.length !== 0) {
    return (
      <div className="mainPage">
        {Cart.map((e)=>{
        return(  <ProductOrder Product="cart" key={e.id} Id={e.id} Name={e.name} Price={e.price} Pic={e.pic} Quantity={e.Quantity} />
)        })}
        
        <Bar subtotal={subtotall} go={fn}/>
      </div>
    );
  }
   return (
    <>
      <EmptyCart />
    </>
  );
 
};

  

export default Cart;
