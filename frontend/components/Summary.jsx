import '../pages/Checkout.css'

const Summary = ({Product}) => {

  return (
    
    
  <>  <div className="summary-breakdown">
              <div className="breakdown-row">
                <span>Subtotal</span>
                <span>PKR {Product.price}</span>
              </div>
              <div className="breakdown-row">
                <span>Shipping</span>
                <span>PKR 300</span>
              </div>
              <div className="breakdown-subtext">Standard delivery</div>
            </div>

            <div className="summary-total-row">
              <span className="total-label">Total</span>
              <span className="total-amount">PKR {300+Product?.price}</span>
            </div></>
  )
}

export default Summary
