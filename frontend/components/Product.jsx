import React from 'react'
import './Product.css'
const Product = () => {
  return (
    <div className='mainproduct'>
      <div className="wrapperProduct">
      <img src="https://images.unsplash.com/photo-1589365278144-c9e705f843ba?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="image" />
      </div>

      <div className='texts'>
        <span className='mini-txt'>
          Evernest
        </span>
       <p className='productName'>Stainless Steal Water Bottle</p>
       <p className='price'>PKR  300</p>
       
      </div>
    </div>
  )
}

export default Product
