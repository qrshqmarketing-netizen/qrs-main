// The 3D engine of the Residential Roofing page (owner, December 28 2026: "make the images into three js or webgl … represent the section/tab instead of
// the images"), first made for the GCR pavers page. Fetched by RoofScene.jsx only when a scene is about to scroll into view. One WebGL context draws
// every scene and copies it onto that scene's own canvas, so the page never holds more than one; textures and light are made once and shared. Only
// scenes on screen are drawn, and the resolution steps down by itself on a slow device. No pictures are downloaded: every surface is made on the GPU.
import {
  ACESFilmicToneMapping, AmbientLight, BoxGeometry, BufferAttribute, BufferGeometry, Color, LinearFilter, LinearMipmapLinearFilter, Mesh,
  MeshBasicMaterial, NoColorSpace, OrthographicCamera, PCFShadowMap, PMREMGenerator, RepeatWrapping, Scene, ShaderMaterial, SphereGeometry, BackSide,
  UnsignedByteType, WebGLRenderTarget, WebGLRenderer,
} from 'three';

const NOISE = `
float hh(vec2 p,float s){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)+s*.137);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 u,float f,float s){vec2 p=u*f,i=floor(p),t=fract(p);t=t*t*t*(t*(t*6.-15.)+10.);
return mix(mix(hh(mod(i,f),s),hh(mod(i+vec2(1,0),f),s),t.x),mix(hh(mod(i+vec2(0,1),f),s),hh(mod(i+1.,f),s),t.x),t.y);}
float fb(vec2 u,float f,float s){float a=.5,r=0.;for(int i=0;i<5;i++){r+=a*vn(u,f,s+float(i));f*=2.;a*=.5;}return r;}
vec3 wo(vec2 u,float f,float s){vec2 p=u*f,i=floor(p),t=fract(p);float a=9.,b=9.,id=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),c=mod(i+g,f);
vec2 o=vec2(hh(c,s),hh(c,s+7.));float d=length(g+o-t);if(d<a){b=a;a=d;id=hh(c,s+3.);}else if(d<b)b=d;}return vec3(a,b,id);}`;

