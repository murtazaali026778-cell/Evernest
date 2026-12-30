import  { useState, useEffect } from 'react';
import './HeroSpotlight.css';

import forza from '../src/assets/forza.webp'
import sport from '../src/assets/sports.webp'
import Tumbler from '../src/assets/Tumbler.webp'
import { Link } from 'react-router-dom';

const slides = [
  {
    id: 1,
    tag: 'SPOTLIGHT · FORZA',
    Link:'/product/1798347725522',
    title: 'Forza Sports Water Bottle',
    description: 'FORZA – Durable matte black sports water bottle built for training, turf, and field hydration. Fast-flow cap and lightweight grip.',
    primaryBtn: 'Shop this tumbler',
    secondaryBtn: 'All HydroFlow tumblers',
    // image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=1400&q=80',
    
    image:forza,
    alt: 'Insulated stainless steel water bottle'
  },
  {
    id: 2,
    Link:'/product/1797337770651',
    tag: 'COURT READY · INSULATED',
    title: 'Matte Red Insulated Sports Bottle',
    description: 'Double-wall insulated water bottle with a carry-loop lid, built to keep your drinks cold through tennis matches, workouts, and sunny court sessions',
    primaryBtn: 'Shop Red Bottle',
    secondaryBtn: 'All ThermoPro bottles',
    // image: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=1400&q=80',
    image:sport,
    alt: 'Matte black insulated water flask'
  },
  {
    id: 3,
    Link:'/product/1797337864781',
    tag: 'EVERYDAY · INSULATED TUMBLER',
    title: 'Blush Pink Tumbler',
    description: 'Insulated tumbler with a handle and reusable straw—keeps drinks cold all day.',
    primaryBtn: 'Shop this bottle',
    secondaryBtn: 'All PureSip collection',
    image: Tumbler,
    alt: 'Minimalist glass water bottle'
  }
];


export default function HeroSpotlight() {

  const [currentIndex, setCurrentIndex] = useState(0);
  

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = slides[currentIndex];

 return (
    <section className="hero-spotlight">
      
     
      <div className="hero-image-wrapper animate-fade-in" key={`img-${currentIndex}`}>
        <img
          src={currentSlide.image}
          alt={currentSlide.alt}
          loading='eager'
          className="hero-bg-image"
        />
        <div className="hero-gradient-overlay"></div>
      </div>

     
      <div className="hero-content-container">
        <div className="hero-text-block animate-fade-in" key={`text-${currentIndex}`}>
          <div className="hero-eyebrow">
            <span className="eyebrow-line"></span>
            <span className="eyebrow-text">{currentSlide.tag}</span>
          </div>

          <h1 className="hero-title">{currentSlide.title}</h1>
          <article className="hero-description">{currentSlide.description}</article>

          <div className="hero-actions">
            <Link to={currentSlide.Link}>
            <button className="btn-primary">{currentSlide.primaryBtn}</button>
            </Link>
     
          </div>
        </div>

        <div className="hero-controls">
          <div className="hero-arrows">
            <button onClick={prevSlide} aria-label="Previous slide" className="arrow-btn">&#8249;</button>
            <button onClick={nextSlide} aria-label="Next slide" className="arrow-btn">&#8250;</button>
          </div>

          <div className="hero-indicators">
            {slides.map((slide, index) => (
              <button
                key={slide.id}
                onClick={() => setCurrentIndex(index)}
                aria-label={`Go to slide ${index + 1}`}
                className={`indicator-bar ${index === currentIndex ? 'active' : ''}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}







