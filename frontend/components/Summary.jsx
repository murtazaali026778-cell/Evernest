import React from 'react'

const Summary = ({Product}) => {
  return (
  <>  <div className="summary-breakdown">
              <div className="breakdown-row">
                <span>Subtotal</span>
                <span>PKR {Product.price}</span>
              </div>
              <div className="breakdown-row">
                <span>Shipping</span>
                <span>PKR {Product.shipping}</span>
              </div>
              <div className="breakdown-subtext">Standard delivery</div>
            </div>

            <div className="summary-total-row">
              <span className="total-label">Total</span>
              <span className="total-amount">PKR {Product.shipping+Product.price}</span>
            </div></>
  )
}

export default Summary
