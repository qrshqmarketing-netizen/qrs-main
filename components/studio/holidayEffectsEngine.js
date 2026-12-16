import * as THREE from 'three';

function makeFlakeTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 32;
  canvas.height = 32;
  const ctx = canvas.getContext('2d');
  const glow = ctx.createRadialGradient(16, 16, 0, 16, 16, 15);
  glow.addColorStop(0, 'rgba(255,255,255,.34)');
  glow.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 32, 32);
  ctx.translate(16, 16);
  ctx.strokeStyle = 'rgba(255,255,255,.98)';
  ctx.lineWidth = 1.25;
  ctx.lineCap = 'round';
  for (let arm = 0; arm < 6; arm += 1) {
    ctx.save();
    ctx.rotate((Math.PI * 2 * arm) / 6);
    ctx.beginPath();
    ctx.moveTo(0, 3);
    ctx.lineTo(0, -10);
    ctx.moveTo(0, -5);
    ctx.lineTo(-3, -8);
    ctx.moveTo(0, -5);
    ctx.lineTo(3, -8);
    ctx.moveTo(0, -8);
    ctx.lineTo(-1.6, -9.6);
    ctx.moveTo(0, -8);
    ctx.lineTo(1.6, -9.6);
    ctx.stroke();
    ctx.restore();
  }
  ctx.beginPath();
  ctx.arc(0, 0, 1.8, 0, Math.PI * 2);
  ctx.fillStyle = '#fff';
  ctx.fill();
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createLayer({ count, size, speed, drift, opacity, color, texture, width, height, z }) {
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 3);
  const speeds = new Float32Array(count);
  const drifts = new Float32Array(count);
  const phases = new Float32Array(count);
  for (let i = 0; i < count; i += 1) {
    positions[i * 3] = (Math.random() - 0.5) * width;
    positions[i * 3 + 1] = (Math.random() - 0.5) * height;
    positions[i * 3 + 2] = z;
    speeds[i] = speed * (0.55 + Math.random() * 0.9);
    drifts[i] = drift * (0.45 + Math.random() * 1.1);
    phases[i] = Math.random() * Math.PI * 2;
  }
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const material = new THREE.PointsMaterial({
    color,
    map: texture,
    size,
    sizeAttenuation: false,
    transparent: true,
    opacity,
    alphaTest: 0.015,
    depthWrite: false,
    blending: THREE.NormalBlending,
  });
  return { geometry, material, points: new THREE.Points(geometry, material), speeds, drifts, phases };
}

export function createHolidaySnow(canvas, { reducedMotion = false, onBuild = () => {} } = {}) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  } catch {
    return null;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 2400);
  camera.position.z = 1200;
  const texture = makeFlakeTexture();
  let width = 1;
  let height = 1;
  let layers = [];
  let raf = 0;
  let last = 0;
  let clock = 0;
  let buildClock = reducedMotion ? 32 : 0;
  let lastBuildUpdate = 0;
  const updateBuild = (elapsed) => {
    const progress = Math.min(1, elapsed / 240);
    onBuild(0.1 + 0.9 * (progress * progress * (3 - 2 * progress)));
  };
  updateBuild(buildClock);

  const makeLayers = () => {
    layers.forEach(({ geometry, material, points }) => {
      scene.remove(points);
      geometry.dispose();
      material.dispose();
    });
    const density = width < 700 ? 0.7 : 1;
    layers = [
      createLayer({ count: Math.round(82 * density), size: 3.4, speed: 13, drift: 5, opacity: 0.36, color: '#e9f2fb', texture, width, height, z: -260 }),
      createLayer({ count: Math.round(120 * density), size: 5.4, speed: 25, drift: 12, opacity: 0.45, color: '#f3f8ff', texture, width, height, z: -120 }),
      createLayer({ count: Math.round(94 * density), size: 8.2, speed: 37, drift: 19, opacity: 0.5, color: '#ffffff', texture, width, height, z: 0 }),
      createLayer({ count: Math.round(16 * density), size: 4.6, speed: 12, drift: 4, opacity: 0.25, color: '#efd49b', texture, width, height, z: 30 }),
    ];
    layers.forEach((layer) => scene.add(layer.points));
  };

  const draw = (dt = 0) => {
    if (dt && !reducedMotion) {
      clock += dt;
      buildClock += dt;
      if (clock - lastBuildUpdate > 1.3) {
        updateBuild(buildClock);
        lastBuildUpdate = clock;
      }
      layers.forEach((layer) => {
        const position = layer.geometry.attributes.position;
        const values = position.array;
        for (let i = 0; i < layer.speeds.length; i += 1) {
          const x = i * 3;
          const y = x + 1;
          values[y] -= layer.speeds[i] * dt;
          values[x] += (layer.drifts[i] + Math.sin(clock * 0.72 + layer.phases[i]) * layer.drifts[i] * 0.4) * dt;
          if (values[y] < -height / 2 - 18) {
            values[y] = height / 2 + 18;
            values[x] = (Math.random() - 0.5) * width;
          }
          if (values[x] > width / 2 + 12) values[x] = -width / 2 - 12;
        }
        position.needsUpdate = true;
      });
    }
    renderer.render(scene, camera);
  };

  const loop = (now) => {
    raf = requestAnimationFrame(loop);
    if (now - last < 1000 / 30) return;
    const dt = Math.min(0.06, (now - (last || now)) / 1000);
    last = now;
    draw(dt || 1 / 30);
  };
  let visible = true;
  const onVisibility = () => {
    if ((!visible || document.hidden) && raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    } else if (visible && !document.hidden && !reducedMotion && !raf) {
      last = 0;
      raf = requestAnimationFrame(loop);
    }
  };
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
    makeLayers();
    draw();
  };
  resize();
  if (!reducedMotion && !document.hidden) raf = requestAnimationFrame(loop);

  return {
    resize,
    setVisible(next) {
      if (next === visible) return;
      visible = next;
      onVisibility();
    },
    destroy() {
      if (raf) cancelAnimationFrame(raf);
      document.removeEventListener('visibilitychange', onVisibility);
      layers.forEach(({ geometry, material, points }) => {
        scene.remove(points);
        geometry.dispose();
        material.dispose();
      });
      texture.dispose();
      renderer.dispose();
      renderer.forceContextLoss?.();
    },
  };
}
