// Hero 3D: a small township diorama whose houses rise on load, with a pin over "your next address".
import * as THREE from './vendor/three.module.min.js';

const canvas = document.getElementById('scene');
const hero = canvas.parentElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const small = matchMedia('(max-width: 760px)').matches;

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: devicePixelRatio < 2, alpha: true, powerPreference: small ? 'default' : 'high-performance' });
} catch {
  // No WebGL: the CSS gradient behind the hero stays as the backdrop.
  throw new Error('WebGL unavailable');
}
renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.5 : 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xf4efe6, 34, 70);
const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 200);

// Deterministic randomness so the layout is the same on every visit.
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

const mat = (color, rough = 0.9) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0 });
const world = new THREE.Group();
scene.add(world);

// Ground and site slab.
const ground = new THREE.Mesh(new THREE.CircleGeometry(60, 48), mat(0xeadfca));
ground.rotation.x = -Math.PI / 2;
ground.position.y = -0.31;
ground.receiveShadow = true;
world.add(ground);

const slab = new THREE.Mesh(new THREE.BoxGeometry(24, 0.6, 18), mat(0xf1e8d8));
slab.receiveShadow = true;
slab.castShadow = true;
world.add(slab);

// Roads: one main road each way plus a ring.
const roadMat = mat(0x3b352d, 0.95);
const addRoad = (w, d, x, z) => {
  const r = new THREE.Mesh(new THREE.BoxGeometry(w, 0.05, d), roadMat);
  r.position.set(x, 0.32, z);
  r.receiveShadow = true;
  world.add(r);
};
addRoad(24, 1.3, 0, 0);
addRoad(1.3, 18, 0, 0);

// Plots in four blocks; most get a house, a few stay open land.
const plots = [];
for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) {
    const x = sx * (1.9 + i * 2.55);
    const z = sz * (1.8 + j * 2.4);
    plots.push({ x, z, built: rnd() > 0.22 });
  }
}

const plotGeo = new THREE.BoxGeometry(2.2, 0.08, 2.05);
const plotMesh = new THREE.InstancedMesh(plotGeo, mat(0xe2d3b8), plots.length);
plotMesh.receiveShadow = true;
const m4 = new THREE.Matrix4();
plots.forEach((p, i) => { m4.makeTranslation(p.x, 0.34, p.z); plotMesh.setMatrixAt(i, m4); });
world.add(plotMesh);

// Houses: body + pitched roof, instanced so the whole town is two draw calls.
const built = plots.filter((p) => p.built);
const bodyGeo = new THREE.BoxGeometry(1, 1, 1);
bodyGeo.translate(0, 0.5, 0);
const roofGeo = new THREE.CylinderGeometry(0, 0.85, 0.7, 4, 1);
roofGeo.rotateY(Math.PI / 4);
roofGeo.translate(0, 0.35, 0);
const walls = [0xfaf6ee, 0xf0e2c8, 0xe9d2ad, 0xfdfbf7, 0xd9c09a];
const bodies = new THREE.InstancedMesh(bodyGeo, mat(0xffffff, 0.85), built.length);
const roofs = new THREE.InstancedMesh(roofGeo, mat(0x9a5f2c, 0.8), built.length);
bodies.castShadow = roofs.castShadow = true;
bodies.receiveShadow = true;
const homes = built.map((p, i) => {
  const flat = rnd() > 0.55; // flat-roof modern block vs pitched house
  const h = {
    x: p.x + (rnd() - 0.5) * 0.3, z: p.z + (rnd() - 0.5) * 0.3,
    w: 1.25 + rnd() * 0.45, d: 1.1 + rnd() * 0.4, hgt: flat ? 1.2 + rnd() * 1.3 : 0.9 + rnd() * 0.5,
    flat, delay: 0.15 + i * 0.045 + rnd() * 0.25, rot: (rnd() > 0.5 ? 0 : Math.PI / 2),
  };
  bodies.setColorAt(i, new THREE.Color(walls[i % walls.length]));
  return h;
});
bodies.instanceColor.needsUpdate = true;
world.add(bodies, roofs);

// Trees along the main roads.
const treeSpots = [];
for (let t = -11; t <= 11; t += 1.6) {
  if (Math.abs(t) < 1.2) continue;
  treeSpots.push([t, 0.95], [t, -0.95]);
  if (Math.abs(t) < 8.6) treeSpots.push([0.95, t], [-0.95, t]);
}
const treeGeo = new THREE.IcosahedronGeometry(0.34, 0);
treeGeo.translate(0, 0.62, 0);
const trees = new THREE.InstancedMesh(treeGeo, mat(0x76824a, 0.95), treeSpots.length);
trees.castShadow = true;
treeSpots.forEach(([x, z], i) => {
  const s = 0.7 + rnd() * 0.6;
  m4.compose(new THREE.Vector3(x, 0.3, z), new THREE.Quaternion(), new THREE.Vector3(s, s * 1.2, s));
  trees.setMatrixAt(i, m4);
});
world.add(trees);

