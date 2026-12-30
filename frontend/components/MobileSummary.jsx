import React from 'react'

const MobileSummary = ({Product}) => {

 
  
  return (
  <>
  <div className="summary-breakdown">
                               {" "}
                <div className="breakdown-row">
                                    <span>Subtotal</span>                 {" "}
                  <span>PKR {Product.price ? Product.price : "manageable"}</span>               {" "}
                </div>
                               {" "}
                <div className="breakdown-row">
                                    <span>Shipping</span>                 {" "}
                  <span>{Product.shipping}</span>               {" "}
                </div>
                               {" "}
                <div className="breakdown-subtext">Standard delivery</div>     
                       {" "}
              </div>
                           {" "}
              <div className="summary-total-row">
                                <span className="total-label">Total</span>     
                         {" "}
                <span className="total-amount">
                                    PKR{" "}
                  {Product?.price + 300}              
                   {" "}
                </span>
                             {" "}
              </div></>
  )
}

export default MobileSummary
