// Café Crème — Three.js hero scenes. data-scene="cup" (latte with cat art) or "beans" (floating coffee beans).
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const canvas = document.querySelector('canvas[data-scene]');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

function webglOK() {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; }
}

if (canvas && webglOK()) init(); else document.documentElement.classList.add('no-webgl');

function catLatteTexture() {
  const s = 1024, c = document.createElement('canvas'); c.width = c.height = s;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(s / 2, s / 2, 40, s / 2, s / 2, s / 2);
  grad.addColorStop(0, '#C98E55'); grad.addColorStop(.7, '#A8683A'); grad.addColorStop(.92, '#7A4422'); grad.addColorStop(1, '#5A3018');
  g.fillStyle = grad; g.fillRect(0, 0, s, s);
  g.fillStyle = '#F6EBDD';
  g.shadowColor = 'rgba(246,235,221,.6)'; g.shadowBlur = 18;
  // cat face: head + ears
  g.beginPath(); g.ellipse(512, 560, 230, 200, 0, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.moveTo(320, 470); g.lineTo(330, 250); g.lineTo(450, 390); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(704, 470); g.lineTo(694, 250); g.lineTo(574, 390); g.closePath(); g.fill();
  g.shadowBlur = 0;
  // eyes, nose, whiskers
  g.fillStyle = '#7A4422';
  g.beginPath(); g.ellipse(430, 540, 26, 34, 0, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.ellipse(594, 540, 26, 34, 0, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.moveTo(492, 610); g.lineTo(532, 610); g.lineTo(512, 636); g.closePath(); g.fill();
  g.strokeStyle = '#8E5430'; g.lineWidth = 7; g.lineCap = 'round';
  [[-1, 0], [1, 0]].forEach(([d]) => [-14, 6, 26].forEach(o => { g.beginPath(); g.moveTo(512 + d * 70, 640 + o * .6); g.lineTo(512 + d * 220, 620 + o * 1.6); g.stroke(); }));
  g.beginPath(); g.arc(492, 650, 20, 0, Math.PI); g.stroke(); g.beginPath(); g.arc(532, 650, 20, 0, Math.PI); g.stroke();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}

function steamTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d'), r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  r.addColorStop(0, 'rgba(255,255,255,.55)'); r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r; g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

function makeBean(mat) {
  const geo = new THREE.SphereGeometry(1, 32, 24);
  const p = geo.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    v.x *= .72; v.z *= .5;
    // groove down the flat side
    if (v.z > 0) v.z -= .22 * Math.exp(-(v.x * v.x) / .012) * (1 - v.y * v.y);
    p.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals();
  return new THREE.Mesh(geo, mat);
}

function init() {
  const mode = canvas.dataset.scene;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), .04).texture;
  const camera = new THREE.PerspectiveCamera(32, 1, .1, 100);
  camera.position.set(0, 3.2, 9.5);

  const key = new THREE.DirectionalLight('#FFE2BF', 2.4); key.position.set(4, 6, 5); scene.add(key);
  const rim = new THREE.DirectionalLight('#7FA7FF', 1.2); rim.position.set(-5, 3, -4); scene.add(rim);
  scene.add(new THREE.AmbientLight('#ffffff', .25));

  const world = new THREE.Group(); scene.add(world);
  const beanGroup = new THREE.Group(); world.add(beanGroup);
  const beanMat = new THREE.MeshStandardMaterial({ color: '#4A2614', roughness: .38, metalness: .05 });
  const beans = [];
  const nBeans = mode === 'beans' ? 26 : 22;
  for (let i = 0; i < nBeans; i++) {
    const b = makeBean(beanMat);
    const s = .16 + Math.random() * .14; b.scale.setScalar(s);
    const a = Math.random() * Math.PI * 2, r = 2.3 + Math.random() * (mode === 'beans' ? 5 : 2.4);
    b.position.set(Math.cos(a) * r, -1.6 + Math.random() * 4.6, Math.sin(a) * r - (mode === 'beans' ? 2 : 0));
    b.rotation.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
    b.userData = { spin: new THREE.Vector3((Math.random() - .5) * .6, (Math.random() - .5) * .6, (Math.random() - .5) * .6), bob: Math.random() * 6 };
    beanGroup.add(b); beans.push(b);
  }

  let cupGroup = null, steam = [];
  if (mode === 'cup') {
    cupGroup = new THREE.Group(); world.add(cupGroup);
    const ceramic = new THREE.MeshPhysicalMaterial({ color: '#F4EFE6', roughness: .18, clearcoat: 1, clearcoatRoughness: .08 });
    const navy = new THREE.MeshPhysicalMaterial({ color: '#1E2E57', roughness: .25, clearcoat: .8 });
    // cup body via lathe (outer wall, lip, inner wall)
    const pts = [];
    for (let i = 0; i <= 20; i++) { const t = i / 20; pts.push(new THREE.Vector2(.95 + Math.sin(t * Math.PI * .5) * .85, t * 1.9)); }
    pts.push(new THREE.Vector2(1.84, 1.95), new THREE.Vector2(1.74, 1.95));
    for (let i = 20; i >= 2; i--) { const t = i / 20; pts.push(new THREE.Vector2(.85 + Math.sin(t * Math.PI * .5) * .82, .12 + t * 1.8)); }
    pts.unshift(new THREE.Vector2(0, 0)); pts.push(new THREE.Vector2(0, .2));
    const cup = new THREE.Mesh(new THREE.LatheGeometry(pts, 96), ceramic); cupGroup.add(cup);
    const band = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.42, .2, 96, 1, true), navy); band.position.y = 1.25; cupGroup.add(band);
    const handle = new THREE.Mesh(new THREE.TorusGeometry(.5, .13, 24, 64, Math.PI * 1.25), ceramic);
    handle.position.set(1.85, 1.15, 0); handle.rotation.z = -Math.PI * .62; cupGroup.add(handle);
    const crema = new THREE.Mesh(new THREE.CircleGeometry(1.66, 96), new THREE.MeshStandardMaterial({ map: catLatteTexture(), roughness: .55 }));
    crema.rotation.x = -Math.PI / 2; crema.position.y = 1.82; cupGroup.add(crema);
    const saucerPts = [new THREE.Vector2(0, 0), new THREE.Vector2(2.6, .02), new THREE.Vector2(2.9, .22), new THREE.Vector2(2.82, .26), new THREE.Vector2(2.5, .12), new THREE.Vector2(1.2, .1), new THREE.Vector2(0, .12)];
    const saucer = new THREE.Mesh(new THREE.LatheGeometry(saucerPts, 96), ceramic); saucer.position.y = -.12; cupGroup.add(saucer);
    const spoon = new THREE.Mesh(new THREE.CapsuleGeometry(.07, 1.7, 6, 16), new THREE.MeshStandardMaterial({ color: '#C9A15B', metalness: 1, roughness: .25 }));
    spoon.rotation.set(Math.PI / 2, 0, -.5); spoon.position.set(-1.6, .05, 1.4); cupGroup.add(spoon);
    // soft shadow
    const sh = new THREE.Mesh(new THREE.CircleGeometry(3.4, 64), new THREE.MeshBasicMaterial({ color: '#000', transparent: true, opacity: .28 }));
    sh.rotation.x = -Math.PI / 2; sh.position.y = -.14; cupGroup.add(sh);
    const st = steamTexture();
    for (let i = 0; i < 14; i++) {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: st, transparent: true, depthWrite: false, opacity: 0 }));
      sp.userData.t = i / 14; cupGroup.add(sp); steam.push(sp);
    }
    cupGroup.position.y = -1.2;
  }

  let px = 0, py = 0, tx = 0, ty = 0;
  addEventListener('pointermove', e => { tx = e.clientX / innerWidth - .5; ty = e.clientY / innerHeight - .5; }, { passive: true });

  const resize = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false); camera.aspect = w / h;
    const narrow = w < 860;
    if (cupGroup) {
      cupGroup.position.x = narrow ? 0 : 3.9;
      beanGroup.position.x = cupGroup.position.x;
      camera.position.z = narrow ? 12.5 : 21;
    } else {
      beanGroup.position.x = narrow ? 1.5 : 4.5;
      camera.position.z = 13;
    }
    camera.updateProjectionMatrix();
  };
  new ResizeObserver(resize).observe(canvas); resize();

  let visible = true;
  new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(canvas);

  const clock = new THREE.Clock();
  const loop = () => {
    requestAnimationFrame(loop);
    if (!visible) return;
    const dt = Math.min(clock.getDelta(), .05), t = clock.elapsedTime;
    px += (tx - px) * .05; py += (ty - py) * .05;
    const sy = scrollY / innerHeight;
    if (!reduce) {
      beans.forEach(b => {
        b.rotation.x += b.userData.spin.x * dt; b.rotation.y += b.userData.spin.y * dt; b.rotation.z += b.userData.spin.z * dt;
        b.position.y += Math.sin(t * .8 + b.userData.bob) * .002;
      });
      world.rotation.y = px * .5 + (mode === 'beans' ? t * .04 : 0);
      if (cupGroup) {
        cupGroup.rotation.y = t * .25 + sy * 2.2;
        cupGroup.rotation.x = .18 + py * .2;
        cupGroup.position.y = -1.2 + Math.sin(t * 1.2) * .08;
        steam.forEach(s => {
          const k = (s.userData.t + t * .12) % 1;
          s.position.set(Math.sin(k * 9 + s.userData.t * 20) * .35 * k, 2 + k * 2.6, Math.cos(k * 7) * .2);
          s.scale.setScalar(.6 + k * 1.6);
          s.material.opacity = Math.sin(k * Math.PI) * .32;
        });
      }
    }
    camera.position.x = px * .8; camera.position.y = 3.2 - py * .6 - sy * 1.5;
    camera.lookAt(0, -.4, 0);
    renderer.render(scene, camera);
  };
  loop();
}