// The pin: "your next address".
const target = homes.reduce((a, b) => (Math.hypot(b.x - 5, b.z + 4) < Math.hypot(a.x - 5, a.z + 4) ? b : a));
const pin = new THREE.Group();
const pinMat = new THREE.MeshStandardMaterial({ color: 0xb07a3e, roughness: 0.35, metalness: 0.2, emissive: 0x3a2208 });
const head = new THREE.Mesh(new THREE.SphereGeometry(0.42, 24, 16), pinMat);
head.position.y = 0.95;
const tip = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.85, 24), pinMat);
tip.rotation.x = Math.PI;
tip.position.y = 0.42;
const ring = new THREE.Mesh(new THREE.RingGeometry(0.55, 0.7, 40), new THREE.MeshBasicMaterial({ color: 0xb07a3e, transparent: true, opacity: 0.5, side: THREE.DoubleSide }));
ring.rotation.x = -Math.PI / 2;
head.castShadow = tip.castShadow = true;
pin.add(head, tip);
world.add(pin, ring);
ring.position.set(target.x, 0.4, target.z);

// Golden-hour light.
scene.add(new THREE.HemisphereLight(0xfff4e0, 0xb59a74, 1.1));
const sun = new THREE.DirectionalLight(0xffdcaa, 2.4);
sun.position.set(-14, 18, 10);
sun.castShadow = true;
sun.shadow.mapSize.set(small ? 1024 : 2048, small ? 1024 : 2048);
Object.assign(sun.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16, near: 1, far: 60 });
sun.shadow.bias = -0.0015;
sun.shadow.normalBias = 0.04;
scene.add(sun);

// Layout: camera distance is fitted so the whole town fits the width; on wide screens the
// frustum is shifted so the town sits right of the copy.
let dist = 40;
function resize() {
  const w = hero.clientWidth, h = hero.clientHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  const portrait = w / h < 0.9;
  camera.fov = portrait ? 45 : 32;
  const halfW = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.aspect;
  dist = (portrait ? 14.5 : 18) / halfW;
  if (portrait) camera.clearViewOffset();
  else camera.setViewOffset(w, h, -w * 0.2, 0, w, h);
  scene.fog.near = dist * 0.85;
  scene.fog.far = dist * 1.9;
  camera.far = dist * 3;
  camera.updateProjectionMatrix();
}

const ease = (t) => 1 - Math.pow(1 - Math.min(Math.max(t, 0), 1), 3);
const q = new THREE.Quaternion();
const up = new THREE.Vector3(0, 1, 0);
function placeHouses(time) {
  homes.forEach((h, i) => {
    const k = reduce ? 1 : ease((time - h.delay) / 0.9);
    const s = Math.max(k, 0.0001);
    q.setFromAxisAngle(up, h.rot);
    m4.compose(new THREE.Vector3(h.x, 0.38, h.z), q, new THREE.Vector3(h.w, h.hgt * s, h.d));
    bodies.setMatrixAt(i, m4);
    // Flat-roof blocks get no roof at all (a squashed roof z-fights with the wall top).
    const rs = h.flat ? new THREE.Vector3(0, 0, 0) : new THREE.Vector3(h.w * 1.15, s, h.d * 1.15);
    m4.compose(new THREE.Vector3(h.x, 0.38 + h.hgt * s, h.z), q, rs);
    roofs.setMatrixAt(i, m4);
  });
  bodies.instanceMatrix.needsUpdate = roofs.instanceMatrix.needsUpdate = true;
}

// Input: pointer parallax and scroll progress through the hero.
const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
addEventListener('pointermove', (e) => {
  pointer.tx = e.clientX / innerWidth - 0.5;
  pointer.ty = e.clientY / innerHeight - 0.5;
}, { passive: true });
let scrollP = 0;
addEventListener('scroll', () => { scrollP = Math.min(scrollY / hero.clientHeight, 1); }, { passive: true });

const clock = new THREE.Clock();
let running = false, raf = 0;
function frame() {
  const t = clock.getElapsedTime();
  placeHouses(t);
  pointer.x += (pointer.tx - pointer.x) * 0.05;
  pointer.y += (pointer.ty - pointer.y) * 0.05;

  const spin = reduce ? 0.6 : 0.6 + t * 0.05 + scrollP * 0.8;
  const d = dist * (1 - scrollP * 0.15);
  const radius = d * 0.84;
  const height = d * (0.55 + pointer.y * 0.06) + scrollP * 4;
  camera.position.set(Math.sin(spin) * radius + pointer.x * 4, height, Math.cos(spin) * radius);
  camera.lookAt(0, 1, 0);

  const top = target.hgt + (target.flat ? 0 : 0.7);
  const intro = reduce ? 1 : ease((t - 1.6) / 0.8);
  pin.position.set(target.x, 0.4 + top + 0.4 + Math.sin(t * 2) * 0.18 + (1 - intro) * 6, target.z);
  pin.rotation.y = t * 0.8;
  pin.visible = intro > 0;
  const pulse = (t * 0.6) % 1;
  ring.scale.setScalar(1 + pulse * 1.8);
  ring.material.opacity = 0.55 * (1 - pulse) * intro;

  renderer.render(scene, camera);
  if (running) raf = requestAnimationFrame(frame);
}
const start = () => { if (!running && !reduce) { running = true; raf = requestAnimationFrame(frame); } };
const stop = () => { running = false; cancelAnimationFrame(raf); };

resize();
addEventListener('resize', () => { resize(); if (!running) frame(); });
frame();
canvas.classList.add('ready');

// Only animate while the hero is on screen and the tab is visible: saves phone battery.
let onScreen = true;
new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; onScreen && !document.hidden ? start() : stop(); }).observe(hero);
document.addEventListener('visibilitychange', () => (document.hidden || !onScreen ? stop() : start()));
start();
