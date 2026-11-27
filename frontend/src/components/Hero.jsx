import React from "react";
import { ArrowRight, Leaf } from "lucide-react";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <span className="hero-tag">
          <Leaf size={16} /> Freshness Delivered Daily
        </span>

        <h1>
          Fresh Groceries,
          <br />
          <span>Happy Living.</span>
        </h1>

        <p>
          Get farm-fresh fruits, vegetables and daily
          essentials delivered straight to your doorstep.
        </p>

        <button className="shop-btn">
          Shop Now <ArrowRight size={18} />
        </button>
      </div>

      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=800"
          alt="Fresh vegetables and groceries"
        />
      </div>
    </section>
  );
}

export default Hero;