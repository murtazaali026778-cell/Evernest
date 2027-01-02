import { useParams } from 'react-router-dom'

import './Order.css'
import { getSpecificProduct } from '../queryoptions/Queries'
import OrderComponentt from '../components/OrderComponentt'
import Loader from '../components/loader'
import { useEffect } from 'react'


const Order = () => {
   useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    });
  }, []);
    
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
  const {data,isError,isPending,error} = getSpecificProduct(ProductId,bool)

  
 const ProductPriceSum = {
  price: cart.reduce((pehla, dosra) => pehla + Number(dosra.price)*Number(dosra.Quantity), 0)

};
  if (isError) {
    return(<p>{error.message}</p>)
  }
 
  if(bool){
 return( 
  <>
  {isPending && <Loader />}
    <OrderComponentt ProductPrice={data?.Product[0]} Product={data?.Product}/>
    </>
  )
  } else {
   return (<>
     {isPending && <Loader />}
  <OrderComponentt ProductPrice={ProductPriceSum} Product={cart}/>
   
   </>)
}
}
export default Order
