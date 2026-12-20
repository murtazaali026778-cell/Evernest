import React from 'react'
import EmptyCart from '../components/EmptyCart'
import './Cart.css'
import ProductOrder from '../components/ProductOrder'

const Cart = () => {

   let Cart = JSON.parse(localStorage.getItem('Cart'))
 if (Array.isArray(Cart) && Cart.length !== 0 ){
    return (
   <><ProductOrder /></>
    )
  }
  return (
    <>
   <EmptyCart />
   </>
  )
}

export default Cart
