# Quick Start Guide - SevvelX Software

## 🚀 Get Up and Running in 5 Minutes

### 1. **Start Development Server**
```bash
npm run dev
```
Visit: `http://localhost:5174`

### 2. **Project Features at a Glance**

#### 🎬 **Hero Section (Fullscreen)**
- 3D cinematic scene with floating objects
- 600+ ambient particles
- Glass panels with depth effects
- Scroll-triggered camera movement
- Smooth zoom-in introduction

#### 🧭 **Navigation Bar**
- Glassmorphic design
- Auto-hides when scrolling stops
- Mobile hamburger menu
- Smooth scroll links

#### 🎨 **Services Section**
- 6 animated service cards
- Hover elevation effects
- Glass morphism styling
- Icon badges

#### 🛠️ **Tech Stack Section**
- 4 technology categories
- Gradient icons
- Responsive grid

#### 🎯 **Projects Portfolio**
- Featured case studies
- Project thumbnails
- Category tags
- Call-to-action links

#### 📧 **Contact Section**
- Glass card form
- Email & location display
- Newsletter signup
- Responsive layout

#### 🔗 **Footer**
- Company info
- Social links
- Newsletter signup
- Quick links

### 3. **Key Files to Know**

| File | Purpose |
|------|---------|
| `src/App.jsx` | Main application component |
| `src/components/HeroScene.jsx` | 3D Three.js scene |
| `src/components/Navbar.jsx` | Navigation bar |
| `src/utils/gsapAnimations.js` | Animation utilities |
| `src/utils/threeSetup.js` | Three.js helpers |
| `src/App.css` | Application styling |
| `tailwind.config.js` | Tailwind customization |

### 4. **Common Tasks**

#### Change Colors
Edit `src/index.css` `:root` section:
```css
:root {
  --primary: #818cf8; /* Change this */
  --accent: #c084fc;  /* And this */
}
```

#### Add a New Section
1. Create component: `src/components/MySection.jsx`
2. Import in `src/App.jsx`
3. Add to JSX with `<AnimatedSection>`

#### Adjust 3D Scene
Edit `src/components/HeroScene.jsx`:
- Line 50-70: Lighting configuration
- Line 80-110: 3D object creation
- Line 120-140: Particle system

#### Modify Animations
Edit `src/utils/gsapAnimations.js`:
- Duration: Change `duration` value
- Easing: Change `ease` property
- Delay: Adjust `delay` timing

### 5. **Build for Production**
```bash
npm run build
npm run preview
```

Output files in `dist/` folder - ready for deployment!

### 6. **Project Stats**
- ✨ 5+ Major Sections
- 🎬 Advanced 3D Animations
- 📱 Fully Responsive
- ⚡ 60 FPS Performance
- 🎨 Premium UI/UX
- 🔧 Customizable Codebase

### 7. **Browser DevTools Tips**

**Performance**:
- Open DevTools → Performance tab
- Record interaction
- Check GPU acceleration

**3D Debugging**:
- Open Console
- No errors = good!
- Check WebGL support

**Responsive**:
- Toggle device toolbar (Ctrl+Shift+M)
- Test on different breakpoints

### 8. **Customization Examples**

#### Change Hero Title
In `src/App.jsx`, find `HeroHeadline()` function:
```javascript
const words = ['New', 'Words', 'Here']
```

#### Add More Services
In `src/App.jsx`, update `services` array:
```javascript
const services = [
  { icon: <Icon />, title: 'New Service', desc: 'Description' },
  // Add more...
]
```

#### Adjust 3D Object Speed
In `src/components/HeroScene.jsx`:
```javascript
const speed = 0.002 + index * 0.001; // Change multiplier
```

### 9. **Performance Optimization**

Already Optimized:
- ✅ Lazy-loaded components
- ✅ Capped pixel ratio (2x max)
- ✅ Efficient GSAP animations
- ✅ GPU acceleration via CSS
- ✅ Responsive images ready

Tips for Further Optimization:
- Use WebP/AVIF for images
- Minimize JavaScript imports
- Consider CDN for assets
- Enable gzip compression

### 10. **Deployment Options**

**Vercel** (Recommended):
```bash
npm install -g vercel
vercel
```

**Netlify**:
- Connect GitHub repo
- Build: `npm run build`
- Publish: `dist`

**Traditional Server**:
- Upload `dist/` folder
- Set up HTTPS
- Configure 404 handling

### 11. **Troubleshooting**

**Issue**: "Module not found"
- Solution: `npm install`

**Issue**: Blank page
- Check browser console for errors
- Verify WebGL support
- Clear browser cache

**Issue**: Animations lag on mobile
- Reduce particle count
- Disable heavy effects on mobile
- Use DevTools Performance tab

**Issue**: Build fails
- Clear `node_modules/` and reinstall
- Check Node.js version (16+)
- Update npm: `npm install -g npm`

### 12. **Next Steps**

1. ✅ Run `npm run dev`
2. 🎨 Customize colors to match brand
3. ✏️ Update content/copy
4. 🖼️ Add your images/logos
5. 🚀 Build and deploy!

---

### 📞 Need Help?

- Check `DOCUMENTATION.md` for detailed info
- Review component comments
- Check browser console for errors
- Visit: hello@sevvelx.io

**Happy coding! 🚀**
