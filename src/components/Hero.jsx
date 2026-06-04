import React from "react";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <div className="hero-badge">🎙️ New Episodes Every Week</div>
        <h1 className="hero-title">
          Health & Wellness <span className="hero-accent">Podcast</span>
        </h1>
        <p className="hero-subtitle">
          Your go-to source for expert advice on nutrition, fitness, mental health,
          mindfulness and living your healthiest life — one episode at a time.
        </p>
        <div className="hero-cta">
          <button className="btn-primary">Explore Episodes</button>
          <button className="btn-secondary">Subscribe Free</button>
        </div>
      </div>
      <div className="hero-image">
        <div className="hero-img-wrap">
          <img
            src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=400&fit=crop"
            alt="Podcast Headphones"
            className="headphone-img"
          />
          <div className="hero-blob"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
