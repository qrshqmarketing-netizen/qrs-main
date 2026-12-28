// "A multi-family property is really a collection of roofs": our drone goes from building to building, each roof gets its own sign (maintain, repair, replace), and
// at the end the findings are one report for the board (HOA & Multi-Family page, beside the introduction). Every pose follows from the clock.
import { Group, Mesh, TorusGeometry, Vector3 } from 'three';
import { clamp, mix, orbit, outBack, smooth, world } from './kit';
import { GOLD, drone, light } from './roof';
import { FINDINGS, REPORT, V, flag, property, sheet, string } from './property';

const LOOP = 19, STILL = 14.6, STEP = 1.55;

export default function community(kit) {
  const w = world({ fov: 26, sun: [-5.2, 5.6, 4.6], reach: 5.1, power: 2.9, map: 2048, small: kit.small, color: '#ffd7a8' }); w.scene.environmentIntensity = 0.58; const lot = property(kit, { still: 1 }); w.scene.add(lot); const u = lot.userData; const add = (...m) => w.scene.add(...m);
  const ORDER = [0, 1, 3, 4, 5, 2], KEY = ['A', 'B', 'C', 'D', 'car', 'club'], RISE = [1.0, 1.0, 0.95, 0.95, 0.75, 1.25]; const spots = ORDER.map((n, i) => { const [name, word] = FINDINGS[n], p = u.tops[KEY[n]].clone(), f = flag(name, word, name.length < 2 ? 1.12 : 1.06), s = string(0.009), m = light(GOLD, 0), q = new Mesh(new TorusGeometry(0.34, 0.014, 10, 56), m); q.rotation.x = Math.PI / 2; m.depthTest = false; q.renderOrder = 6; add(f, s, q); return { f, s, q, m, p, to: p.clone().add(V(0, RISE[n], 0)), t: 1.1 + i * STEP }; });
  const fly = drone({ s: 1.5 }); add(fly); const page = new Group(), paper = sheet(780, 1000, 1.7, 2.18, REPORT); page.add(paper); add(page);
  const cam = orbit(w.camera, { yaw: 0.2, pitch: 0.6, dist: 14.6, look: [0, 0.62, 0.05], sway: 0.13, drift: 0.045 }); const a = new Vector3(), b = new Vector3(), home = V(-4.0, 3.0, 2.8);
  const pose = (c, t, dt) => {
    u.tick(t); const out = 1 - smooth(LOOP - 0.8, LOOP - 0.1, c), done = smooth(10.6, 11.9, c) * out; let i = -1; spots.forEach((s, n) => { if (c > s.t - 0.75) i = n; });
    const from = i > 0 ? spots[i - 1].p : home, to = i < 0 ? home : spots[i].p, k = i < 0 ? 0 : smooth(spots[i].t - 0.75, spots[i].t, c); a.copy(from); if (i > 0) a.y += 1.05; b.copy(to); if (i >= 0) b.y += 1.05; fly.position.copy(a).lerp(b, k); fly.position.y += Math.sin(k * Math.PI) * 0.3; const off = smooth(10.2, 11.8, c); fly.position.lerp(V(-3.4, 3.5, -1.6), off); fly.rotation.y = 0.4 + 0.3 * Math.sin(t * 0.5); fly.userData.fly(t, dt); const down = i >= 0 ? smooth(spots[i].t - 0.15, spots[i].t + 0.1, c) * (1 - smooth(spots[i].t + 0.65, spots[i].t + 0.8, c)) * (1 - off) : 0; fly.userData.aim(Math.max(0.1, fly.position.y - (i < 0 ? 0 : spots[i].p.y)), 0.36, down * 0.8); fly.userData.cone.visible = down > 0.02;
    spots.forEach((s, n) => { const e = smooth(s.t + 0.35, s.t + 1.1, c) * out, r = smooth(s.t - 0.1, s.t + 0.3, c) * out; s.q.visible = r > 0.01; s.q.position.copy(s.p).setY(s.p.y + 0.12); s.m.opacity = r * mix(1, 0.55, smooth(s.t + 1, s.t + 2, c)); s.q.scale.setScalar(1.5 - 0.5 * outBack(r) + 0.03 * Math.sin(t * 3 + n)); s.f.visible = e > 0.01; s.f.position.copy(s.p).lerp(s.to, outBack(e)); s.f.position.y += 0.012 * Math.sin(t * 1.4 + n); s.f.quaternion.copy(w.camera.quaternion); s.f.scale.setScalar(Math.max(0.01, e)); s.s.userData.set(s.p, s.f.position, e * 0.8); });
    page.visible = done > 0.01; page.position.set(3.05, mix(1.4, 3.05, outBack(done)), -2.2); page.quaternion.copy(w.camera.quaternion); page.rotateZ(-0.035); page.rotateY(-0.12); page.scale.setScalar(Math.max(0.01, done)); const back = smooth(9.5, 12, c) * out; cam.to.look[1] = 0.62 + 0.72 * back; cam.to.dist = 14.6 + 1.1 * back;
  };
  let clock = 0; return { scene: w.scene, camera: w.camera, moving: true, set() {}, size(cw, ch) { cam.fit = clamp(1.36 / (cw / ch), 0.94, 1.5); }, update(t, dt, p, still) { cam(t, dt, p, still); w.camera.updateMatrixWorld(); clock += dt; pose(still ? STILL : clock % LOOP, still ? 3 : t, dt); if (still) cam(t, dt, p, still); } };
}
