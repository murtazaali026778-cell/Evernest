import React from 'react'
import EmptyCart from '../components/EmptyCart'
import './Cart.css'

const Cart = () => {

   let Cart = JSON.parse(localStorage.getItem('Cart'))
 if (Array.isArray(Cart) && Cart.length !== 0 ){
    return (
   <></>
    )
  }
  return (
    <>
   <EmptyCart />
   </>
  )
}

export default Cart
