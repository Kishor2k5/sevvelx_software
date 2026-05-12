import { useEffect, useState } from 'react';
import gsap from 'gsap';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      setScrolled(isScrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const nav = document.querySelector('nav');
    if (!nav) return;

    gsap.to(nav, {
      backdropFilter: scrolled ? 'blur(20px)' : 'blur(0px)',
      backgroundColor: scrolled
        ? 'rgba(255, 255, 255, 0.08)'
        : 'rgba(255, 255, 255, 0)',
      duration: 0.6,
      ease: 'power2.out',
    });
  }, [scrolled]);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offsetTop = element.offsetTop - 80; // Account for fixed navbar
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav
      className="fixed top-0 left-0 w-full z-50 transition-all duration-300"
      style={{
        backdropFilter: 'blur(0px)',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent to-accent-secondary animate-pulse" />
          <span className="text-xl font-bold gradient-text">SevvelX</span>
        </div>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8">
          <button
            onClick={() => scrollToSection('home')}
            className="text-sm text-text-dim hover:text-white transition-colors"
          >
            Home
          </button>
          <button
            onClick={() => scrollToSection('services')}
            className="text-sm text-text-dim hover:text-white transition-colors"
          >
            Services
          </button>
          <button
            onClick={() => scrollToSection('about')}
            className="text-sm text-text-dim hover:text-white transition-colors"
          >
            About Us
          </button>
          <button
            onClick={() => scrollToSection('pricing')}
            className="text-sm text-text-dim hover:text-white transition-colors"
          >
            Pricing
          </button>
          <button
            onClick={() => scrollToSection('careers')}
            className="text-sm text-text-dim hover:text-white transition-colors"
          >
            Careers
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className="text-sm text-text-dim hover:text-white transition-colors"
          >
            Contact
          </button>
        </div>

        {/* CTA Button */}
        <button className="btn btn-primary hidden-mobile">Get Started</button>
      </div>
    </nav>
  );
};

export default Navbar;
