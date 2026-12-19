import React from 'react'

const ProductOrder = () => {
  return (
      <div className="order-main-column">
            <div className="order-card">
              <div className="order-card-header">
                <div>
                  <h2 className="order-card-title">Order SF-2612-SFNJJ2</h2>
                  <p className="order-placed-date">Placed 4 December 2026</p>
                </div>
                <span className="order-received-tag">Order received</span>
              </div>

              <div className="order-divider" />

              <div className="order-item-row">
                <div className="order-item-info">
                  <div className="order-img-wrapper">
                    <img
                      src="https://via.placeholder.com/64x64/1f2937/ffffff?text=Watch"
                      alt="Crystal Time Chain Date Day Watch"
                      className="order-item-img"
                    />
                  </div>
                  <div className="order-item-details">
                    <h3 className="order-item-name">Crystal Time Chain Date Day Watch</h3>
                    <p className="order-item-variant">Two Tone Black</p>
                    <p className="order-item-qty">Quantity 1</p>
                  </div>
                </div>
                <span className="order-item-price">PKR 1,900</span>
              </div>
            </div>
          </div>
  )
}

export default ProductOrder
