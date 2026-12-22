import { useParams } from 'react-router-dom'

import './Order.css'
import { getSpecificProduct } from '../queryoptions/Queries'
import OrderComponentt from '../components/OrderComponentt'


const Order = () => {
    
    const {item} = useParams()
    const ids =item ? item.split('-') : []
    const bool = ids.length === 1;
let cart = [];
  try {
    cart = JSON.parse(localStorage.getItem("Cart")) || [];
  } catch {
    cart = [];
  }

  const ProductId = Number(ids[0])
  const {data,isError,error,isPending} = getSpecificProduct(ProductId,bool)

  
 const ProductPriceSum = {
  price: cart.reduce((pehla, dosra) => pehla + Number(dosra.price)*Number(dosra.Quantity), 0)

};
  if (isError) {
    return(<p>{error}</p>)
  }
 
  if(bool){
 return(   <OrderComponentt ProductPrice={data?.Product[0]} Product={data?.Product}/>)
  } else {
   return (<>
  <OrderComponentt ProductPrice={ProductPriceSum} Product={cart}/>
   
   </>)
}
}
export default Order
