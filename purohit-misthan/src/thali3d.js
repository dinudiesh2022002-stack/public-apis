// Real-time WebGL thali for the hero. Lazy-loaded by main.js after the page has painted.
// If WebGL is missing or anything throws, mount() returns false and the CSS thali stays visible.
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, Sprite, SpriteMaterial,
  MeshStandardMaterial, MeshBasicMaterial, PlaneGeometry, SphereGeometry, ConeGeometry, BoxGeometry,
  LatheGeometry, CircleGeometry, Vector2, CanvasTexture, SRGBColorSpace, HemisphereLight,
  DirectionalLight, PMREMGenerator, DoubleSide, MathUtils,
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const tex = (size, draw, srgb = true) => {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  draw(c.getContext('2d'), size);
  const t = new CanvasTexture(c);
  if (srgb) t.colorSpace = SRGBColorSpace;
  return t;
};

// Speckled surface (boondi / fried pastry): base colour plus light and dark dots.
const speckle = (base, light, dark, n) => tex(256, (g, s) => {
  g.fillStyle = base; g.fillRect(0, 0, s, s);
  for (let i = 0; i < n; i++) {
    g.fillStyle = i % 2 ? light : dark;
    g.beginPath(); g.arc(Math.random() * s, Math.random() * s, 1 + Math.random() * 2.2, 0, 7); g.fill();
  }
});

const radial = (inner, outer) => tex(128, (g, s) => {
  const r = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  r.addColorStop(0, inner); r.addColorStop(1, outer);
  g.fillStyle = r; g.fillRect(0, 0, s, s);
});

