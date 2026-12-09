import * as THREE from 'three';
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js';

export async function createLogoParallax(canvas, { reducedMotion = false, svgUrl }) {
  let response;
  let svg;
  let renderer;
  try {
    response = await fetch(svgUrl, { cache: 'force-cache' });
    if (!response.ok) return null;
    svg = new SVGLoader().parse(await response.text());
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  } catch {
    return null;
  }

  const shapes = svg.paths.flatMap((path) => path.toShapes());
  if (!shapes.length) {
    renderer.dispose();
    return null;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.35));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.25;
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 5000);
  camera.position.z = 1800;

  const geometry = new THREE.ExtrudeGeometry(shapes, {
    depth: 18,
    bevelEnabled: true,
    bevelSegments: 4,
    steps: 1,
    bevelSize: 2.4,
    bevelThickness: 2.8,
    curveSegments: 2,
  });
  geometry.computeBoundingBox();
  geometry.center();

  const gold = new THREE.MeshPhysicalMaterial({
    color: '#d4aa49',
    metalness: 0.82,
    roughness: 0.24,
    clearcoat: 0.75,
    clearcoatRoughness: 0.2,
    emissive: '#5b3b09',
    emissiveIntensity: 0.28,
    transparent: true,
    opacity: 0.42,
    side: THREE.DoubleSide,
  });
  const mark = new THREE.Group();
  mark.add(new THREE.Mesh(geometry, gold));
  scene.add(mark);

  scene.add(new THREE.AmbientLight('#f4d58a', 1.2));
  const keyLight = new THREE.DirectionalLight('#fff0c8', 3.5);
  keyLight.position.set(-500, 800, 1000);
  scene.add(keyLight);
  const rimLight = new THREE.DirectionalLight('#d4b572', 2.2);
  rimLight.position.set(800, -250, 700);
  scene.add(rimLight);
  const glint = new THREE.PointLight('#fff8e7', 1100, 2400, 2);
  scene.add(glint);

  let width = 1;
  let height = 1;
  let visible = true;
  let raf = 0;
  let last = 0;
  let clock = 0;
  let progress = 0.5;

  const draw = () => {
    const scale = Math.min(width * (width < 700 ? 1.22 : 0.74) / 700, height * 1.4 / 368);
    mark.scale.set(scale, -scale, scale);
    mark.position.set(width * 0.27, (0.5 - progress) * height * 0.2, 0);
    mark.rotation.set(0.12 + (progress - 0.5) * 0.12, -0.22 + (progress - 0.5) * 0.28, 0.035);
    glint.position.set(width * (0.52 + Math.sin(clock * 0.32) * 0.2), height * 0.3, 360);
    renderer.render(scene, camera);
  };

  const loop = (now) => {
    raf = requestAnimationFrame(loop);
    if (now - last < 1000 / 30) return;
    last = now;
    clock += 1 / 30;
    draw();
  };
  const play = () => {
    if (!reducedMotion && visible && !document.hidden && !raf) raf = requestAnimationFrame(loop);
  };
  const pause = () => {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  };
  const onVisibility = () => (document.hidden ? pause() : play());
  document.addEventListener('visibilitychange', onVisibility);

  const resize = () => {
    width = Math.max(1, canvas.clientWidth);
    height = Math.max(1, canvas.clientHeight);
    renderer.setSize(width, height, false);
    camera.left = -width / 2;
    camera.right = width / 2;
    camera.top = height / 2;
    camera.bottom = -height / 2;
    camera.updateProjectionMatrix();
    draw();
  };
  resize();
  play();

  return {
    resize,
    setVisible(value) {
      visible = value;
      value ? play() : pause();
    },
    setScroll(value) {
      progress = reducedMotion ? 0.5 : Math.max(0, Math.min(1, value));
      draw();
    },
    destroy() {
      pause();
      document.removeEventListener('visibilitychange', onVisibility);
      geometry.dispose();
      gold.dispose();
      renderer.dispose();
      renderer.forceContextLoss?.();
    },
  };
}
