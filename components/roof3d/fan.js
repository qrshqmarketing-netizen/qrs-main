// The eleven cool roof colors as a fan of real shingle samples on a brass pin (Shingle Roofing page, beside the introduction). It opens once, then one
// sample after another slides out into the light. `state` is the list of colors ([{ name, hex }]); the name on show goes into the picture's label.
import { CylinderGeometry, Group, Mesh } from 'three';
import { BRASS, block, clamp, orbit, outBack, plain, prism, smooth, surfaceMaterial, world } from './kit';
import { GOLD, floorShadow, light, shingles } from './roof';
import { tones } from './studio';

const STAY = 2.6, W = 0.62, H = 1.62, IN = 0.42, STEP = 0.029;
export default function fan(kit, list) {
  const w = world({ fov: 25, sun: [-3.2, 5.4, 4.6], reach: 3, power: 3.2, small: kit.small, color: '#fff2e0' });
  w.scene.environmentIntensity = 0.78;
  const root = new Group(); w.scene.add(root);
  root.add(floorShadow(8, 6, -0.2, 0.34));
  const hand = new Group(); hand.rotation.x = 0.62; hand.position.set(0, 0.02, 1.0); root.add(hand);
  const board = plain('#0c2747', 0.42, 0.1), brass = BRASS(); const shingle = surfaceMaterial(kit, 'shingle', '#fff', { scale: 1.5, bump: 1.25 });
  const n = list.length;
  const cards = list.map((c, i) => {
    const g = new Group(), slide = new Group(); g.add(slide);
    const back = new Mesh(prism([[-0.06, 0.09], [0.06, 0.09], [W / 2, -IN - 0.08], [W / 2, -IN - H], [-W / 2, -IN - H], [-W / 2, -IN - 0.08]], { h: 0.014, bevel: 0.004, shade: 0.7, bottom: true }), board); back.position.y = 0.014; back.castShadow = back.receiveShadow = true;
    const f = shingles(kit, [[0, 0], [W - 0.05, 0], [W - 0.05, H - 0.32], [0, H - 0.32]], { expo: 0.158, wide: 0.2, thick: 0.007, over: 0, colors: tones(c.hex), seed: 4 + i * 3, material: shingle });
    f.position.set(-(W - 0.05) / 2, 0.014, -IN - 0.28);
    const m = light(GOLD, 0); const line = block(W - 0.05, 0.004, 0.012, m, 0, 0.014, -IN - 0.2, { bevel: 0.002 });
    slide.add(back, f, line, block(W, 0.018, 0.016, brass, 0, 0, -IN - H + 0.004, { bevel: 0.003 }));
    g.position.y = i * STEP; hand.add(g);
    return { g, slide, m, a: ((i / (n - 1)) * 2 - 1) * -1.02 };
  });
  const pin = new Mesh(new CylinderGeometry(0.085, 0.085, n * STEP + 0.07, 40), brass); pin.position.y = (n * STEP) / 2; pin.castShadow = true; hand.add(pin);
  const cap = new Mesh(new CylinderGeometry(0.052, 0.062, 0.03, 40), plain('#f3d694', 0.2, 1)); cap.position.y = n * STEP + 0.045; hand.add(cap);
  const cam = orbit(w.camera, { yaw: 0.1, pitch: 0.6, dist: 7.7, look: [0.05, 0.36, 0.16], sway: 0.3, drift: 0.09 });
  let now = 0, clock = 0, said = -1;
  return {
    scene: w.scene, camera: w.camera, moving: true, set() {},
    size(cw, ch) { cam.fit = clamp(1.24 / (cw / ch), 0.94, 1.5); },
    pins(cw, ch, el) { if (said === now) return; said = now; const e = el.querySelector('[data-name]'); if (e) e.textContent = list[now].name; el.parentElement?.querySelectorAll('[data-chip]').forEach((c, i) => c.toggleAttribute('data-on', i === now)); },
    update(t, dt, p, still) {
      cam(t, dt, p, still); clock += dt;
      const open = still ? 1 : outBack(clamp(clock / 1.9)); const c = still ? 7.9 * STAY : Math.max(0, clock - 1.9); now = Math.floor(c / STAY) % n; const u = (c % STAY) / STAY;
      cards.forEach((q, i) => {
        const out = i === now && (still || clock > 1.9) ? (still ? 1 : smooth(0, 0.2, u) * (1 - smooth(0.84, 1, u))) : 0;
        q.g.rotation.y = q.a * open + 0.006 * Math.sin(t * 0.9 + i * 0.6); q.slide.position.set(0, out * 0.05, -out * 0.3); q.m.opacity = out; q.slide.rotation.x = out * 0.05;
      });
      hand.position.y = 0.02 + 0.018 * Math.sin(t * 0.8);
    },
  };
}
