# 🎬 SevvelX Software - Cinematic Web Experience

A premium, futuristic cinematic website built with React, Vite, Three.js, GSAP, and ScrollTrigger. Featuring Apple-style glassmorphism, smooth 3D animations, and scroll-based cinematic transitions.

## ✨ Features

### 1. **Hero Section**
- Fullscreen 3D cinematic scene with Three.js
- Realistic lighting and shadowing system
- Smooth camera zoom-in intro animation
- Floating glass panels with depth effects
- Ambient particle system
- Scroll-triggered camera movement

### 2. **Scroll-Based Animations**
- GSAP ScrollTrigger for smooth timeline control
- Camera movement controlled by scroll
- Object scale and opacity transitions
- Parallax depth effects
- Smooth easing and inertia

### 3. **Premium UI/UX**
- Glassmorphism navbar with backdrop blur
- Liquid glass reflection effects (iOS 26 style)
- Vignette overlay that intensifies with scroll
- Dynamic lighting and glow effects
- Smooth hover animations with magnetic buttons
- Glass-morphic cards with shimmer effects

### 4. **Performance Optimized**
- requestAnimationFrame for smooth rendering
- Optimized Three.js scene management
- Lazy-loaded assets
- Capped pixel ratio (max 2x for performance)
- Mobile-responsive design

### 5. **Advanced Effects**
- Motion blur simulation
- Soft shadow rendering
- Ambient particle effects
- Dynamic reflections and refractions
- Scroll-linked cinematic transitions
- Text reveal animations
- Staggered entrance effects

## 🛠️ Tech Stack

- **Frontend Framework**: React 19.2.5 with Vite 8.0.10
- **3D Graphics**: Three.js 0.184.0 with React Three Fiber
- **Animations**: GSAP 3.15.0 + ScrollTrigger
- **UI Framework**: Tailwind CSS
- **Icons**: Lucide React 1.14.0
- **Motion**: Framer Motion 12.38.0

## 📁 Project Structure

```
d:\sevvelx/
├── src/
│   ├── components/
│   │   ├── HeroScene.jsx          # Three.js 3D scene with particles
│   │   ├── Navbar.jsx              # Glassmorphic navigation bar
│   │   ├── Card.jsx                # Reusable glass card component
│   │   └── ScrollAnimation.jsx      # Scroll trigger wrapper
│   ├── utils/
│   │   ├── gsapAnimations.js       # GSAP timeline & animation utilities
│   │   └── threeSetup.js           # Three.js scene initialization
│   ├── App.jsx                      # Main application component
│   ├── App.css                      # Application styling
│   ├── index.css                    # Global styles + Tailwind
│   └── main.jsx                     # Entry point
├── public/
│   ├── fonts/                       # Custom font files
│   └── images/                      # Image assets
├── package.json                     # Dependencies & scripts
├── tailwind.config.js               # Tailwind configuration
├── postcss.config.js                # PostCSS configuration
├── vite.config.js                   # Vite configuration
└── README.md                        # This file
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

```bash
cd d:\sevvelx
npm install
```

### Development

```bash
npm run dev
```

The development server will start at `http://localhost:5174`

### Production Build

```bash
npm run build
```

Generates optimized production bundle in `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

### Linting

```bash
npm run lint
```

## 📋 Key Components & Features

### HeroScene Component (`src/components/HeroScene.jsx`)
The main 3D scene featuring:
- Multiple floating glass panels with physics-based animation
- Central glowing orb with pulsing light
- Ambient particle system (600+ particles)
- Grid floor with custom lighting
- Ring halos with rotation animations
- Mouse parallax effect
- Scroll-linked camera path with GSAP ScrollTrigger

**Key Three.js Features:**
- Advanced material system (MeshPhysicalMaterial)
- Directional and point lights with shadows
- Edge detection on panels
- Fog for depth perception
- Texture generation with canvas

### Navbar Component (`src/components/Navbar.jsx`)
Premium navigation featuring:
- Glassmorphic design with backdrop blur
- Dynamic styling on scroll
- Smooth transitions
- Mobile-responsive menu
- Brand logo with gradient text
- Navigation links with underline animation

### App Component (`src/App.jsx`)
Main application with sections:
1. **Hero**: Fullscreen 3D scene with CTA buttons
2. **Services**: 6 service cards showcasing offerings
3. **Tech Stack**: Technology categories with tools
4. **Projects**: Featured portfolio projects
5. **Contact**: Contact form with glassmorphic card
6. **Footer**: Company info and social links

### GSAP Animations (`src/utils/gsapAnimations.js`)
Pre-built animation utilities:
- `setupScrollAnimations()` - Camera movement tied to scroll
- `setupElementAnimations()` - Element fade/scale on scroll
- `setupParallaxEffect()` - Multi-layer parallax
- `setupHoverAnimations()` - Hover interactions
- `textRevealAnimation()` - Staggered text reveals
- `staggeredEntrance()` - Element entrance animations
- `setupScrollFade()` - Fade effects during scroll

### Three.js Utilities (`src/utils/threeSetup.js`)
Scene setup functions:
- `createScene()` - Initialize scene with fog
- `createCamera()` - Perspective camera setup
- `setupLighting()` - Multi-light system
- `createFloatingCube()` - Gradient-textured cube
- `createFloatingSphere()` - Glowing sphere
- `createParticles()` - Ambient particle system
- `createTorusKnot()` - Complex geometry
- `createRenderer()` - Optimized renderer
- `createGlowingRing()` - Emissive ring mesh

## 🎨 Styling System

### Color Palette (CSS Variables in `:root`)
- Primary: `#818cf8` (Indigo)
- Accent: `#c084fc` (Purple)
- Background: `#08080f` (Deep Black)
- Text: `#f1f5f9` (Off-white)
- Text Dim: `#94a3b8` (Slate)

