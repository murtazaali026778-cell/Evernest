import React from 'react';
import './AboutSection.css';

export default function AboutSection() {
  return (
    <section className="about-section">
      <div className="about-container">
        
        <div className="about-grid">
          <div className="about-content">
            <span className="about-tag">OUR STORY</span>
            <h2 className="about-title">Hydration Made Simple &amp; Built to Last</h2>
            <p className="about-text">
              We started with a clear goal: to make durable, everyday water bottles that keep your drinks at the exact temperature you want—without leaking in your bag or breaking the bank.
            </p>
            <p className="about-text">
              From double-wall insulated stainless steel tumblers to lightweight travel flasks, every bottle is BPA-free, rigorously checked for quality, and shipped straight to your doorstep across Pakistan.
            </p>
          </div>

          <div className="about-image-box">
            <img
              src='https://images.unsplash.com/photo-1622398285334-cad8e4052638?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
              alt="Insulated stainless steel water bottle"
              className="about-img"
            />
          </div>
        </div>

        <div className="about-features">
          <div className="feature-item">
            <h3>24-Hour Cold</h3>
            <p>Double-wall vacuum insulation locks in temperature all day.</p>
          </div>
          <div className="feature-item">
            <h3>100% BPA-Free</h3>
            <p>Food-grade stainless steel built for safe, daily hydration.</p>
          </div>
          <div className="feature-item">
            <h3>Fast Delivery</h3>
            <p>Cash on delivery available nationwide within 2–4 working days.</p>
          </div>
        </div>

      </div>
    </section>
  );
}