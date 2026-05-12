import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function HeroScene() {
  const mountRef = useRef(null)
  const rendererRef = useRef(null)
  const sceneRef = useRef(null)
  const cameraRef = useRef(null)
  const frameRef = useRef(null)
  const mouseRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    // ── Renderer ──────────────────────────────────
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    })
    renderer.setSize(mount.clientWidth, mount.clientHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.2
    mount.appendChild(renderer.domElement)
    rendererRef.current = renderer

    // ── Scene ─────────────────────────────────────
    const scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2(0x050510, 0.035)
    sceneRef.current = scene

    // ── Camera ────────────────────────────────────
    const camera = new THREE.PerspectiveCamera(
      60,
      mount.clientWidth / mount.clientHeight,
      0.1,
      200
    )
    camera.position.set(0, 0, 14)
    cameraRef.current = camera

    // ── Lighting ──────────────────────────────────
    const ambientLight = new THREE.AmbientLight(0x1a1a3e, 2)
    scene.add(ambientLight)

    const pointLight1 = new THREE.PointLight(0x6366f1, 60, 40)
    pointLight1.position.set(-8, 6, 8)
    pointLight1.castShadow = true
    scene.add(pointLight1)

    const pointLight2 = new THREE.PointLight(0xa855f7, 40, 35)
    pointLight2.position.set(10, -4, 6)
    scene.add(pointLight2)

    const rimLight = new THREE.DirectionalLight(0x818cf8, 1.5)
    rimLight.position.set(0, 10, -10)
    scene.add(rimLight)

    // ── Floating Glass Panels ─────────────────────
    const panels = []
    const panelData = [
      { pos: [-4, 1.5, 0],  rot: [0.1, 0.25, 0],   w: 3.2, h: 2.0, depth: 0.04 },
      { pos: [3.5, -1.2, -2], rot: [-0.08, -0.2, 0.05], w: 2.4, h: 1.5, depth: 0.04 },
      { pos: [0.5, 2.2, -4], rot: [0.05, 0.1, -0.04], w: 2.8, h: 1.8, depth: 0.04 },
      { pos: [-5.5, -2, -6], rot: [0.12, 0.3, 0],   w: 2, h: 1.3, depth: 0.04 },
      { pos: [5.5, 2.5, -8], rot: [-0.1, -0.25, 0.03], w: 1.8, h: 1.1, depth: 0.04 },
    ]

    panelData.forEach(({ pos, rot, w, h, depth }) => {
      const geo = new THREE.BoxGeometry(w, h, depth)
      const mat = new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.06,
        roughness: 0.05,
        metalness: 0.1,
        transmission: 0.92,
        thickness: 0.5,
        envMapIntensity: 1,
        side: THREE.DoubleSide,
      })
      const mesh = new THREE.Mesh(geo, mat)
      mesh.position.set(...pos)
      mesh.rotation.set(...rot)
      mesh.castShadow = true
      scene.add(mesh)

      // Panel edge glow border
      const edgeGeo = new THREE.EdgesGeometry(geo)
      const edgeMat = new THREE.LineBasicMaterial({
        color: 0x818cf8,
        transparent: true,
        opacity: 0.25,
      })
      const edges = new THREE.LineSegments(edgeGeo, edgeMat)
      mesh.add(edges)

      panels.push(mesh)
    })

    // ── Ambient Particles ─────────────────────────
    const particleCount = 600
    const positions = new Float32Array(particleCount * 3)
    const sizes = new Float32Array(particleCount)
    const colors = new Float32Array(particleCount * 3)
    const colorOptions = [
      new THREE.Color(0x818cf8),
      new THREE.Color(0xa855f7),
      new THREE.Color(0xc084fc),
      new THREE.Color(0x6366f1),
    ]

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3]     = (Math.random() - 0.5) * 50
      positions[i * 3 + 1] = (Math.random() - 0.5) * 30
      positions[i * 3 + 2] = (Math.random() - 0.5) * 40
      sizes[i] = Math.random() * 3 + 0.5
      const c = colorOptions[Math.floor(Math.random() * colorOptions.length)]
      colors[i * 3]     = c.r
      colors[i * 3 + 1] = c.g
      colors[i * 3 + 2] = c.b
    }

    const particleGeo = new THREE.BufferGeometry()
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    particleGeo.setAttribute('size', new THREE.BufferAttribute(sizes, 1))
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3))

    const particleMat = new THREE.PointsMaterial({
      size: 0.08,
      vertexColors: true,
      transparent: true,
      opacity: 0.7,
      sizeAttenuation: true,
      depthWrite: false,
    })
    const particles = new THREE.Points(particleGeo, particleMat)
    scene.add(particles)

    // ── Central Glowing Orb ───────────────────────
    const orbGeo = new THREE.SphereGeometry(1.2, 64, 64)
    const orbMat = new THREE.MeshPhysicalMaterial({
      color: 0x4f46e5,
      emissive: 0x3730a3,
      emissiveIntensity: 0.6,
      roughness: 0.1,
      metalness: 0.5,
      transmission: 0.4,
      thickness: 1.5,
      transparent: true,
      opacity: 0.85,
    })
    const orb = new THREE.Mesh(orbGeo, orbMat)
    orb.position.set(0, 0, 2)
    scene.add(orb)

    // Orb point light
    const orbLight = new THREE.PointLight(0x6366f1, 30, 20)
    orbLight.position.set(0, 0, 2)
    scene.add(orbLight)

    // ── Grid Floor ────────────────────────────────
    const gridHelper = new THREE.GridHelper(60, 40, 0x2d2b55, 0x1a1838)
    gridHelper.position.y = -6
    gridHelper.material.transparent = true
    gridHelper.material.opacity = 0.35
    scene.add(gridHelper)

    // ── Ring Halo ─────────────────────────────────
    const ringGeo = new THREE.TorusGeometry(2.8, 0.015, 16, 100)
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x818cf8,
      transparent: true,
      opacity: 0.5,
    })
    const ring = new THREE.Mesh(ringGeo, ringMat)
    ring.rotation.x = Math.PI / 2
    ring.position.set(0, 0, 2)
    scene.add(ring)

    const ring2 = ring.clone()
    ring2.scale.set(1.5, 1.5, 1.5)
    ring2.material = ringMat.clone()
    ring2.material.opacity = 0.2
    ring2.rotation.z = 0.4
    scene.add(ring2)

    // ── Cinematic Intro Animation ─────────────────
    gsap.fromTo(camera.position, { z: 28 }, {
      z: 14, duration: 2.5, ease: 'power3.out',
      onUpdate: () => renderer.render(scene, camera)
    })
    gsap.fromTo(camera.rotation, { x: -0.15 }, {
      x: 0, duration: 2.5, ease: 'power3.out'
    })

    // ── GSAP ScrollTrigger Camera Path ────────────
    const scrollTl = gsap.timeline({
      scrollTrigger: {
        trigger: '#home',
        start: 'top top',
        end: 'bottom top',
        scrub: 1.4,
      }
    })

    scrollTl
      .to(camera.position, { z: 6, y: -1.5, x: 1.5, ease: 'power2.inOut' }, 0)
      .to(camera.rotation, { y: -0.12, x: 0.06, ease: 'power2.inOut' }, 0)
      .to(orb.scale, { x: 1.6, y: 1.6, z: 1.6, ease: 'power2.inOut' }, 0)
      .to(orb.material, { emissiveIntensity: 1.5, ease: 'power2.inOut' }, 0)
      .to(particleMat, { opacity: 0.3, ease: 'power2.inOut' }, 0)
      .to(gridHelper.material, { opacity: 0.6, ease: 'power2.inOut' }, 0)

    // ── Panel float GSAP animations ───────────────
    panels.forEach((panel, i) => {
      const delay = i * 0.15
      gsap.to(panel.position, {
        y: panel.position.y + (i % 2 === 0 ? 0.4 : -0.4),
        duration: 3 + i * 0.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay,
      })
      gsap.to(panel.rotation, {
        y: panel.rotation.y + 0.06,
        duration: 5 + i * 0.7,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay,
      })
    })

    // Orb pulse
    gsap.to(orbLight, {
      intensity: 55,
      duration: 2.2,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    })
    gsap.to(orb.scale, {
      x: 1.08, y: 1.08, z: 1.08,
      duration: 2.8,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    })

    // Ring spin
    gsap.to(ring.rotation, {
      z: Math.PI * 2,
      duration: 12,
      repeat: -1,
      ease: 'none',
    })
    gsap.to(ring2.rotation, {
      z: -Math.PI * 2,
      duration: 18,
      repeat: -1,
      ease: 'none',
    })

    // ── Mouse parallax ────────────────────────────
    const onMouseMove = (e) => {
      mouseRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2
      mouseRef.current.y = -(e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('mousemove', onMouseMove)

    // ── Render loop ───────────────────────────────
    let t = 0
    const animate = () => {
      frameRef.current = requestAnimationFrame(animate)
      t += 0.008

      // Subtle camera parallax from mouse
      camera.position.x += (mouseRef.current.x * 0.6 - camera.position.x) * 0.03
      camera.position.y += (mouseRef.current.y * 0.3 - camera.position.y) * 0.03

      // Particle drift
      const pos = particleGeo.attributes.position.array
      for (let i = 0; i < particleCount; i++) {
        pos[i * 3 + 1] += 0.003
        if (pos[i * 3 + 1] > 15) pos[i * 3 + 1] = -15
      }
      particleGeo.attributes.position.needsUpdate = true

      pointLight1.position.x = Math.sin(t * 0.5) * 10
      pointLight1.position.y = Math.cos(t * 0.3) * 5 + 4
      pointLight2.position.x = Math.cos(t * 0.4) * 10
      pointLight2.position.y = Math.sin(t * 0.6) * 4 - 2

      renderer.render(scene, camera)
    }
    animate()

    // ── Resize handler ────────────────────────────
    const onResize = () => {
      const w = mount.clientWidth
      const h = mount.clientHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', onResize)

    // ── Cleanup ───────────────────────────────────
    return () => {
      cancelAnimationFrame(frameRef.current)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('resize', onResize)
      ScrollTrigger.getAll().forEach(t => t.kill())
      renderer.dispose()
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement)
    }
  }, [])

  return (
    <div
      ref={mountRef}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
      }}
    />
  )
}
