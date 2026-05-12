import React from "react";
import { useEffect, useRef, Suspense, lazy, useState, useCallback } from 'react';
import { motion, useScroll, useTransform, useSpring, useInView } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Rocket,
  ArrowRight,
  Code2,
  Monitor,
  Server,
  Database,
  Cloud,
  ShoppingCart,
  FileText,
  Mail,
  MapPin,
  Send,
  Briefcase,
  Menu,
  X,
  Globe,
  Layers,
  Phone,
  Users,
  Target,
  Award,
} from 'lucide-react';
import './App.css';

gsap.registerPlugin(ScrollTrigger);
import LiquidEther from "./components/LiquidEther";
import GooeyNav from './components/GooeyNav';
import LogoLoop from "./components/LogoLoop";
import BorderGlow from './components/BorderGlow';
import ErpPage from './pages/Erp';
import ECommercePage from './pages/ECommerce';
import MarketplaceServicesPage from './pages/MarketplaceServices';
import CustomizedWebsitesPage from './pages/CustomizedWebsites';
import BillingSystemsPage from './pages/BillingSystems';
import IoTProjectsPage from './pages/IoTProjects';
import CollegeProjectsPage from './pages/CollegeProjects';
import AIMLProjectsPage from './pages/AIMLProjects';

const LIQUID_ETHER_COLORS = ['#5227FF', '#FF9FFC', '#B497CF'];



/* ═══════════════════════════════════════════════
   ANIMATION CONFIGS — Apple-grade motion
   ═══════════════════════════════════════════════ */
const appleEase = [0.32, 0.72, 0, 1]
const springConfig = { stiffness: 100, damping: 20, mass: 0.8 }

const fadeInUp = {
  initial: { opacity: 0, y: 40, filter: 'blur(10px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  transition: { duration: 0.8, ease: appleEase }
}

const staggerContainer = {
  animate: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 }
  }
}

/* ═══════════════════════════════════════════════
   ANIMATED SECTION WRAPPER
   ═══════════════════════════════════════════════ */
function AnimatedSection({ children, className, id, style }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <motion.section
      ref={ref}
      id={id}
      className={className}
      style={{
        ...style,
        opacity: isInView ? 1 : 0,
        transform: isInView ? 'translateY(0)' : 'translateY(50px)',
        filter: isInView ? 'blur(0px)' : 'blur(6px)',
        transition: 'all 0.9s cubic-bezier(0.32, 0.72, 0, 1)'
      }}
    >
      {children}
    </motion.section>
  )
}

/* ═══════════════════════════════════════════════
   HERO TEXT — Line-by-line reveal
   ═══════════════════════════════════════════════ */
function HeroHeadline() {
  const words = ['Powering', 'Your', 'Business', 'Digitally']
  return (
    <h1 style={{ color: '#ffffff' }}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          style={{ display: 'inline-block', marginRight: '0.3em' }}
          initial={{ opacity: 0, y: 30, filter: 'blur(12px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.7, delay: 0.15 * i, ease: appleEase }}
        >
          {word}
        </motion.span>
      ))}
    </h1>
  )
}

/* ═══════════════════════════════════════════════
   MAGNETIC BUTTON — Premium hover effect
   ═══════════════════════════════════════════════ */
function MagneticButton({ children, className, style, type }) {
  const ref = useRef(null)
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const x = useSpring(0, springConfig)
  const y = useSpring(0, springConfig)

  const handleMouse = useCallback((e) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    const cx = e.clientX - rect.left - rect.width / 2
    const cy = e.clientY - rect.top - rect.height / 2
    x.set(cx * 0.15)
    y.set(cy * 0.15)
  }, [x, y])

  const handleLeave = useCallback(() => {
    x.set(0)
    y.set(0)
  }, [x, y])

  return (
    <motion.button
      ref={ref}
      className={className}
      style={{ ...style, x, y }}
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
      type={type || 'button'}
      whileTap={{ scale: 0.96 }}
    >
      {children}
    </motion.button>
  )
}

/* ═══════════════════════════════════════════════
   MAIN APP
   ═══════════════════════════════════════════════ */
