import * as THREE from 'three';

/**
 * Create a premium Three.js scene with realistic lighting
 */
export const createScene = () => {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0a0a0a);
  scene.fog = new THREE.Fog(0x0a0a0a, 100, 400);
  return scene;
};

/**
 * Create and setup camera for cinematic experience
 */
export const createCamera = (width, height) => {
  const camera = new THREE.PerspectiveCamera(
    75, // FOV
    width / height,
    0.1,
    1000
  );
  camera.position.set(0, 0, 15);
  return camera;
};

/**
 * Create premium lighting setup
 */
export const setupLighting = (scene) => {
  // Ambient light - soft overall illumination
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
  scene.add(ambientLight);

  // Main directional light - key light
  const directionalLight = new THREE.DirectionalLight(0x00d9ff, 0.8);
  directionalLight.position.set(10, 20, 15);
  directionalLight.castShadow = true;
  directionalLight.shadow.mapSize.width = 2048;
  directionalLight.shadow.mapSize.height = 2048;
  directionalLight.shadow.camera.far = 100;
  directionalLight.shadow.camera.left = -50;
  directionalLight.shadow.camera.right = 50;
  directionalLight.shadow.camera.top = 50;
  directionalLight.shadow.camera.bottom = -50;
  scene.add(directionalLight);

  // Fill light - accent light
  const fillLight = new THREE.DirectionalLight(0xff006e, 0.3);
  fillLight.position.set(-10, 15, 10);
  scene.add(fillLight);

  // Point light - glow effect
  const pointLight = new THREE.PointLight(0x00d9ff, 0.5);
  pointLight.position.set(5, 5, 5);
  scene.add(pointLight);

  return {
    ambientLight,
    directionalLight,
    fillLight,
    pointLight,
  };
};

/**
 * Create a floating cube with gradient material
 */
export const createFloatingCube = (size = 2, position = [0, 0, 0]) => {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  // Create gradient
  const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  gradient.addColorStop(0, '#00d9ff');
  gradient.addColorStop(0.5, '#c084fc');
  gradient.addColorStop(1, '#ff006e');

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const texture = new THREE.CanvasTexture(canvas);
  const material = new THREE.MeshStandardMaterial({
    map: texture,
    metalness: 0.8,
    roughness: 0.2,
    emissive: 0x00d9ff,
    emissiveIntensity: 0.2,
  });

  const geometry = new THREE.BoxGeometry(size, size, size);
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(...position);
  mesh.castShadow = true;
  mesh.receiveShadow = true;

  return mesh;
};

/**
 * Create a floating sphere with glow
 */
export const createFloatingSphere = (radius = 1.5, position = [0, 0, -5]) => {
  const material = new THREE.MeshStandardMaterial({
    color: 0x00d9ff,
    metalness: 0.7,
    roughness: 0.3,
    emissive: 0x00d9ff,
    emissiveIntensity: 0.3,
  });

  const geometry = new THREE.SphereGeometry(radius, 64, 64);
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(...position);
  mesh.castShadow = true;
  mesh.receiveShadow = true;

  return mesh;
};

/**
 * Create ambient particles for atmosphere
 */
export const createParticles = (count = 100) => {
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 3);

  for (let i = 0; i < count * 3; i += 3) {
    positions[i] = (Math.random() - 0.5) * 100;
    positions[i + 1] = (Math.random() - 0.5) * 100;
    positions[i + 2] = (Math.random() - 0.5) * 100;
  }

  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  const material = new THREE.PointsMaterial({
    color: 0x00d9ff,
    size: 0.2,
    sizeAttenuation: true,
    transparent: true,
    opacity: 0.3,
  });

  const particles = new THREE.Points(geometry, material);
  return particles;
};

/**
 * Create a torus knot for visual interest
 */
export const createTorusKnot = (position = [0, 0, -10]) => {
  const geometry = new THREE.TorusKnotGeometry(10, 3, 100, 16);
  const material = new THREE.MeshStandardMaterial({
    color: 0xc084fc,
    metalness: 0.6,
    roughness: 0.4,
    emissive: 0xc084fc,
    emissiveIntensity: 0.2,
  });

  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(...position);
  mesh.castShadow = true;
  mesh.receiveShadow = true;

  return mesh;
};

/**
 * Setup renderer with optimal settings
 */
export const createRenderer = (width, height, canvas = null) => {
  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    canvas,
    powerPreference: 'high-performance',
  });

  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // Cap at 2x for performance
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1;

  return renderer;
};

/**
 * Animate objects with continuous rotation
 */
export const animateObject = (object, rotationSpeed = 0.01) => {
  object.rotation.x += rotationSpeed;
  object.rotation.y += rotationSpeed * 1.2;
};

/**
 * Create smooth camera movement
 */
export const smoothCameraMovement = (camera, target, duration = 1) => {
  const startPos = {
    x: camera.position.x,
    y: camera.position.y,
    z: camera.position.z,
  };

  const startTime = Date.now();

  const animate = () => {
    const elapsed = (Date.now() - startTime) / 1000;
    const progress = Math.min(elapsed / duration, 1);

    const easeProgress = progress < 0.5
      ? 2 * progress * progress
      : -1 + (4 - 2 * progress) * progress; // easeInOutQuad

    camera.position.x = startPos.x + (target.x - startPos.x) * easeProgress;
    camera.position.y = startPos.y + (target.y - startPos.y) * easeProgress;
    camera.position.z = startPos.z + (target.z - startPos.z) * easeProgress;

    if (progress < 1) {
      requestAnimationFrame(animate);
    }
  };

  animate();
};

/**
 * Update renderer size on window resize
 */
export const handleWindowResize = (camera, renderer, width, height) => {
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderer.setSize(width, height);
};

/**
 * Create a glowing ring effect
 */
export const createGlowingRing = (innerRadius = 8, outerRadius = 10, position = [0, 0, -15]) => {
  const geometry = new THREE.RingGeometry(innerRadius, outerRadius, 64);
  const material = new THREE.MeshStandardMaterial({
    color: 0x00d9ff,
    metalness: 0.8,
    roughness: 0.2,
    emissive: 0x00d9ff,
    emissiveIntensity: 0.4,
    side: THREE.DoubleSide,
  });

  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(...position);
  mesh.rotation.x = Math.PI * 0.3;

  return mesh;
};

/**
 * Dispose of scene resources
 */
export const disposeScene = (scene) => {
  scene.traverse((object) => {
    if (object.geometry) object.geometry.dispose();
    if (object.material) {
      if (Array.isArray(object.material)) {
        object.material.forEach((mat) => mat.dispose());
      } else {
        object.material.dispose();
      }
    }
  });
};
