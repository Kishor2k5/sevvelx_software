import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Set up scroll-triggered camera movement
 */
export const setupScrollAnimations = (camera, containerRef) => {
  if (!containerRef) return;

  // Create a timeline that will be controlled by scroll
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: containerRef,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1.5, // smooth scrubbing
      markers: false,
    },
  });

  // Camera zoom animation
  tl.to(
    camera.position,
    {
      z: 5,
      duration: 10,
    },
    0
  );

  // Camera pan animation
  tl.to(
    camera,
    {
      z: 2.5,
      duration: 10,
    },
    0
  );

  return tl;
};

/**
 * Animate elements into view on scroll
 */
export const setupElementAnimations = (selectors) => {
  selectors.forEach((selector) => {
    gsap.utils.toArray(selector).forEach((element) => {
      gsap.fromTo(
        element,
        {
          opacity: 0,
          y: 50,
          scale: 0.95,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: element,
            start: 'top center+=100',
            end: 'center center',
            scrub: 0.5,
            markers: false,
          },
        }
      );
    });
  });
};

/**
 * Create parallax effect with multiple layers
 */
export const setupParallaxEffect = (layerElements, multiplier = 0.5) => {
  layerElements.forEach((element, index) => {
    const depth = (index + 1) * multiplier;

    gsap.to(element, {
      y: (index) => index * 100,
      scrollTrigger: {
        trigger: element,
        start: 'top center',
        end: 'bottom center',
        scrub: 1,
        markers: false,
      },
      ease: 'none',
    });
  });
};

/**
 * Create smooth hover animations
 */
export const setupHoverAnimations = (selector) => {
  const elements = gsap.utils.toArray(selector);

  elements.forEach((el) => {
    el.addEventListener('mouseenter', () => {
      gsap.to(el, {
        y: -10,
        scale: 1.05,
        duration: 0.4,
        ease: 'power2.out',
      });
    });

    el.addEventListener('mouseleave', () => {
      gsap.to(el, {
        y: 0,
        scale: 1,
        duration: 0.4,
        ease: 'power2.out',
      });
    });
  });
};

/**
 * Text reveal animation
 */
export const textRevealAnimation = (element, options = {}) => {
  const defaults = {
    duration: 0.8,
    stagger: 0.05,
    ease: 'power2.out',
  };

  const config = { ...defaults, ...options };

  const words = element.querySelectorAll('span');

  gsap.fromTo(
    words,
    {
      opacity: 0,
      y: 20,
    },
    {
      opacity: 1,
      y: 0,
      duration: config.duration,
      stagger: config.stagger,
      ease: config.ease,
    }
  );
};

/**
 * Create a staggered entrance animation
 */
export const staggeredEntrance = (elements, options = {}) => {
  const defaults = {
    duration: 0.6,
    stagger: 0.1,
    ease: 'back.out',
  };

  const config = { ...defaults, ...options };

  gsap.fromTo(
    elements,
    {
      opacity: 0,
      y: 30,
      scale: 0.95,
    },
    {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: config.duration,
      stagger: config.stagger,
      ease: config.ease,
    }
  );
};

/**
 * Create morphing animations
 */
export const setupMorphingAnimation = (element) => {
  gsap.to(element, {
    duration: 4,
    repeat: -1,
    yoyo: true,
    borderRadius: '0% 100% 100% 0% / 0% 0% 100% 100%',
    ease: 'sine.inOut',
  });
};

/**
 * Scroll-linked fade effect
 */
export const setupScrollFade = (element, direction = 'down') => {
  const multiplier = direction === 'down' ? -1 : 1;

  gsap.to(element, {
    opacity: 0,
    y: multiplier * 100,
    scrollTrigger: {
      trigger: element,
      start: 'top center',
      end: 'bottom center',
      scrub: 1,
      markers: false,
    },
  });
};

/**
 * Refresh ScrollTrigger calculations
 */
export const refreshScrollTrigger = () => {
  ScrollTrigger.refresh();
};

/**
 * Kill all animations
 */
export const killAllAnimations = () => {
  gsap.killTweensOf('*');
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
};
