import { ArrowRight } from 'lucide-react';
import heroImage from '../assets/hero_image.png';

function Hero() {
  return (
    <section className="hero">

      <div className="hero-content">

        <span className="eyebrow">
          THE MUSE COLLECTION
        </span>

        <h1>
          Elegance in
          <br />
          every <em>detail.</em>
        </h1>

        <p>
          Discover timeless pieces that make
          every day feel special.
        </p>

        <a href="#collection" className="hero-button">
          Explore collection
          <ArrowRight size={19} />
        </a>

      </div>

      <div className="hero-visual">
        <img
          src={heroImage}
          alt="Muse fashion and jewellery editorial"
        />
      </div>

      <span className="hero-edition">
        THE EDIT — 01
      </span>

    </section>
  );
}

export default Hero;