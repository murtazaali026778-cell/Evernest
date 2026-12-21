
import {X} from 'lucide-react'
const ProductOrder = ({Product,Quantity,Pic,Name,Price,Id}) => {
  const ProductRemove = (id) =>{
    let cart = localStorage.getItem("Cart")
    let  prsedCart = cart ? JSON.parse(cart)  :  []
    let newArray;
    if(Array.isArray(prsedCart)&& prsedCart.length !== 0) {
     newArray =  prsedCart.filter((e)=>{
        return id !== e.id
      })
    }
    localStorage.setItem('Cart',JSON.stringify(newArray))
    location.reload()
    
  } 

  
  return (
      <div className="order-main-column">
            <div className="order-card">
              <div className="order-card-header">
                <div>
                  <h2 className="order-card-title">{Name}2</h2>
                 
                </div>
               {Product !== 'cart' ? (<span className='order-received-tag'>Order Received</span>):(<button onClick={()=>{ProductRemove(Id)}}className='cross'><X size={20}/></button>)}
              </div>

              <div className="order-divider" />

              <div className="order-item-row">
                <div className="order-item-info">
                  <div className="order-img-wrapper">
                    <img
                      src={Pic}
                      alt="Crystal Time Chain Date Day Watch"
                      className="order-item-img"
                    />
                  </div>
                  <div className="order-item-details">
                    <h3 className="order-item-name">{Name}</h3>
                   
                    <p className="order-item-qty">Quantity {Quantity}</p>
                  </div>
                </div>
                <span className="order-item-price">PKR {Price}</span>
              </div>
            </div>
          </div>
  )
}

export default ProductOrder