// Height and colour (a multiplier near 1) of every surface; tiles without a seam
const SURFACES = {
  // mineral granules, a few brighter ones, tar showing between them
  shingle: `vec3 g=wo(u,150.,3.);float d=smoothstep(.62,.1,g.x);h=d*.8+.2*fb(u,9.,1.);float v=.74+.5*(g.z-.5)+.22*(fb(u,5.,11.)-.5);v*=mix(.55,1.,d);c=vec3(v);c=mix(c,vec3(1.5,1.46,1.38)*v,step(.93,g.z)*.6);c*=mix(vec3(1.04,1.,.95),vec3(.96,1.,1.05),vn(u,4.,21.));r=.93;`,
  // cap sheet: finer, paler granules
  sheet: `vec3 g=wo(u,190.,5.);float d=smoothstep(.7,.1,g.x);h=d*.6+.3*fb(u,4.,1.);float v=.93+.16*(g.z-.5)+.09*(fb(u,4.,9.)-.5);c=vec3(v)*mix(.9,1.,d);r=.9;`,
  // fired clay: soft mottling, lime bloom, small pits
  clay: `h=.5*fb(u,7.,1.)+.25*vn(u,120.,2.);vec3 g=wo(u,34.,3.);float pit=smoothstep(.2,.05,g.x)*step(.84,g.z);h-=pit*.4;float v=.84+.5*(fb(u,5.,11.)-.5)+.08*(vn(u,140.,4.)-.5);c=vec3(v);
float bl=smoothstep(.56,.76,fb(u,4.,31.));c=mix(c,vec3(1.12,1.2,1.3)*v,bl*.35);c*=1.-pit*.3;r=.78+.14*bl;`,
  // synthetic underlayment: a woven skin with long wrinkles
  felt: `float w=fb(vec2(u.x*1.,u.y),3.,1.);h=.8*w+.1*(sin(u.x*402.)*sin(u.y*402.));float v=.9+.16*(w-.5);c=vec3(v);r=.62+.2*w;`,
  ply: `float w=fb(u,3.,2.);float g=vn(vec2(u.x*.05+.5,u.y),160.,3.)*.6+vn(vec2(u.x*.02+.5,u.y),70.,5.)*.6;float ring=.5+.5*sin((u.y*5.+w*3.2)*6.2831*2.);vec3 k=wo(u,5.,8.);float kn=smoothstep(.13,.02,k.x)*step(.55,k.z);
h=.22*g+.08*ring-kn*.2;float v=.76+.2*g+.13*ring*w;c=vec3(v,v*.97,v*.9);c=mix(c,vec3(.42,.32,.24),kn*.8);r=.8;`,
  wood: `float w=fb(vec2(u.x,u.y),4.,2.);float g=vn(vec2(u.x*.04+.5,u.y),200.,3.)*.6+vn(vec2(u.x*.02+.5,u.y),90.,5.)*.6;float ring=.5+.5*sin((u.y*8.+w*1.4+.15*sin(u.x*6.2831))*6.2831*2.);
h=.3*g+.12*ring;float v=.66+.34*g+.2*ring*w;c=vec3(v,v*.95,v*.88);r=.62+.2*g;`,
  stucco: `h=.5*fb(u,30.,1.)+.35*fb(u,70.,4.);float v=.95+.08*(fb(u,4.,9.)-.5);c=vec3(v);r=.94;`,
  concrete: `float br=fb(vec2(u.x*1.,u.y),3.,1.);h=.35*br+.22*vn(vec2(u.x*.5+.5,u.y),110.,2.)+.18*vn(u,200.,6.);float v=.86+.26*(fb(u,3.,14.)-.5)+.07*(vn(u,180.,4.)-.5);c=vec3(v)*mix(vec3(1.02,1.,.96),vec3(.97,1.,1.03),vn(u,4.,8.));r=.82+.12*br;`,
  brick: `vec2 q=u*vec2(8.,20.);q.x+=.5*mod(floor(q.y),2.);vec2 f=fract(q);vec2 i=vec2(mod(floor(q.x),8.),floor(q.y));float m=smoothstep(.0,.05,f.x)*smoothstep(1.,.95,f.x)*smoothstep(.0,.13,f.y)*smoothstep(1.,.87,f.y);
h=m*.8+.2*fb(u,40.,2.);float v=.72+.5*hh(i,4.)*.8+.2*(fb(u,30.,3.)-.5);c=mix(vec3(1.05,1.1,1.12),vec3(v,v*.97,v*.95),m);r=.92;`,
  soil: `h=.7*fb(u,8.,1.)+.35*fb(u,40.,3.);vec3 g=wo(u,26.,3.);float p=smoothstep(.36,.2,g.x)*step(.7,g.z);h+=p*.4;float v=.62+.8*(fb(u,14.,9.)-.35);c=vec3(v,v*.97,v*.92);c=mix(c,vec3(1.25,1.2,1.1),p*.5);r=.97;`,
  rock: `h=.8*fb(u,5.,1.)+.3*fb(u,30.,3.);float v=.75+.6*(fb(u,6.,9.)-.4);c=vec3(v);r=.9;`,
};
const BUMP = { shingle: 3.2, sheet: 1.6, clay: 2.2, felt: 1.6, ply: 1, wood: 1.4, stucco: 2.4, concrete: 1.5, brick: 4, soil: 6, rock: 5 };

const FLAT = 'varying vec2 vu;void main(){vu=uv;gl_Position=vec4(position.xy,0.,1.);}';