function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [navHidden, setNavHidden] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const navRef = useRef(null)
  const [navMouse, setNavMouse] = useState({ x: 50, y: 50 })
  const scrollTimer = useRef(null)

  // Navigation items for GooeyNav
  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'Services', href: '#services' },
    { label: 'About Us', href: '#about' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Internship', href: '#careers' },
    { label: 'Contact', href: '#contact' }
  ]

  const serviceDetails = [
    { 
      title: 'ERP Systems', 
      icon: <Layers size={24} />, 
      glow: '80 100 70', 
      colors: ['#5227FF', '#FF9FFC', '#00d4ff'],
      shortDesc: 'Enterprise-grade management platforms for end-to-end business operations.',
      fullDesc: 'Our ERP systems are engineered for scalability and performance. We provide comprehensive solutions for inventory management, supply chain tracking, financial reporting, and human resource management, all integrated into a unified, high-security dashboard.'
    },
    { 
      title: 'E-Commerce', 
      icon: <ShoppingCart size={24} />, 
      glow: '240 100 70', 
      colors: ['#818cf8', '#c084fc', '#f472b6'],
      shortDesc: 'Modern scalable shopping experiences with integrated payment gateways.',
      fullDesc: 'We build high-converting e-commerce platforms that offer seamless shopping experiences. From custom product configurators to real-time inventory sync and secure multi-currency payment gateways, we ensure your online store is ready for global scale.'
    },
    { 
      title: 'Marketplace Services', 
      icon: <Globe size={24} />, 
      glow: '300 100 70', 
      colors: ['#FF9FFC', '#5227FF', '#818cf8'],
      shortDesc: 'Expert support for Amazon & Flipkart — helping you with product listing and driving consistent sales growth.',
      fullDesc: 'Maximize your presence on India\'s leading marketplaces. Our services include optimized product listing, A+ content creation, inventory health management, and strategic advertising support for Amazon and Flipkart to significantly boost your sales velocity.'
    },
    { 
      title: 'Customized Websites', 
      icon: <Monitor size={24} />, 
      glow: '180 100 70', 
      colors: ['#00d4ff', '#34d399', '#818cf8'],
      shortDesc: 'Tailor-made websites designed to reflect your brand and convert visitors.',
      fullDesc: 'We create bespoke web experiences that combine stunning aesthetics with high-performance engineering. Our websites are SEO-optimized, mobile-first, and built with modern frameworks to ensure lightning-fast load times and maximum user engagement.'
    },
    { 
      title: 'Billing Systems', 
      icon: <FileText size={24} />, 
      glow: '150 100 70', 
      colors: ['#34d399', '#f59e0b', '#38bdf8'],
      shortDesc: 'Smart invoicing and billing solutions with GST compliance and reporting.',
      fullDesc: 'Streamline your financial operations with our intelligent billing software. Features include automated GST invoice generation, real-time expense tracking, aging reports, and seamless integration with existing accounting software to ensure error-free financial management.'
    },
    { 
      title: 'IoT Projects', 
      icon: <Server size={24} />, 
      glow: '40 100 70', 
      colors: ['#f59e0b', '#f43f5e', '#5227FF'],
      shortDesc: 'Connected device solutions and real-time data dashboards for smart automation.',
      fullDesc: 'Bridging the physical and digital worlds with robust IoT solutions. We develop custom firmware, hardware integrations, and real-time monitoring dashboards that allow you to track and control your assets remotely with high precision and low latency.'
    },
    { 
      title: 'College Projects', 
      icon: <Briefcase size={24} />, 
      glow: '0 100 70', 
      colors: ['#f43f5e', '#a855f7', '#FF9FFC'],
      shortDesc: 'Academic project development — web apps, AI models, databases, and more.',
      fullDesc: 'Empowering students and researchers with professional-grade project development. We provide expert guidance and implementation for final-year projects, research prototypes, and technical papers across all major computer science domains.'
    },
    { 
      title: 'AI & ML Projects', 
      icon: <Code2 size={24} />, 
      glow: '270 100 70', 
      colors: ['#a855f7', '#5227FF', '#00d4ff'],
      shortDesc: 'Intelligent solutions — predictive models, data pipelines, NLP, and computer vision.',
      fullDesc: 'Harness the power of Artificial Intelligence to transform your data into actionable insights. We build custom machine learning models, natural language processing pipelines, and computer vision applications that automate complex tasks and drive intelligent decision-making.'
    }
  ]

  const [activeService, setActiveService] = useState(null)

  const handleEnquiry = (serviceTitle) => {
    const message = encodeURIComponent(`Hello SevvelX team, I am interested in your "${serviceTitle}" service. Can you please provide more details?`)
    window.open(`https://wa.me/918667488669?text=${message}`, '_blank')
  }

  const goToServicePage = useCallback((service) => {
    window.location.hash = `service/${encodeURIComponent(service.title)}`
  }, [])

  useEffect(() => {
    const updateActiveService = () => {
      const hash = window.location.hash.replace('#service/', '')
      const decodedTitle = decodeURIComponent(hash || '')
      const service = serviceDetails.find((item) => item.title === decodedTitle)
      setActiveService(service || null)
    }

    updateActiveService()
    window.addEventListener('hashchange', updateActiveService)
    return () => window.removeEventListener('hashchange', updateActiveService)
  }, [serviceDetails])

  const servicePageMap = {
    'ERP Systems': ErpPage,
    'E-Commerce': ECommercePage,
    'Marketplace Services': MarketplaceServicesPage,
    'Customized Websites': CustomizedWebsitesPage,
    'Billing Systems': BillingSystemsPage,
    'IoT Projects': IoTProjectsPage,
    'College Projects': CollegeProjectsPage,
    'AI & ML Projects': AIMLProjectsPage,
  }

  const ActiveServicePage = activeService ? servicePageMap[activeService.title] : null

  // Scroll tracking + vignette intensity + auto-hide
  useEffect(() => {
    const handleScroll = () => {
      const sy = window.scrollY
      setIsScrolled(sy > 60)
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      setScrollProgress(Math.min(sy / maxScroll, 1))

      // Show navbar immediately on scroll
      setNavHidden(false)

      // Auto-hide after 2.5s of no scrolling (only when scrolled past hero)
      clearTimeout(scrollTimer.current)
      if (sy > 200) {
        scrollTimer.current = setTimeout(() => setNavHidden(true), 580)
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      clearTimeout(scrollTimer.current)
    }
  }, [])

  // Close mobile menu on resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768 && isMenuOpen) setIsMenuOpen(false)
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [isMenuOpen])

  // Show navbar when mouse moves to top of page
  useEffect(() => {
    const handleMouseMove = (e) => {
      const mouseY = e.clientY
      const TRIGGER_HEIGHT = 60 // Distance from top to trigger navbar

      if (mouseY <= TRIGGER_HEIGHT) {
        // Mouse is near the top - show navbar
        setNavHidden(false)
      } else if (!isMenuOpen) {
        // Mouse moved away and menu is not open - hide navbar (optional)
        // Comment out the line below if you want navbar to stay visible
        // setNavHidden(true)
      }
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [isMenuOpen])

  // GSAP section reveal animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section headers
      gsap.utils.toArray('.section-header').forEach(el => {
        gsap.fromTo(el,
          { y: 60, opacity: 0, filter: 'blur(12px)' },
          {
            y: 0, opacity: 1, filter: 'blur(0px)',
            duration: 1, ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 85%', once: true }
          }
        )
      })

      // Glass cards stagger
      gsap.utils.toArray('.glass-card').forEach((el, i) => {
        gsap.fromTo(el,
          { y: 50, opacity: 0, scale: 0.95 },
          {
            y: 0, opacity: 1, scale: 1,
            duration: 0.8, ease: 'power3.out',
            delay: (i % 3) * 0.12,
            scrollTrigger: { trigger: el, start: 'top 90%', once: true }
          }
        )
      })

      // Stat counters
      gsap.utils.toArray('.stat-number').forEach(el => {
        gsap.fromTo(el,
          { opacity: 0, y: 20 },
          {
            opacity: 1, y: 0, duration: 0.7, ease: 'back.out(1.5)',
            scrollTrigger: { trigger: el, start: 'top 90%', once: true }
          }
        )
      })
    })
    return () => ctx.revert()
  }, [])


  // Mouse tracking for navbar specular highlight
  const handleNavMouseMove = useCallback((e) => {
    const rect = navRef.current?.getBoundingClientRect()
    if (!rect) return
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    setNavMouse({ x, y })
  }, [])

  // Parallax for hero
  const { scrollY } = useScroll()
  const heroY = 0
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0])

  // Vignette intensity: subtle ramp from 0 to 0.6 as you scroll
  const vignetteOpacity = Math.min(scrollProgress * 1.5, 0.6)

  // Particle generation
  const particles = React.useMemo(() =>
    Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      size: 2 + Math.random() * 3,
      duration: 15 + Math.random() * 20,
      delay: Math.random() * 15,
      opacity: 0.15 + Math.random() * 0.3
    })), []
  )


  const techStack = [
    { icon: <Monitor size={28} />, name: 'Frontend', tools: 'React, Next.js, Vue' },
    { icon: <Server size={28} />, name: 'Backend', tools: 'Node.js, Python, Java' },
    { icon: <Database size={28} />, name: 'Database', tools: 'MySQL, PostgreSQL, MongoDB' },
    { icon: <Cloud size={28} />, name: 'Cloud & Hosting', tools: 'AWS, DigitalOcean, Vercel' }
  ]

  const projects = [
    { title: 'Multi-Vendor E-Commerce Platform', category: 'E-Commerce', desc: 'A complete multi-vendor marketplace with seller dashboards, real-time inventory sync, and integrated payment gateways.' },
    { title: 'Manufacturing ERP Suite', category: 'ERP Software', desc: 'Full-stack ERP for a textile manufacturer — covering production, purchase, sales, payroll, and GST compliance.' },
    { title: 'Amazon & Flipkart Growth Services', category: 'Marketplace Support', desc: 'Expert assistance for Amazon & Flipkart sellers — from high-impact product listing to strategic sales optimization.' }
  ]

  if (ActiveServicePage) {
    return (
      <ActiveServicePage
        onBack={() => {
          setActiveService(null)
          window.location.hash = ''
        }}
        onEnquiry={handleEnquiry}
      />
    )
  }

  return (
    <div className={`app ${isMenuOpen ? 'menu-open' : ''}`}>

      {/* ── Cinematic Vignette Overlay ── */}
      <div
        className="vignette-overlay"
        style={{ opacity: vignetteOpacity }}
      />

      {/* Mobile Overlay */}
      <div
        className={`nav-overlay ${isMenuOpen ? 'active' : ''}`}
        onClick={() => setIsMenuOpen(false)}
        aria-hidden="true"
      />

      {/* ═══ NAVBAR — VisionOS Liquid Glass ═══ */}
      <nav
        ref={navRef}
        className={`navbar ${isScrolled ? 'scrolled' : ''} ${navHidden ? 'navbar-hidden' : ''}`}
        onMouseMove={handleNavMouseMove}
      >
        {/* Mouse-reactive specular highlight */}
        <div
          className="navbar-specular"
          style={{
            background: `radial-gradient(
              300px circle at ${navMouse.x}% ${navMouse.y}%,
              rgba(255, 255, 255, 0.25),
              transparent 70%
            )`
          }}
        />

        <div className="container nav-content">
          <div className="brand">
            <a href="#home" className="brand-link" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem' }}>
              <img src="/src/assets/sevvlex logo.jpeg" alt="sevvelx software" className="brand-logo" />
              <span className="brand-name">sevvelx software</span>
            </a>
          </div>

          <div className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
            <ul className="nav-list">
              {navItems.map((item, index) => (
                <li key={index}>
                  <a
                    href={item.href}
                    className="nav-link"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="nav-actions">
            <button
              className="menu-toggle"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      <main className="app-content">

        {/* ═══ HERO ═══ */}
        <section id="home" className="hero" style={{ position: 'relative', overflow: 'hidden' }}>

          {/* LiquidEther Animated Background */}
          <div className="hero-bg">
            <LiquidEther
              colors={LIQUID_ETHER_COLORS}
              mouseForce={18}
              cursorSize={80}
              isViscous
              viscous={24}
              iterationsViscous={20}
              iterationsPoisson={20}
              resolution={0.35}
              isBounce={false}
              autoDemo
              autoSpeed={0.4}
              autoIntensity={1.4}
              takeoverDuration={0.25}
              autoResumeDelay={3000}
              autoRampDuration={0.6}
            />
          </div>

          {/* Dark cinematic overlay */}
          <div className="hero-overlay" />

          <motion.div className="container hero-grid" style={{ y: 0 }}>
            <motion.div className="hero-content" style={{ opacity: heroOpacity }}>

              {/* Top Badge */}
              <motion.div
                className="hero-badge"
                initial={{ opacity: 0, y: 15, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ delay: 0.2, duration: 0.6, ease: appleEase }}
              >
                <Rocket size={14} /> Trusted by 50+ Businesses Across India
              </motion.div>

              <HeroHeadline />

              <motion.p
                className="hero-subtitle"
                initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ delay: 0.7, duration: 0.8, ease: appleEase }}
              >
                From e-commerce platforms and ERP billing systems to specialized service and support for Amazon & Flipkart — we help you list products effectively and optimize your strategy to maximize sales growth.
              </motion.p>

              <motion.div
                className="hero-btns"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9, duration: 0.8, ease: appleEase }}
              >
                <MagneticButton className="btn btn-primary">
                  Explore Our Work <ArrowRight size={18} />
                </MagneticButton>
                <MagneticButton className="btn btn-outline">
                  Our Product
                </MagneticButton>
              </motion.div>

              {/* Stats Row */}
              <motion.div
                className="hero-stats"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1, duration: 0.8, ease: appleEase }}
              >
                <div className="stat-item">
                  <span className="stat-number">50+</span>
                  <span className="stat-label">Clients</span>
                </div>
                <div className="stat-divider" />
                <div className="stat-item">
                  <span className="stat-number">120+</span>
                  <span className="stat-label">Projects</span>
                </div>
                <div className="stat-divider" />
                <div className="stat-item">
                  <span className="stat-number">99.9%</span>
                  <span className="stat-label">Uptime</span>
                </div>
              </motion.div>
            </motion.div>

          </motion.div>
        </section>
        {/*SERVICES ═══ */}

        <section id="services" className="services-section">
          <div className="container">
            <div className="section-header">
              <h2>Our Services</h2>
              <p>
                Premium software engineering and modern digital experiences designed for scalable business growth.
              </p>
            </div>

            <div className="services-grid">
              {serviceDetails.map((service, index) => (
                <BorderGlow
                  key={index}
                  glowColor={service.glow}
                  colors={service.colors}
                  borderRadius={24}
                  glowRadius={38}
                  glowIntensity={1}
                  backgroundColor="transparent"
                  fillOpacity={0.4}
                  animated={false}
                >
                  <div className="glass-card service-card interactive">
                    <div className="service-icon">{service.icon}</div>
                    <h3>{service.title}</h3>
                    <p>{service.shortDesc}</p>
                    <div className="service-card-footer">
                      <button
                        type="button"
                        className="learn-more"
                        onClick={() => goToServicePage(service)}
                      >
                        Learn More <ArrowRight size={14} />
                      </button>
                    </div>
                  </div>
                </BorderGlow>
              ))}
            </div>
          </div>
        </section>
        {/* ═══ SERVICES ═══ */}

        {/* ═══ BOOK A DEMO ═══ */}
        <AnimatedSection id="demo" style={{ padding: '5rem 0' }}>
          <div className="container">
            <div className="section-header">
              <h2>Book a Demo</h2>
              <p>
                See how our garment billing and ERP solutions can streamline your shop floor, invoices, and GST reporting with a personalized walkthrough.
              </p>
            </div>
            <div className="demo-cta" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '720px' }}>
              <p style={{ color: 'var(--text-dim)', fontSize: '1.05rem', lineHeight: 1.8 }}>
                Our demo is tailored for apparel businesses and covers offline billing, cloud invoicing, inventory tracking, and order management. We help you identify the right solution for your garment operations and show how SevvelX improves accuracy, speed, and compliance.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                <a href="#contact" className="btn btn-primary">Book a Demo</a>
                <button type="button" className="btn btn-secondary" onClick={() => handleEnquiry('Book a Demo')}>Request Callback</button>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* ═══ TECH STACK ═══ */}
        <AnimatedSection id="technologies" style={{ padding: '5rem 0' }}>
          <div className="container">
            <motion.div className="section-header" variants={fadeInUp} initial="initial" whileInView="animate" viewport={{ once: true }} style={{ marginBottom: '3rem' }}>
              <h2 className="gradient-text" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Our Tech Stack</h2>
              <p style={{ color: 'var(--text-dim)', maxWidth: '560px', lineHeight: 1.7 }}>
                We leverage a robust ecosystem of modern, enterprise-grade technologies and frameworks to architect scalable, high-performance software and future-proof digital experiences.
              </p>
            </motion.div>

            <LogoLoop />
          </div>
        </AnimatedSection>

        {/* ═══ ABOUT US ═══ */}
        <AnimatedSection id="about" style={{ padding: '6rem 0' }}>
          <div className="container">
            <div className="about-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '4rem', alignItems: 'start' }}>
              <div className="about-text" style={{ textAlign: 'left' }}>
                <motion.div variants={fadeInUp} initial="initial" whileInView="animate" viewport={{ once: true }}>
                  <h2 className="gradient-text" style={{ fontSize: '4rem', marginBottom: '1.5rem', fontWeight: 900 }}>About Us</h2>
                  <div style={{ display: 'inline-block', backgroundColor: 'rgba(255, 157, 252, 0.1)', border: '1px solid rgba(255, 157, 252, 0.3)', padding: '0.5rem 1.25rem', borderRadius: '50px', marginBottom: '2rem' }}>
                    <span style={{ color: 'var(--primary)', fontSize: '0.95rem', fontWeight: 600 }}>🚀 Young & Ambitious Startup from Tiruppur</span>
                  </div>
                  <p style={{ color: 'var(--text-dim)', fontSize: '1.4rem', lineHeight: 2, marginBottom: '1.5rem', fontWeight: 500 }}>
                    At SevvelX, we're a fast-growing software startup from Tiruppur, specializing in billing and business systems for apparel and textile brands.
                  </p>
                  <p style={{ color: 'var(--text-dim)', fontSize: '1.2rem', lineHeight: 1.9, marginBottom: '1.5rem' }}>
                    We combine Tiruppur's manufacturing expertise with intelligent billing solutions designed for garment makers, helping brands automate invoices, manage GST compliance, and run smoother operations.
                  </p>
                  <p style={{ color: 'var(--text-dim)', fontSize: '1.2rem', lineHeight: 1.9, marginBottom: '2.5rem' }}>
                    Our platform is built for the textile supply chain: from cutting and sewing units to retail showrooms. We make billing predictable, payments transparent, and reporting simple for apparel businesses across India.
                  </p>
                  <div className="about-stats" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '2rem' }}>
                    <div className="stat-item">
                      <div className="stat-number" style={{ fontSize: '3.5rem', fontWeight: 800, color: 'var(--primary)' }}>50+</div>
                      <div className="stat-label" style={{ color: 'var(--text-dim)', fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 600 }}>Global Clients</div>
                    </div>
                    <div className="stat-item">
                      <div className="stat-number" style={{ fontSize: '3.5rem', fontWeight: 800, color: 'var(--accent)' }}>120+</div>
                      <div className="stat-label" style={{ color: 'var(--text-dim)', fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 600 }}>Billing Implementations</div>
                    </div>
                  </div>
                </motion.div>
              </div>

              <div className="about-features" style={{ display: 'grid', gap: '2rem' }}>
                {[
                  { icon: <Target size={32} />, title: 'Designed for Garment Billing', desc: 'Built for apparel wholesalers, manufacturers, and retail chains with garment-specific billing workflows.' },
                  { icon: <Award size={32} />, title: 'GST Ready & Compliant', desc: 'Automate GST invoicing, supplier reconciliations, and statutory reports for the apparel trade.' },
                  { icon: <Users size={32} />, title: 'Tiruppur Expertise', desc: 'Powered by local textile knowledge and modern software practices for faster billing adoption.' }
                ].map((item, i) => (
                  <motion.div 
                    key={i}
                    className="glass-card" 
                    style={{ padding: '2rem', display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}
                    variants={fadeInUp}
                    initial="initial"
                    whileInView="animate"
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <div className="service-icon" style={{ margin: 0, flexShrink: 0, width: 60, height: 60 }}>{item.icon}</div>
                    <div>
                      <h4 style={{ fontSize: '1.3rem', marginBottom: '0.5rem', color: '#fff', fontWeight: 700 }}>{item.title}</h4>
                      <p style={{ color: 'var(--text-dim)', fontSize: '1rem', lineHeight: 1.6 }}>{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </AnimatedSection>

        
        {/* ═══ BILLING SYSTEMS ═══ */}
        <AnimatedSection id="pricing" style={{ paddingBottom: '5rem' }}>
          <div className="container">
            <motion.div className="section-header" variants={fadeInUp} initial="initial" whileInView="animate" viewport={{ once: true }}>
              <h2 className="gradient-text" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Our Billing Solutions</h2>
              <p style={{ color: 'var(--text-dim)', maxWidth: '560px', lineHeight: 1.7 }}>
                Comprehensive billing systems designed for garment retailers and wholesalers. Seamless offline and online integration for complete business management.
              </p>
            </motion.div>

            <motion.div className="projects-grid" variants={staggerContainer} initial="initial" whileInView="animate" viewport={{ once: true }}>
              {[
                { 
                  title: 'Offline Billing System', 
                  category: 'POS', 
                  price: '₹5,999',
                  desc: 'Powerful point-of-sale system for retail stores. Generate invoices, manage inventory, and process payments without internet dependency. Perfect for brick-and-mortar garment shops.',
                  icon: '🏪'
                },
                { 
                  title: 'Online Billing System', 
                  category: 'Cloud-Based', 
                  price: '₹999',
                  desc: 'Cloud-based billing platform for e-commerce integration. Real-time sales tracking, automated invoicing, GST compliance, and multi-channel order management from anywhere.',
                  icon: '☁️'
                },
                { 
                  title: 'ERP System', 
                  category: 'Enterprise', 
                  price: '₹34,999',
                  desc: 'Complete enterprise resource planning system. Inventory management, order processing, financial tracking, and comprehensive business analytics all in one unified platform.',
                  icon: '⚙️'
                }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  className="glass-card project-card"
                  variants={fadeInUp}
                  whileHover={{ scale: 1.01, transition: { duration: 0.4, ease: appleEase } }}
                >
                  <div className="project-thumb" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '4rem', background: 'linear-gradient(135deg, rgba(82, 39, 255, 0.2), rgba(255, 159, 252, 0.2))' }}>
                    {item.icon}
                  </div>
                  <div className="project-body">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.8rem' }}>
                      <span className="project-tag">{item.category}</span>
                      <span style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--primary)' }}>{item.price}</span>
                    </div>
                    <h3 style={{ margin: '0 0 0.8rem 0', fontSize: '1.15rem' }}>{item.title}</h3>
                    <p style={{ color: 'var(--text-dim)', fontSize: '0.92rem', lineHeight: 1.6, marginBottom: '1.2rem' }}>{item.desc}</p>
                    <a href="#contact" className="project-link">
                      Get Started <ArrowRight size={15} />
                    </a>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </AnimatedSection>

        {/* ═══ INTERNSHIP WITH CERTIFICATE ═══ */}
        <AnimatedSection id="careers" style={{ padding: '6rem 0', background: 'rgba(255,255,255,0.02)' }}>
          <div className="container">
            <div className="section-header" style={{ textAlign: 'center', margin: '0 auto 4rem', maxWidth: '700px' }}>
              <h2 className="gradient-text" style={{ fontSize: '3rem', marginBottom: '1.25rem' }}>Internship with Certificate</h2>
              <p style={{ color: 'var(--text-dim)', fontSize: '1.1rem' }}>
                Join our internship program and earn a certificate upon completion. We offer specialized training and hands-on experience on real-world projects to develop professional skills.
              </p>
            </div>

            <div className="careers-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
              {[
                { role: 'React/Vue Developer', type: 'Internship', location: 'Remote', tag: 'Frontend' },
                { role: 'Full Stack Engineer', type: 'Internship', location: 'Remote', tag: 'Backend' },
                { role: 'UI/UX Designer', type: 'Internship', location: 'Remote', tag: 'Design' },
                { role: 'DevOps Engineer', type: 'Internship', location: 'Remote', tag: 'Infrastructure' },
                { role: 'Mobile App Developer', type: 'Internship', location: 'Remote', tag: 'Mobile' },
                { role: 'QA Automation Specialist', type: 'Internship', location: 'Remote', tag: 'QA' }
              ].map((job, i) => (
                <motion.div 
                  key={i}
                  className="glass-card career-card" 
                  style={{ padding: '2rem' }}
                  variants={fadeInUp}
                  initial="initial"
                  whileInView="animate"
                  viewport={{ once: true }}
                  whileHover={{ y: -5, background: 'rgba(255,255,255,0.05)' }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                    <span className="project-tag" style={{ margin: 0 }}>{job.tag}</span>
                    <span style={{ color: 'var(--primary)', fontSize: '0.85rem', fontWeight: 600 }}>{job.type}</span>
                  </div>
                  <h3 style={{ fontSize: '1.4rem', marginBottom: '0.75rem', color: '#fff' }}>{job.role}</h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-dim)', fontSize: '0.9rem', marginBottom: '2rem' }}>
                    <MapPin size={14} /> {job.location}
                  </div>
                  <MagneticButton 
                    className="btn btn-primary" 
                    style={{ width: '100%', justifyContent: 'center', padding: '0.8rem' }}
                    onClick={() => handleEnquiry(`Internship: ${job.role}`)}
                  >
                    Get Started <ArrowRight size={16} />
                  </MagneticButton>
                </motion.div>
              ))}
            </div>
            
            <div style={{ textAlign: 'center', marginTop: '4rem' }}>
              <p style={{ color: 'var(--text-dim)', marginBottom: '1.5rem' }}>Have a specific skill or expertise? We're always looking for specialized talent.</p>
              <a href="#contact" className="learn-more" style={{ fontSize: '1.1rem' }}>Submit Your Profile <ArrowRight size={18} /></a>
            </div>
          </div>
        </AnimatedSection>

        {/* ═══ CONTACT ═══ */}
        <AnimatedSection id="contact">
          <div className="container">
            <div className="glass-card" style={{ padding: 'clamp(2rem, 5vw, 4rem)' }}>
              <div className="contact-container">
                <div>
                  <h2 className="gradient-text" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '1.5rem' }}>
                    Let's Build Something Great
                  </h2>
                  <p style={{ color: 'var(--text-dim)', marginBottom: '2.5rem', lineHeight: 1.7 }}>
                    Have a vision? We have the expertise to bring it to life. Reach out and let's start the conversation.
                  </p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <div className="service-icon" style={{ margin: 0, width: 48, height: 48 }}>
                        <Mail size={22} />
                      </div>
                      <span style={{ fontWeight: 500 }}>support@sevvelx.in</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <div className="service-icon" style={{ margin: 0, width: 48, height: 48 }}>
                        <Phone size={22} />
                      </div>
                      <span style={{ fontWeight: 500 }}>+91 86674 88669</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <div className="service-icon" style={{ margin: 0, width: 48, height: 48 }}>
                        <MapPin size={22} />
                      </div>
                      <span style={{ fontWeight: 500 }}>47/19, Nesavalar Colony, Tiruppur, Tamil Nadu, India-641 602</span>
                    </div>
                  </div>
                </div>
                <form className="contact-form" onSubmit={e => e.preventDefault()}>
                  <div className="input-group">
                    <label>Full Name</label>
                    <input type="text" placeholder="Sevvelx" />
                  </div>
                  <div className="input-group">
                    <label>Email Address</label>
                    <input type="email" placeholder="sevvelx@company.com" />
                  </div>
                  <div className="input-group">
                    <label>Message</label>
                    <textarea rows="4" placeholder="Tell us about your project..." />
                  </div>
                  <MagneticButton className="btn btn-primary" style={{ justifyContent: 'center' }}>
                    Send Message <ArrowRight size={18} />
                  </MagneticButton>
                </form>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* ═══ FOOTER ═══ */}
        <footer>
          <div className="container">
            <div className="footer-content">
              <div className="footer-about">
                <div className="brand" style={{ marginBottom: '1rem' }}>
                  <img src="/src/assets/sevvlex logo.jpeg" alt="sevvelx" className="brand-logo" style={{ width: 36 }} />
                  <span className="brand-name" style={{ fontSize: '1.1rem' }}>sevvelx software</span>
                </div>
                <p style={{ color: 'var(--text-dim)', fontSize: '0.88rem', marginBottom: '1.5rem', lineHeight: 1.7 }}>
                  Tiruppur-based billing software startup for garment brands, delivering smart invoice and GST-ready systems built for apparel manufacturing.
                </p>
                <div style={{ display: 'flex', gap: '0.75rem' }}>
                  <a href="#" className="service-icon" style={{ width: 40, height: 40, margin: 0 }}><Send size={18} /></a>
                  <a href="#" className="service-icon" style={{ width: 40, height: 40, margin: 0 }}><Briefcase size={18} /></a>
                </div>
              </div>
              <div className="footer-links">
                <h4>Company</h4>
                <ul>
                  <li><a href="#">About Us</a></li>
                  <li><a href="#careers">Internship</a></li>
                  <li><a href="#">Blog</a></li>
                </ul>
              </div>
              <div className="footer-links">
                <h4>Support</h4>
                <ul>
                  <li><a href="#">Documentation</a></li>
                  <li><a href="#">Help Center</a></li>
                  <li><a href="#">Contact</a></li>
                </ul>
              </div>
              <div className="footer-links">
                <h4>Newsletter</h4>
                <p style={{ color: 'var(--text-dim)', fontSize: '0.85rem', marginBottom: '1rem' }}>Stay updated with our latest news.</p>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <input type="email" placeholder="Email" style={{
                    background: 'var(--glass)',
                    border: '1px solid var(--glass-border-dim)',
                    padding: '0.5rem 1rem',
                    borderRadius: '10px',
                    color: 'var(--text)',
                    width: '100%',
                    fontSize: '0.88rem'
                  }} />
                  <button className="btn btn-primary" style={{ padding: '0.5rem 0.75rem' }}><ArrowRight size={16} /></button>
                </div>
              </div>
            </div>
            <div className="footer-bottom">
              <p>&copy; 2026 sevvelx software. All rights reserved.</p>
            </div>
          </div>
        </footer>


      </main>
    </div>
  )
}

export default App
