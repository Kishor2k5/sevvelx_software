import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Card = ({ title, description, icon, delay = 0 }) => {
  const cardRef = useRef(null);

  useEffect(() => {
    if (!cardRef.current) return;

    // Entrance animation
    gsap.fromTo(
      cardRef.current,
      {
        opacity: 0,
        y: 50,
        scale: 0.9,
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        delay,
        ease: 'back.out',
        scrollTrigger: {
          trigger: cardRef.current,
          start: 'top center+=100',
          end: 'center center',
          scrub: 0.5,
        },
      }
    );

    // Hover animation
    cardRef.current.addEventListener('mouseenter', () => {
      gsap.to(cardRef.current, {
        y: -10,
        boxShadow: '0 20px 40px rgba(0, 217, 255, 0.2)',
        duration: 0.4,
        ease: 'power2.out',
      });
    });

    cardRef.current.addEventListener('mouseleave', () => {
      gsap.to(cardRef.current, {
        y: 0,
        boxShadow: '0 10px 20px rgba(0, 0, 0, 0.2)',
        duration: 0.4,
        ease: 'power2.out',
      });
    });
  }, [delay]);

  return (
    <div
      ref={cardRef}
      className="glass-card p-8 rounded-2xl backdrop-blur-xl hover:backdrop-blur-2xl transition-all duration-300 group cursor-pointer overflow-hidden"
    >
      {/* Background gradient on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent/0 to-accent-secondary/0 group-hover:from-accent/10 group-hover:to-accent-secondary/10 transition-all duration-300" />

      {/* Content */}
      <div className="relative z-10">
        {/* Icon */}
        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-accent to-accent-secondary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
          {icon}
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold mb-3 text-white group-hover:text-accent transition-colors duration-300">
          {title}
        </h3>

        {/* Description */}
        <p className="text-sm text-text-dim leading-relaxed group-hover:text-white transition-colors duration-300">
          {description}
        </p>

        {/* Accent line */}
        <div className="mt-4 h-1 w-0 bg-gradient-to-r from-accent to-accent-secondary group-hover:w-12 transition-all duration-500" />
      </div>
    </div>
  );
};

export default Card;