function bake(renderer, name, size) {
  const quad = new Mesh(new BufferGeometry());
  quad.geometry.setAttribute('position', new BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
  quad.geometry.setAttribute('uv', new BufferAttribute(new Float32Array([0, 0, 2, 0, 0, 2]), 2));
  quad.frustumCulled = false;
  const scene = new Scene(); scene.add(quad);
  const cam = new OrthographicCamera();
  const body = `precision highp float;varying vec2 vu;${NOISE}void surf(vec2 u,out float h,out vec3 c,out float r){${SURFACES[name]}}`;
  const pass = (main) => {
    const t = new WebGLRenderTarget(size, size, { type: UnsignedByteType, wrapS: RepeatWrapping, wrapT: RepeatWrapping, minFilter: LinearMipmapLinearFilter, magFilter: LinearFilter, generateMipmaps: true, depthBuffer: false, colorSpace: NoColorSpace });
    t.texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    quad.material = new ShaderMaterial({ vertexShader: FLAT, fragmentShader: body + main, depthTest: false });
    renderer.setRenderTarget(t); renderer.render(scene, cam);
    quad.material.dispose();
    return t;
  };
  const e = (1 / size).toFixed(6);
  // Colour is kept at half strength so grains brighter than 1 survive 8 bits; materials multiply it back
  const map = pass('void main(){float h,r;vec3 c;surf(vu,h,c,r);gl_FragColor=vec4(clamp(c*.5,0.,1.),1.);}');
  const nrm = pass(`void main(){float a,b,d,r;vec3 c;surf(vu,a,c,r);surf(vu+vec2(${e},0.),b,c,r);surf(vu+vec2(0.,${e}),d,c,r);gl_FragColor=vec4(normalize(vec3(a-b,a-d,${(1 / (BUMP[name] * 1.6)).toFixed(4)}))*.5+.5,1.);}`);
  const rgh = pass('void main(){float h,r;vec3 c;surf(vu,h,c,r);gl_FragColor=vec4(1.,clamp(r,0.,1.),0.,1.);}');
  quad.geometry.dispose();
  return { map: map.texture, normalMap: nrm.texture, roughnessMap: rgh.texture, targets: [map, nrm, rgh] };
}

// The light everything stands in: a cool evening sky, a low warm sun behind soft clouds, a warm bounce from the ground
function environment(renderer) {
  const s = new Scene();
  const dome = new Mesh(new SphereGeometry(20, 32, 16), new ShaderMaterial({ side: BackSide, vertexShader: 'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec3 d;void main(){vec3 n=normalize(d);float y=n.y;vec3 c=mix(vec3(.6,.45,.34),vec3(.16,.23,.36),smoothstep(0.,.55,y));c=mix(c,vec3(.09,.1,.12),smoothstep(.02,-.2,y));
float s=max(0.,dot(n,normalize(vec3(-.75,.34,.5))));c+=vec3(1.,.62,.3)*(pow(s,6.)*1.3+pow(s,60.)*9.);gl_FragColor=vec4(c,1.);}` }));
  s.add(dome);
  const box = (x, y, z, w, h, d, col, k) => { const m = new Mesh(new BoxGeometry(w, h, d), new MeshBasicMaterial({ color: new Color(col).multiplyScalar(k) })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
  box(2, 11, -3, 9, 5, 0.2, '#cfd9ec', 2.2); // the sky's brightest part overhead
  box(12, 3.4, -5, 2, 5, 0.2, '#ffc98a', 4); // a lit window
  s.add(new AmbientLight('#fff', 0));
  const g = new PMREMGenerator(renderer);
  const t = g.fromScene(s, 0.02);
  g.dispose();
  s.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); });
  return t;
}

let shared = null; let none = null;

function create() {
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('webgl2', { antialias: true, alpha: true, depth: true, premultipliedAlpha: true, powerPreference: 'high-performance', failIfMajorPerformanceCaveat: true });
  if (!context) throw new Error('no WebGL');
  const renderer = new WebGLRenderer({ canvas, context });
  const small = window.matchMedia('(max-width: 809px)').matches;
  renderer.setPixelRatio(1);
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.autoClear = false;
  renderer.localClippingEnabled = true; // tiles are cut along the hips
  renderer.setClearColor(0, 0);
  const size = small ? 512 : 1024;
  const textures = {};
  const tex = (name) => { if (!textures[name]) { textures[name] = bake(renderer, name, size); renderer.setRenderTarget(null); } return textures[name]; };
  const env = environment(renderer);
  renderer.setRenderTarget(null);
  const views = new Set();
  let raf = 0; let last = 0; let W = 0; let H = 0; let slow = 0; let quality = 1; let dead = false;
  let calm = 0; let fast = 0; let drops = 0; // no judging of speed before `calm`: building a scene stalls a few frames
  const cap = small ? 1.75 : 2;

  const fit = (v) => {
    if (!v.scene) return;
    const b = v.canvas.getBoundingClientRect();
    const k = Math.min(cap, window.devicePixelRatio || 1) * quality;
    const w = Math.max(2, Math.round(b.width * k)); const h = Math.max(2, Math.round(b.height * k));
    if (v.w === w && v.h === h) return;
    v.w = w; v.h = h; v.canvas.width = w; v.canvas.height = h;
    if (w > W || h > H) { W = Math.max(W, w); H = Math.max(H, h); renderer.setSize(W, H, false); }
    v.scene.size?.(w, h, b.width);
    const c = v.scene.camera; c.aspect = w / h; c.updateProjectionMatrix();
    v.dirty = true;
  };
  const draw = (v) => {
    renderer.shadowMap.needsUpdate = v.scene.moving !== false || v.fresh !== v.scene; v.fresh = v.scene; // shadows are drawn again only while something casts a new one
    renderer.setViewport(0, 0, v.w, v.h); renderer.setScissor(0, 0, v.w, v.h); renderer.setScissorTest(true);
    renderer.clear();
    renderer.render(v.scene.scene, v.scene.camera);
    v.ctx.clearRect(0, 0, v.w, v.h);
    v.ctx.drawImage(canvas, 0, H - v.h, v.w, v.h, 0, 0, v.w, v.h);
    v.dirty = false;
    if (!v.live) { v.live = true; v.onLive?.(); }
    v.after?.(v.scene, v.w, v.h);
  };
  const frame = (now) => {
    raf = 0;
    if (dead) return;
    const gap = now - last; const dt = clampTime(gap / 1000); last = now;
    let any = false;
    for (const v of views) {
      if (!v.on || !v.ready || (v.held && !v.dirty)) continue;
      if (v.still) { if (v.dirty) { v.scene.update(0, 0, v.pointer, true); draw(v); } continue; }
      any = true;
      v.t += dt;
      v.pointer.x += (v.pointer.tx - v.pointer.x) * Math.min(1, dt * 4); v.pointer.y += (v.pointer.ty - v.pointer.y) * Math.min(1, dt * 4);
      v.scene.update(v.t, dt, v.pointer, false);
      draw(v);
    }
    // Slow frames one after another: draw fewer pixels. Four smooth seconds: back up again, unless it was slow twice
    if (any && now > calm) {
      if (gap > 30 && gap < 400) { slow += 1; fast = 0; } else { slow = Math.max(0, slow - 0.5); fast += 1; }
      if (slow > 18 && quality > 0.65) { quality *= 0.8; slow = 0; fast = 0; drops += 1; calm = now + 600; views.forEach(fit); }
      else if (fast > 240 && quality < 1 && drops < 3) { quality = Math.min(1, quality / 0.8); fast = 0; calm = now + 600; views.forEach(fit); }
    }
    if (any && [...views].some((v) => v.on && !v.still && !v.held)) wake();
  };
  const wake = () => { if (!raf && !dead && !document.hidden) raf = requestAnimationFrame(frame); };
  const seen = () => { last = performance.now(); calm = Math.max(calm, last + 500); wake(); };
  document.addEventListener('visibilitychange', seen);

  const api = {
    renderer, env, tex, small,
    async add(target, build, { still = false, state, onLive, onLost, after } = {}) {
      const v = { canvas: target, ctx: target.getContext('2d'), still, t: 0, on: false, held: false, ready: false, dirty: true, live: false, pointer: { x: 0, y: 0, tx: 0, ty: 0 }, onLive, onLost, after, w: 0, h: 0 };
      views.add(v);
      calm = performance.now() + 4000;
      v.scene = await build(api, state); // a scene with photos in it waits for them
      if (dead) return null;
      v.scene.scene.environment = env.texture;
      fit(v);
      if (state !== undefined) v.scene.set?.(state, true);
      try { await renderer.compileAsync(v.scene.scene, v.scene.camera); } catch { /* the first frame compiles it instead */ }
      if (dead) return null;
      v.ready = true; calm = performance.now() + 1500; slow = 0; wake();
      return {
        view: v,
        show(on) { if (v.on === on) return; v.on = on; if (on) { fit(v); seen(); } },
        set(s) { v.scene.set?.(s, still); v.dirty = true; wake(); },
        hold(h) { v.held = h; if (!h) seen(); },
        resize() { fit(v); wake(); },
        point(x, y) { v.pointer.tx = x; v.pointer.ty = y; },
        // Keeps the last frame for a dissolve
        copy(to) { to.width = v.w; to.height = v.h; to.getContext('2d').drawImage(target, 0, 0); },
        remove() { views.delete(v); clean(v.scene.scene); if (!views.size) destroy(); },
      };
    },
  };
  const clean = (s) => s.traverse((o) => { o.geometry?.dispose(); o.dispose?.(); (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => { if (!m) return; if (m.userData.own) m.map?.dispose(); m.dispose(); }); });
  const destroy = () => {
    if (dead) return;
    dead = true; cancelAnimationFrame(raf); document.removeEventListener('visibilitychange', seen);
    Object.values(textures).forEach((t) => t.targets.forEach((x) => x.dispose())); env.dispose();
    renderer.dispose(); renderer.forceContextLoss();
    if (shared === api) shared = null;
  };
  canvas.addEventListener('webglcontextlost', (e) => {
    if (dead) return;
    e.preventDefault(); dead = true; cancelAnimationFrame(raf); document.removeEventListener('visibilitychange', seen);
    if (shared === api) shared = null;
    views.forEach((v) => v.onLost?.());
  });
  return api;
}

// The frame's own time can be a little before `last`: never let the clock run backwards
const clampTime = (s) => (s > 0 ? Math.min(0.05, s) : 0.001);

export function stage() {
  // Throws without WebGL, and doesn't try again: the still pictures stay
  if (none) throw none;
  if (!shared) { try { shared = create(); } catch (e) { none = e; throw e; } }
  return shared;
}
