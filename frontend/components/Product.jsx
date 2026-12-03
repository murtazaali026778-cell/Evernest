import React from 'react'
import './Product.css'
import { Link } from 'react-router-dom'
const Product = ({name,price,image,id}) => {
  return (
   
    <Link className='mainproduct' to={`/product/${id}`}>
      <div className="wrapperProduct">
      <img src={image} alt="image" loading='lazy'/>
      </div>

      <div className='texts'>
        <span className='mini-txt'>
          Evernest
        </span>
       <p className='productName'>{name}</p>
       <p className='price'>PKR  {price}</p>
       
      </div>
    </Link>
    
  )
}

export default Product
