import React, { useState } from "react";
import { testimonialsData,TestimonialCard } from "../Testimonials/Testimonials";
import './TestimonialSlider.css'  

const TestimonialsSlider: React.FC = () => {
  const [index, setIndex] = useState(0);

  const visibleCards = 3;

  const next = () => {
    setIndex((prev) =>
      prev + visibleCards >= testimonialsData.length
        ? 0
        : prev + visibleCards
    );
  };

  const prev = () => {
    setIndex((prev) =>
      prev - visibleCards < 0
        ? Math.max(testimonialsData.length - visibleCards, 0)
        : prev - visibleCards
    );
  };

  return (
    <div className="container">
      
      <button className="badge">Their Happy Words 🤗</button>

      <h2 >
        Our Testimonials
      </h2>

      <p className="desc">
        Our testimonials are heartfelt reflections of the nurturing
        environment we provide.
      </p>
      

      <div className="slider">
        <button onClick={prev} className="nav left">
          ←
        </button>

        <div className="cards-test">
          {testimonialsData
            .slice(index, index + visibleCards)
            .map((item) => (
              <TestimonialCard key={item.id} item={item} />
            ))}
        </div>

        <button onClick={next} className="nav right">
          →
        </button>
      </div>
    </div>
  );
};

export default TestimonialsSlider;