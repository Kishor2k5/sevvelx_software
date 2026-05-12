# 🧩 Component Reference Guide

## Complete Component Documentation

---

## 📋 Table of Contents
1. [HeroScene](#heroscene)
2. [Navbar](#navbar)
3. [Card](#card)
4. [ScrollAnimation](#scrollanimation)
5. [App (Main)](#app-main)
6. [Utility Functions](#utility-functions)

---

## HeroScene

**Location**: `src/components/HeroScene.jsx`

### Purpose
Main 3D cinematic hero section using Three.js with interactive animations, particles, and scroll-linked camera movement.

### Props
None (uses internal state)

### Key Features
```javascript
// 3D Objects
- 5 Floating glass panels with physics
- Central glowing orb with pulsing light
- 600+ ambient particles
- Grid floor (60x40 units)
- 2 rotating ring halos
- Multiple point lights + directional light
```

### Animation Timeline
```javascript
// Intro Animation (2.5s)
gsap.fromTo(camera.position, 
  { z: 28 }, 
  { z: 14, duration: 2.5, ease: 'power3.out' }
);

// Scroll Animation
ScrollTrigger timeline:
- Camera moves: z: 14 → z: 6
- Orb scales: 1x → 1.6x
- Particles fade: 0.7 → 0.3
- Grid visibility increases
```

### Customization
```javascript
// Change particle count (line ~120)
const particleCount = 600; // Change this

// Adjust lighting (lines 50-70)
const pointLight1 = new THREE.PointLight(0x6366f1, 60, 40);
// intensity: 60, distance: 40

// Modify panels (lines 75-110)
const panelData = [
  { pos: [-4, 1.5, 0], rot: [0.1, 0.25, 0], w: 3.2, h: 2.0 },
  // Add/modify panels here
];

// Change camera path (lines 240-250)
scrollTl
  .to(camera.position, { z: 6, y: -1.5, x: 1.5 }, 0)
  .to(orb.scale, { x: 1.6, y: 1.6, z: 1.6 }, 0);
```

### Performance Settings
```javascript
// Renderer optimization (lines 30-35)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // Max 2x
renderer.shadowMap.type = THREE.PCFSoftShadowMap; // Best quality
renderer.toneMapping = THREE.ACESFilmicToneMapping; // Cinematic
```

### Import & Usage
```jsx
import HeroScene from './components/HeroScene';

// In App.jsx
<Suspense fallback={null}>
  <HeroScene />
</Suspense>
```

---

## Navbar

**Location**: `src/components/Navbar.jsx`

### Purpose
Premium glassmorphic navigation bar with scroll detection, auto-hide, and mobile menu.

### Props
None (internal state management)

### Key Features
```javascript
- Fixed positioning
- Scroll detection
- Auto-hide on scroll idle (2.5s)
- Mobile hamburger menu
- Glass backdrop blur
- Smooth transitions (0.4s)
- Specular highlight effect
- Animated underlines on hover
```

### State Management
```javascript
const [scrolled, setScrolled] = useState(false);       // Scroll styling
const [isScrolled, setIsScrolled] = useState(false);   // Blur effect
const [navHidden, setNavHidden] = useState(false);     // Hide on idle
```

### Animation
```javascript
// Blur transition on scroll
gsap.to(nav, {
  backdropFilter: scrolled ? 'blur(20px)' : 'blur(0px)',
  backgroundColor: scrolled 
    ? 'rgba(255, 255, 255, 0.08)' 
    : 'rgba(255, 255, 255, 0)',
  duration: 0.6,
  ease: 'power2.out',
});
```

### Styling Classes
```css
.navbar                 /* Main container */
.navbar.scrolled        /* When scrolled past 50px */
.navbar-hidden         /* Auto-hide state */
.nav-link::after       /* Underline animation */
.menu-toggle           /* Mobile hamburger */
```

### Customization
```jsx
// Change auto-hide delay (line ~30)
scrollTimer.current = setTimeout(() => setNavHidden(true), 580); // ms

// Modify nav links (line ~60)
<a href="#home" className="nav-link">New Link</a>

// Change blur amount (line ~90)
backdropFilter: 'blur(20px)' // Increase for more blur
```

### Import & Usage
```jsx
import Navbar from './components/Navbar';

// In App.jsx
<Navbar />
```

---

## Card

**Location**: `src/components/Card.jsx`

### Purpose
Reusable glass card component with hover animations and scroll-triggered entrance.

### Props
```javascript
{
  title: string,              // Card title
  description: string,        // Card description
  icon: JSX.Element,         // Icon element
  delay: number              // Animation delay (0-1s)
}
```

### Example Usage
```jsx
<Card 
  title="E-Commerce Websites"
  description="End-to-end online store development..."
  icon={<ShoppingCart size={30} />}
  delay={0}
/>
```

### Features
```javascript
- Glass morphism styling
- Entrance animation on scroll
- Hover elevation effect (y: -10px)
- Scale transform on hover (1 → 1.05)
- Accent line animation on hover
- Gradient icon background
- Smooth transitions (0.4s)
```

### Animations
```javascript
// Entrance (triggered on scroll)
gsap.fromTo(cardRef, {
  opacity: 0,
  y: 50,
  scale: 0.9,
}, {
  opacity: 1,
  y: 0,
  scale: 1,
  duration: 0.8,
  delay: delay,
  ease: 'back.out'
});

// Hover state
mouseenter: y: -10, scale: 1.05
mouseleave: y: 0, scale: 1
```

### Styling
```css
.glass-card             /* Glass effect + border */
.glass-card:hover       /* Hover state */
.glass-card::before     /* Shimmer reflection */
.group-hover:*          /* Hover children states */
```

### Customization
```jsx
// Change icon size
icon={<ShoppingCart size={40} />}  // Larger icon

// Modify animation
delay={0.2}  // Delay entrance

// Adjust colors (in App.css)
.glass-card:hover {
  background: rgba(255, 255, 255, 0.1);  /* Change opacity */
}
```

---

## ScrollAnimation

**Location**: `src/components/ScrollAnimation.jsx`

### Purpose
Wrapper component for scroll-triggered animations on child elements with `.animate-in` class.

### Props
```javascript
{
  children: React.ReactNode,
  className: string    // Optional CSS classes
}
```

### Usage
```jsx
<ScrollAnimation className="services-grid">
  <div className="animate-in">Content 1</div>
  <div className="animate-in">Content 2</div>
</ScrollAnimation>
```

### Features
```javascript
- Auto-detects elements with .animate-in class
- Staggered animations (0.1s delay between)
- Scroll-triggered entrance
- Fade + slide + scale
- Cleanup on unmount
```

### Animation Config
```javascript
gsap.fromTo(
  el,
  { opacity: 0, y: 60, scale: 0.9 },
  {
    opacity: 1, y: 0, scale: 1,
    duration: 0.8,
    delay: index * 0.1,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: el,
      start: 'top center+=100',
      end: 'center center',
      scrub: 0.3,
    }
  }
);
```

---

## App (Main)

**Location**: `src/App.jsx`

### Purpose
Main application component orchestrating all sections and animations.

### Key Sections

#### 1. Imports & Setup
```javascript
- React hooks (useState, useEffect, useRef, useCallback)
- Framer Motion for animations
- GSAP with ScrollTrigger
- Lucide icons
- All components
```

#### 2. Animation Configs
```javascript
const appleEase = [0.32, 0.72, 0, 1]        // Easing curve
const springConfig = {...}                   // Spring physics
const fadeInUp = {...}                       // Framer Motion preset
const staggerContainer = {...}               // Stagger config
```

#### 3. Helper Functions

**AnimatedSection Component**
```javascript
// Wrapper with scroll detection
<AnimatedSection id="services" className="section">
  {/* Animated content */}
</AnimatedSection>
```

**HeroHeadline Component**
```javascript
// Text reveal animation
<HeroHeadline />  // Reveals: "Powering Your Business Digitally"
```

**MagneticButton Component**
```javascript
// Magnetic hover effect
<MagneticButton className="btn btn-primary">
  Click Me
</MagneticButton>
```

#### 4. State Management
```javascript
const [isMenuOpen, setIsMenuOpen] = useState(false);
const [isScrolled, setIsScrolled] = useState(false);
const [navHidden, setNavHidden] = useState(false);
const [scrollProgress, setScrollProgress] = useState(0);
const [navMouse, setNavMouse] = useState({ x: 50, y: 50 });
```

#### 5. Content Arrays

**services Array**
```javascript
const services = [
  {
    icon: <ShoppingCart size={30} />,
    title: 'E-Commerce Websites',
    desc: 'End-to-end online store development...'
  },
  // 5 more services
];
```

**techStack Array**
```javascript
const techStack = [
  {
    icon: <Monitor size={28} />,
    name: 'Frontend',
    tools: 'React, Next.js, Vue'
  },
  // 3 more categories
];
```

**projects Array**
```javascript
const projects = [
  {
    title: 'Multi-Vendor E-Commerce Platform',
    category: 'E-Commerce',
    desc: '...'
  },
  // 2 more projects
];
```

#### 6. Effects

**Scroll Tracking**
```javascript
useEffect(() => {
  // Updates isScrolled, scrollProgress, navHidden
  // Runs on scroll event
}, []);
```

**GSAP Section Animations**
```javascript
useEffect(() => {
  // Animates section headers
  // Animates glass cards with stagger
  // Animates stat counters
}, []);
```

**Mobile Menu Handling**
```javascript
useEffect(() => {
  // Closes menu on window resize > 768px
}, [isMenuOpen]);
```

#### 7. Render Structure
```
<div className="app">
  <div className="ambient-bg">           {/* Background orbs */}
  <div className="particles">            {/* Floating particles */}
  <div className="vignette-overlay">     {/* Vignette effect */}
  <nav className="navbar">               {/* Navigation */}
  <main className="app-content">
    <section id="home" className="hero"> {/* Hero section */}
    <section id="services">              {/* Services */}
    <section id="technologies">          {/* Tech stack */}
    <section id="portfolio">             {/* Projects */}
    <section id="contact">               {/* Contact form */}
    <footer>                             {/* Footer */}
</div>
```

---

## Utility Functions

### GSAP Animations (`src/utils/gsapAnimations.js`)

#### `setupScrollAnimations(camera, containerRef)`
```javascript
// Animates camera based on scroll
// Returns GSAP timeline
gsap.timeline({
  scrollTrigger: {
    trigger: containerRef,
    start: 'top top',
    end: 'bottom bottom',
    scrub: 1.5,
  }
});
```

#### `setupElementAnimations(selectors)`
```javascript
// Animates elements matching selectors
// Triggered on scroll to their position
gsap.fromTo(element, {
  opacity: 0, y: 50, scale: 0.95,
}, {
  opacity: 1, y: 0, scale: 1,
  scrollTrigger: { trigger: element, ... }
});
```

#### `setupParallaxEffect(layerElements, multiplier)`
```javascript
// Creates parallax scrolling effect
// Different layers move at different speeds
```

#### `setupHoverAnimations(selector)`
```javascript
// Adds hover event listeners
// Animates elements on mouseenter/mouseleave
```

#### `textRevealAnimation(element, options)`
```javascript
// Reveals text word-by-word
// Staggered fade + slide
```

#### `staggeredEntrance(elements, options)`
```javascript
// Entrance animation for multiple elements
// Customizable duration, stagger, easing
```

### Three.js Utilities (`src/utils/threeSetup.js`)

#### `createScene()`
Returns initialized THREE.Scene with fog

#### `createCamera(width, height)`
Returns configured PerspectiveCamera

#### `setupLighting(scene)`
Returns object with all lights:
```javascript
{
  ambientLight,
  directionalLight,
  fillLight,
  pointLight,
}
```

#### `createFloatingCube(size, position)`
Returns Mesh with gradient material

#### `createFloatingSphere(radius, position)`
Returns glowing sphere mesh

#### `createParticles(count)`
Returns THREE.Points with particle system

#### `createTorusKnot(position)`
Returns complex geometry mesh

#### `createRenderer(width, height, canvas)`
Returns optimized THREE.WebGLRenderer

#### `animateObject(object, rotationSpeed)`
Animates object rotation

#### `smoothCameraMovement(camera, target, duration)`
Animates camera to target position

#### `handleWindowResize(camera, renderer, width, height)`
Handles responsive resizing

#### `createGlowingRing(innerRadius, outerRadius, position)`
Returns ring geometry with emission

#### `disposeScene(scene)`
Cleans up all resources

---

## 🎯 Common Customizations

### Add New Service Card
```jsx
// In App.jsx, update services array
{
  icon: <YourIcon size={30} />,
  title: 'Your Service',
  desc: 'Description here'
}
```

### Change Animation Speed
```javascript
// In component or utils
duration: 0.8      // 800ms (decrease for faster)
delay: 0.1        // 100ms between items
ease: 'power3.out' // Change easing function
```

### Modify Colors
```css
/* In src/index.css :root */
--primary: #818cf8;      /* Change this */
--accent: #c084fc;       /* And this */
```

### Add New Section
```jsx
// Create src/components/NewSection.jsx
import { useEffect } from 'react';

export default function NewSection() {
  return (
    <section className="your-section">
      {/* Content */}
    </section>
  );
}

// Import in App.jsx and add to JSX
```

---

## 📚 Resources

- **React**: https://react.dev
- **Three.js**: https://threejs.org/docs
- **GSAP**: https://greensock.com/docs
- **Framer Motion**: https://framer.com/motion
- **Tailwind**: https://tailwindcss.com

---

**Complete component reference updated May 2026**
