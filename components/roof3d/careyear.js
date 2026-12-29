// "Two visits, timed to the season" (Maintenance Plans page): a home in the middle of a year. A gold bead goes round the twelve months; the light, the leaves and the
// rain follow it, and at September and October, and at May and June, our roofer is on the roof. Every pose follows from the clock.
import { Color, Mesh, SphereGeometry, TorusGeometry } from 'three';
import { BRASS, bulb, clamp, glow, orbit, plain, smooth, world } from './kit';
import { floorShadow, light, rain } from './roof';
import { box, person } from './flat';
import { craftsman, plot } from './houses';
import { V, disc, flock, sheet, FONT } from './careparts';

const LOOP = 26, STILL = 3.9, R = 2.12; const MON = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'], HIT = [8, 9, 4, 5]; const ang = (m) => ((m - 6.5) * Math.PI) / 6, on = (m, r, y) => V(-Math.sin(ang(m)) * r, y, Math.cos(ang(m)) * r);
export default function careyear(kit) {
  const w = world({ fov: 26, sun: [-3.6, 5.0, 4.2], reach: 3.2, power: 3, small: kit.small, color: '#ffe0b4' }); const add = (...m) => w.scene.add(...m); add(floorShadow(9, 9, -0.34, 0.42)); const navy = plain('#0c3158', 0.42, 0.35), brass = BRASS();
  add(disc(2.52, 0.2, navy, -0.13, 2.46), disc(2.56, 0.03, brass, -0.29)); for (const r of [1.78, 2.46]) { const t = new Mesh(new TorusGeometry(r, 0.012, 10, 160).rotateX(Math.PI / 2), brass); t.position.y = -0.128; add(t); }
  const plates = MON.map((n, m) => { const hit = HIT.includes(m); const s = sheet(0.74, 0.32, (g, W, H) => { g.fillStyle = hit ? '#0b1a2b' : '#dfe7ef'; g.font = `600 ${H * 0.52}px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.letterSpacing = '26px'; g.fillText(n, W / 2 + 13, H / 2 + 8); }, { bg: hit ? '#e2b552' : '#123c68', lit: true }); s.rotation.set(-Math.PI / 2, 0, -ang(m)); s.position.copy(on(m, R, hit ? -0.088 : -0.118)); s.receiveShadow = true; if (hit) { const b = box(-0.385, 0.385, -0.13, -0.092, -0.175, 0.175, brass); const g = b; g.rotation.y = -ang(m); const p = on(m, R, 0); g.position.x = p.x; g.position.z = p.z; add(g); } add(s); return s; }); void plates;
  const lot = plot(kit, 2.36, 2.36, { seed: 4, count: 4200, skip: (x, z) => Math.abs(x) < 1.0 && z > -0.62 && z < 0.55 }); lot.scale.set(1.02, 1, 1.02); add(lot); const home = craftsman(kit); home.scale.setScalar(0.84); add(home); const [main] = home.userData.roofs; const T = Math.tan(main.pitch), topY = (z) => (0.7 + (0.8 - z / 0.84) * T) * 0.84;
  const bead = new Mesh(new SphereGeometry(0.07, 28, 20), bulb('#ffcf6b', 2.4)), halo = glow(0.9, 0, 0, 0, '#ffbe55', 0.7); add(bead, halo); const sun = new Mesh(new SphereGeometry(0.2, 32, 22), bulb('#ffd98c', 2)), sunG = glow(2.4, 0, 0, 0, '#ffb84d', 0.6); add(sun, sunG); const wet = rain(420, [-1.25, 1.25], [-1.25, 1.25], 2.9, { len: 0.16, speed: 4.6, wind: 0.1 }); add(wet);
  const leaves = flock(90, { seed: 8, size: 1.15 }); add(leaves); const man = person({ coat: '#1d4f82', hat: '#f1c04b', s: 1.5 }); add(man); const key = w.key, warm = new Color('#ffe0b4'), grey = new Color('#aebfd2'), gold = light('#ffc75c', 0); const rim = new Mesh(new TorusGeometry(1.72, 0.014, 10, 160).rotateX(Math.PI / 2), gold); rim.position.y = -0.1; add(rim);
  const cam = orbit(w.camera, { yaw: 0.0, pitch: 0.52, dist: 10.2, look: [0, 0.5, 0.08], sway: 0.2, drift: 0.1 });
  return { scene: w.scene, camera: w.camera, moving: true, size(cw, ch) { cam.fit = clamp(1.32 / (cw / ch), 0.98, 1.5); },
    update(t, dt, p, still) {
      cam(t, dt, p, still); const c = still ? STILL : t % LOOP; /* the bead waits a while at each visit: 7.6 to 9.6, then round to 4 and 5 */
      const m = c < 1.2 ? 7.2 + c * 0.75 : c < 7 ? 8.1 + ((c - 1.2) / 5.8) * 1.0 : c < 14 ? 9.1 + smooth(7, 14, c) * 6.95 : c < 20 ? 16.05 + ((c - 14) / 6) * 1.0 : 17.05 + smooth(20, LOOP, c) * 2.15; const mm = m % 12;
      const a = on(mm, 2.62, -0.03); bead.position.copy(a); halo.position.copy(a); const v1 = smooth(1.2, 2, c) * (1 - smooth(6.4, 7.2, c)), v2 = smooth(14, 14.8, c) * (1 - smooth(19.4, 20.2, c)), visit = Math.max(v1, v2); const wint = smooth(9.9, 10.9, m) * (1 - smooth(14.2, 15.4, m));
      wet.userData.set(t, wint); key.color.copy(warm).lerp(grey, wint); key.intensity = 3.1 - wint * 1.9; w.scene.environmentIntensity = 0.66 - wint * 0.2; const sa = ((mm - 6.5) / 12) * Math.PI * 2, sh = 1.75 + 0.4 * Math.cos(sa); sun.position.set(-1.7 + 0.3 * Math.sin(sa), sh, -1.5); sunG.position.copy(sun.position); sun.scale.setScalar(Math.max(0.001, 1 - wint)); sunG.material.opacity = 0.55 * (1 - wint);
      gold.opacity = visit * (0.75 + 0.2 * Math.sin(t * 3)); /* leaves come down before each visit and are swept off the front edge */
      const fall = Math.max(smooth(0, 1.4, c) * (c < 13 ? 1 : 0), smooth(11.8, 13.8, c)), off = c < 13 ? smooth(2.6, 6.2, c) : smooth(15.2, 18.8, c), gone = (c > 6.8 && c < 11.8) || c > 19.4; leaves.userData.run((i, k) => { if (gone) return null; const x = -0.98 + k[0] * 1.96, z = -0.02 + k[1] * 0.62, land = clamp(fall * 1.7 - k[2] * 0.7), sw = clamp(off * 1.6 - (k[0] * 0.6)), y0 = topY(z) + 0.02; if (land <= 0) return null; const zz = z + sw * sw * 0.62, y = zz < 0.67 ? topY(zz) + 0.02 : topY(0.67) - (zz - 0.67) * 4.2; return y < 0 ? null : [x + (1 - land) * 0.3, y + (1 - land) * 0.9 + 0 * y0, zz, k[2] * 6 + (1 - land) * 5 + sw * 4]; });
      const u = c < 13 ? smooth(2.2, 6.2, c) : smooth(14.8, 18.8, c), x = -0.85 + u * 1.65; man.visible = visit > 0.02; man.position.set(x, topY(0.16) + 0.0 + (1 - visit) * 0.8, 0.16); man.scale.setScalar(1.5 * Math.max(0.01, visit)); man.rotation.y = 1.15; man.userData.walk(t, u > 0 && u < 1 ? 0.8 : 0);
    } };
}
