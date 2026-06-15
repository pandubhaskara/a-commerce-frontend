import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { banners } from '../../data/banners';
import './HeroBanner.css';

export default function HeroBanner() {
  const [current, setCurrent] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const goTo = useCallback((index: number) => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrent(index);
    setTimeout(() => setIsTransitioning(false), 600);
  }, [isTransitioning]);

  const next = useCallback(() => {
    goTo((current + 1) % banners.length);
  }, [current, goTo]);

  const prev = useCallback(() => {
    goTo((current - 1 + banners.length) % banners.length);
  }, [current, goTo]);

  // Auto-rotate
  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  const banner = banners[current];

  return (
    <section className="hero" id="hero-banner">
      {/* Background images (preloaded) */}
      {banners.map((b, i) => (
        <div
          key={b.id}
          className={`hero__bg ${i === current ? 'hero__bg--active' : ''}`}
          style={{ backgroundImage: `url(${b.image})` }}
        />
      ))}

      {/* Gradient overlay */}
      <div className="hero__overlay" style={{ background: banner.gradient }} />

      {/* Content */}
      <div className="hero__content container" key={current}>
        <div className="hero__text animate-slide-up">
          <span className="hero__tag badge badge-accent">Featured</span>
          <h1 className="hero__title">{banner.title}</h1>
          <p className="hero__subtitle">{banner.subtitle}</p>
          <Link to={banner.ctaLink} className="btn btn-primary btn-lg hero__cta">
            {banner.ctaText}
          </Link>
        </div>
      </div>

      {/* Navigation */}
      <button className="hero__arrow hero__arrow--left" onClick={prev} aria-label="Previous slide">
        <ChevronLeft size={24} />
      </button>
      <button className="hero__arrow hero__arrow--right" onClick={next} aria-label="Next slide">
        <ChevronRight size={24} />
      </button>

      {/* Dots */}
      <div className="hero__dots">
        {banners.map((_, i) => (
          <button
            key={i}
            className={`hero__dot ${i === current ? 'hero__dot--active' : ''}`}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
