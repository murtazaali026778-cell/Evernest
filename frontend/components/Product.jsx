import React from 'react'
import './Product.css'

import { Link } from 'react-router-dom'
import Separator from './Separator'
const Product = ({name,price,image,id,admin}) => {
 const forwardLink = admin ? "" : `/product/${id}`
 
  
  return (
   
    <Link className='mainproduct' to={forwardLink}>
    <Separator name={name} price={price} admin={admin}image={image} id={id}/>
    </Link>
    
  )
}

export default Product