function buildThali() {
  const thali = new Group();

  // Banana leaf: drawn on a canvas, alpha-cut on a flat plane.
  const leafTex = tex(512, (g, s) => {
    g.translate(0, s * 0.2); g.scale(1, 0.6);
    const leaf = new Path2D(`M10 ${s / 2}C${s * .15} ${s * .05} ${s * .75} 0 ${s - 6} ${s * .47}C${s * .78} ${s * .98} ${s * .15} ${s * .95} 10 ${s / 2}z`);
    const gr = g.createLinearGradient(0, 0, s, s);
    gr.addColorStop(0, '#6cc04f'); gr.addColorStop(.55, '#2f8a36'); gr.addColorStop(1, '#1c6328');
    g.fillStyle = gr; g.fill(leaf);
    g.clip(leaf);
    g.strokeStyle = 'rgba(190,235,160,.85)'; g.lineWidth = 6;
    g.beginPath(); g.moveTo(10, s / 2); g.lineTo(s, s * .48); g.stroke();
    g.lineWidth = 2; g.strokeStyle = 'rgba(190,235,160,.35)';
    for (let x = 40; x < s; x += 26) { g.beginPath(); g.moveTo(x, s / 2); g.lineTo(x + 60, 0); g.moveTo(x, s / 2); g.lineTo(x + 60, s); g.stroke(); }
  });
  const leaf = new Mesh(new PlaneGeometry(5.6, 5.6), new MeshStandardMaterial({ map: leafTex, transparent: true, alphaTest: 0.4, roughness: 0.7, side: DoubleSide }));
  leaf.rotation.set(-Math.PI / 2, 0, 0.42);
  leaf.position.y = -0.02;
  thali.add(leaf);

  // Steel plate (lathe profile: flat base rising into a rolled rim).
  const steel = new MeshStandardMaterial({ color: 0xc9c9c2, metalness: 0.9, roughness: 0.28, side: DoubleSide });
  const prof = [[0, 0], [1.45, 0], [1.6, 0.05], [1.74, 0.17], [1.8, 0.2], [1.82, 0.17]].map(([x, y]) => new Vector2(x, y));
  thali.add(new Mesh(new LatheGeometry(prof, 72), steel));

  // Katori with green chutney.
  const katori = new Group();
  katori.add(new Mesh(new LatheGeometry([[0, 0], [0.32, 0], [0.42, 0.12], [0.46, 0.26], [0.44, 0.27]].map(([x, y]) => new Vector2(x, y)), 48), steel));
  const chutney = new Mesh(new CircleGeometry(0.42, 40), new MeshStandardMaterial({ color: 0x4f9e2f, roughness: 0.35 }));
  chutney.rotation.x = -Math.PI / 2; chutney.position.y = 0.2;
  katori.add(chutney);
  katori.position.set(0.55, 0.01, -0.95);
  thali.add(katori);

  // Boondi ladoos: spheres with bumpy vertices and a speckled texture.
  const ladooGeo = new SphereGeometry(0.36, 48, 32);
  const p = ladooGeo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const k = 1 + 0.035 * Math.sin(x * 60) * Math.sin(y * 60) * Math.sin(z * 60);
    p.setXYZ(i, x * k, y * k, z * k);
  }
  ladooGeo.computeVertexNormals();
  const ladooTex = speckle('#e8820f', '#ffc256', '#9a4506', 2600);
  const ladooMat = new MeshStandardMaterial({ map: ladooTex, bumpMap: ladooTex, bumpScale: 2, roughness: 0.75 });
  [[-0.75, 0.36, -0.35], [-0.2, 0.36, -0.7], [-0.4, 0.36, 0.15], [-0.45, 0.92, -0.3]].forEach(([x, y, z]) => {
    const m = new Mesh(ladooGeo, ladooMat); m.position.set(x, y, z); thali.add(m);
  });

  // Samosa: three-sided pyramid with a fried, speckled crust.
  const samosaTex = speckle('#808080', '#c0c0c0', '#404040', 1800);
  const samosa = new Mesh(new ConeGeometry(0.62, 1.05, 3, 1), new MeshStandardMaterial({ color: 0xc8761c, bumpMap: samosaTex, bumpScale: 2, roughness: 0.55, flatShading: true }));
  samosa.position.set(0.75, 0.52, 0.2);
  samosa.rotation.y = 0.5;
  thali.add(samosa);

  // Kaju barfi diamonds with silver varq on top.
  const barfiMat = new MeshStandardMaterial({ color: 0xdcc08a, roughness: 0.7 });
  const varqMat = new MeshStandardMaterial({ color: 0xeeeeee, metalness: 1, roughness: 0.35 });
  [[-0.15, 0.95], [0.32, 1.1], [-0.6, 1.05]].forEach(([x, z], i) => {
    const b = new Group();
    b.add(new Mesh(new BoxGeometry(0.5, 0.14, 0.5), barfiMat));
    const varq = new Mesh(new PlaneGeometry(0.36, 0.36), varqMat);
    varq.rotation.x = -Math.PI / 2; varq.position.y = 0.071;
    b.add(varq);
    b.position.set(x, 0.08, z);
    b.rotation.y = Math.PI / 4 + i * 0.3;
    thali.add(b);
  });

  // Soft contact shadow under everything (cheaper than real shadow maps).
  const shadow = new Mesh(new PlaneGeometry(4.6, 4.6), new MeshBasicMaterial({ map: radial('rgba(0,0,0,.55)', 'rgba(0,0,0,0)'), transparent: true, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = -0.05;
  thali.add(shadow);

  // Steam rising from the samosa.
  const steamMat = new SpriteMaterial({ map: radial('rgba(255,255,255,.9)', 'rgba(255,255,255,0)'), transparent: true, depthWrite: false });
  const steam = [0, 1, 2].map((i) => {
    const s = new Sprite(steamMat.clone()); s.userData.phase = i / 3; thali.add(s); return s;
  });

  return { thali, steam, samosa };
}

export function mount(host) {
  let renderer;
  try {
    renderer = new WebGLRenderer({ antialias: devicePixelRatio < 2, alpha: true, powerPreference: 'low-power' });
  } catch {
    return false;
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();
  scene.environmentIntensity = 0.55;
  scene.add(new HemisphereLight(0xfff3d6, 0x0f3d24, 0.4));
  const sun = new DirectionalLight(0xffe2a8, 1.8);
  sun.position.set(3, 6, 4);
  scene.add(sun);

  const camera = new PerspectiveCamera(32, 1, 0.1, 50);
  camera.position.set(0, 5.6, 6.4);
  camera.lookAt(0, 0.2, 0);

  const { thali, steam, samosa } = buildThali();
  const rig = new Group();
  rig.add(thali);
  scene.add(rig);

  const canvas = renderer.domElement;
  canvas.className = 'thali3d';
  canvas.setAttribute('aria-hidden', 'true');
  host.append(canvas);

  const resize = () => {
    const { width, height } = host.getBoundingClientRect();
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    // Pull the camera back on narrow screens so the whole leaf fits.
    camera.position.setLength(width < 500 ? 9 : 8.5);
    camera.updateProjectionMatrix();
  };
  new ResizeObserver(resize).observe(host);
  resize();

  // Pointer anywhere tilts; horizontal drag on the canvas spins the plate.
  const tilt = { x: 0, y: 0 };
  let spin = 0, drag = null;
  addEventListener('pointermove', (e) => {
    tilt.x = e.clientX / innerWidth - 0.5;
    tilt.y = e.clientY / innerHeight - 0.5;
    if (drag !== null) { spin += (e.clientX - drag) * 0.01; drag = e.clientX; }
  }, { passive: true });
  canvas.addEventListener('pointerdown', (e) => { drag = e.clientX; });
  addEventListener('pointerup', () => { drag = null; });
  addEventListener('pointercancel', () => { drag = null; });

  let visible = true, raf = 0, last = performance.now();
  const frame = (now) => {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    const t = now / 1000;
    if (drag === null) spin += dt * 0.25; // slow turntable
    thali.rotation.y = spin;
    rig.rotation.x = MathUtils.lerp(rig.rotation.x, tilt.y * 0.35, 0.06);
    rig.rotation.z = MathUtils.lerp(rig.rotation.z, -tilt.x * 0.25, 0.06);
    rig.position.y = Math.sin(t * 0.9) * 0.08;
    steam.forEach((s) => {
      const k = (t * 0.35 + s.userData.phase) % 1;
      s.position.set(samosa.position.x + Math.sin(k * 6 + s.userData.phase * 9) * 0.12, 1.05 + k * 1.3, samosa.position.z);
      s.scale.setScalar(0.25 + k * 0.5);
      s.material.opacity = Math.sin(k * Math.PI) * 0.5;
    });
    renderer.render(scene, camera);
    raf = visible && !document.hidden ? requestAnimationFrame(frame) : 0;
  };
  const resume = () => { if (!raf && visible && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  // Stop rendering when the hero is off-screen or the tab is hidden (saves battery on phones).
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; resume(); }).observe(host);
  document.addEventListener('visibilitychange', resume);
  canvas.addEventListener('webglcontextlost', () => host.classList.remove('has-3d'));

  renderer.render(scene, camera);
  host.classList.add('has-3d');
  resume();
  return true;
}