### Tailwind Custom Config
```javascript
colors: {
  'dark': '#0a0a0a',
  'dark-light': '#1a1a2e',
  'accent': '#00d9ff',
  'accent-secondary': '#ff006e',
}
```

### Glass Morphism Classes
- `.glass-card` - Main glass effect
- `.glass-dark` - Dark glass variant
- `.btn-primary` - Animated gradient button
- `.btn-outline` - Outlined glass button

## 🎬 Animation System

### Scroll-Based Timeline
```javascript
const tl = gsap.timeline({
  scrollTrigger: {
    trigger: element,
    start: 'top top',
    end: 'bottom bottom',
    scrub: 1.5, // smooth scrubbing
  }
});
```

### Hover Effects
- Magnetic button attraction
- Card elevation (y: -10px)
- Glow intensification
- Scale transforms

### Entrance Animations
- Blur-in effects
- Y-axis slide-up
- Scale-in from 0.9
- Staggered delays

## 📱 Responsive Design

### Breakpoints
- `2xl`: 1536px+ (Desktop)
- `xl`: 1280px+ (Large Desktop)
- `lg`: 1024px+ (Tablet)
- `md`: 768px+ (Small Tablet)
- `sm`: 640px+ (Large Mobile)
- `xs`: 0-640px (Mobile)

### Mobile Optimizations
- Hamburger menu at 768px
- Reduced animation complexity on mobile
- Touch-friendly button sizes
- Responsive typography with `clamp()`
- Mobile-first CSS approach

## ⚡ Performance Tips

1. **Lazy Loading**: HeroScene uses `React.lazy()` and `Suspense`
2. **Optimized Renderer**: Capped pixel ratio at 2x
3. **GPU Acceleration**: Uses `will-change` CSS property
4. **Efficient Animations**: GSAP tweens are killed on cleanup
5. **Image Optimization**: Use modern formats (WebP, AVIF)
6. **Bundle Splitting**: Component-level code splitting

## 🔧 Customization

### Change Color Scheme
Edit `:root` variables in `src/index.css`:
```css
:root {
  --primary: #your-color;
  --accent: #your-color;
}
```

### Modify Animation Speed
Adjust GSAP timelines in components:
```javascript
gsap.to(element, {
  duration: 1, // Change duration
  ease: 'power3.out', // Change easing
})
```

### Add New Sections
1. Create component in `src/components/`
2. Import in `src/App.jsx`
3. Add to JSX in App function
4. Style with Tailwind + custom CSS

### Customize 3D Scene
Edit `src/components/HeroScene.jsx`:
- Change lighting colors/intensity
- Add/remove objects
- Modify particle count
- Adjust camera movement

## 🌐 Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS 14+, Android 9+)

## ⚙️ Build Configuration

### Vite Config (`vite.config.js`)
- React plugin enabled
- Hot module replacement (HMR)
- Optimized build output

### Tailwind Config (`tailwind.config.js`)
- Custom colors extended
- Custom animations added
- Backdrop blur variants
- Box shadow utilities

### PostCSS Config (`postcss.config.js`)
- Tailwind CSS processing
- Autoprefixer for vendor prefixes

## 📚 Dependencies

### Core
- react@19.2.5
- react-dom@19.2.5
- vite@8.0.10

### 3D & Animation
- three@0.184.0
- @react-three/fiber@9.6.1
- @react-three/drei@10.7.7
- gsap@3.15.0
- framer-motion@12.38.0

### Styling
- tailwindcss (dev)
- postcss (dev)
- autoprefixer (dev)

### UI
- lucide-react@1.14.0

## 🎯 Best Practices

1. **Component Organization**: Keep components small and focused
2. **Animation Performance**: Use GSAP for complex timelines
3. **CSS Structure**: Leverage Tailwind first, custom CSS for unique styles
4. **Responsive Design**: Mobile-first approach
5. **Accessibility**: Semantic HTML, proper color contrast
6. **Performance**: Monitor bundle size, lazy load resources

## 🐛 Troubleshooting

### Dev Server Not Starting
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Three.js Not Rendering
- Check browser console for errors
- Verify WebGL support
- Ensure camera position is correct
- Check light intensity values

### Animations Stuttering
- Reduce particle count in HeroScene
- Lower animation complexity on mobile
- Check performance in DevTools

### Styling Issues
- Clear browser cache
- Run `npm run build` to test production
- Check Tailwind content paths in config

## 📖 Resources

- [React Documentation](https://react.dev)
- [Three.js Documentation](https://threejs.org/docs)
- [GSAP ScrollTrigger](https://greensock.com/scrolltrigger)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion)
- [Vite Guide](https://vitejs.dev/guide)

## 📄 License

This project is part of sevvelx software portfolio. All rights reserved.

## 🤝 Support

For issues, questions, or feature requests, please contact:
- Email: hello@sevvelx.io
- Website: sevvelx.io

---

**Made with ❤️ by SevvelX Software**
