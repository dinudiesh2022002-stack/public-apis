/* Kanha Properties — interactive 3D city tour.
   Built for phones: the whole city is ~12 draw calls (instancing + one ground texture),
   windows are drawn by the GPU in a shader, and resolution adapts to the device's speed. */
(function () {
  "use strict";
  const stage = document.getElementById("stage"); if (!stage) return;
  const story = document.getElementById("story");
  const canvas = document.getElementById("scene"), loader = document.getElementById("loader");
  const chapters = [...stage.querySelectorAll(".chapter")], dots = [...stage.querySelectorAll(".rail-nav button")];
  const N = chapters.length - 1;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const touch = matchMedia("(pointer: coarse)").matches;
  let P = 0, storyOn = false;

  /* ---------- scroll -> progress, chapter text, rail ---------- */
  const readScroll = () => {
    const total = story.offsetHeight - innerHeight;
    P = Math.max(0, Math.min(1, (scrollY - story.offsetTop) / total)) * N;
    const a = Math.round(P);
    chapters.forEach((c, i) => c.classList.toggle("on", i === a));
    dots.forEach((d, i) => d.classList.toggle("on", i === a));
  };
  addEventListener("scroll", readScroll, { passive: true }); addEventListener("resize", readScroll); readScroll();
  dots.forEach(d => d.addEventListener("click", () => {
    const total = story.offsetHeight - innerHeight;
    scrollTo({ top: story.offsetTop + total * (+d.dataset.go / N), behavior: reduce ? "auto" : "smooth" });
  }));

  const D = window.CITY;
  const fail = () => { stage.classList.add("no3d"); loader.classList.add("done"); };
  if (!window.THREE || !D) return fail();
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: !touch, alpha: true, powerPreference: "high-performance" }); }
  catch (e) { return fail(); }
  const DPR_MAX = Math.min(devicePixelRatio || 1, touch ? 1.3 : 1.75);
  let dpr = DPR_MAX; renderer.setPixelRatio(dpr);
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0;

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x3b2b4c, 230, 720);
  const camera = new THREE.PerspectiveCamera(45, 1, 1, 1600);
  scene.add(new THREE.HemisphereLight(0x8fa2ff, 0x2a1d1a, 0.7));
  const sun = new THREE.DirectionalLight(0xffa86e, 1.4); sun.position.set(-200, 120, 80); scene.add(sun);
  const fillL = new THREE.DirectionalLight(0x6f7cff, 0.3); fillL.position.set(150, 90, -120); scene.add(fillL);

  const S = D.n * D.block, ROAD = D.road;
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const dummy = new THREE.Object3D(), col = new THREE.Color();

  /* ---------- ground: one canvas texture holds roads, parks, plots and fields ---------- */
  const G = 2048, EXT = S + 30, WORLD = EXT * 2;
  const gc = document.createElement("canvas"); gc.width = gc.height = G; const g = gc.getContext("2d");
  const px = v => (v + EXT) / WORLD * G;
  g.fillStyle = "#151920"; g.fillRect(0, 0, G, G);
  const rectW = (x, z, w, d, c) => { g.fillStyle = c; g.fillRect(px(x - w / 2), px(z - d / 2), w / WORLD * G, d / WORLD * G); };
  for (let bx = -D.n; bx < D.n; bx++) for (let bz = -D.n; bz < D.n; bz++) {
    const cx = bx * D.block + 15, cz = bz * D.block + 15;
    if (cx < -95 && cz < 0) for (let i = 0; i < 5; i++) rectW(cx, bz * D.block + 5 + i * 4.8, 24, 3.6, ["#24361f", "#2d4424", "#203019", "#35502a", "#283d22"][i]);
    else if (cx > 15 && cz > 45) rectW(cx, cz, 24, 24, "#1c261b");
  }
  D.parks.forEach(p => rectW(p[0], p[1], p[2], p[2], "#1d3020"));
  D.plots.forEach(p => rectW(p[0], p[1], p[2], p[3], "#2c2620"));
  for (let k = -D.n; k <= D.n; k++) {
    const p = k * D.block; rectW(p, 0, ROAD, S * 2 + 40, "#0a0c10"); rectW(0, p, S * 2 + 40, ROAD, "#0a0c10");
  }
  g.strokeStyle = "rgba(205,185,140,.55)"; g.lineWidth = 1.2; g.setLineDash([6, 8]);
  for (let k = -D.n; k <= D.n; k++) {
    const p = px(k * D.block);
    g.beginPath(); g.moveTo(p, 0); g.lineTo(p, G); g.stroke();
    g.beginPath(); g.moveTo(0, p); g.lineTo(G, p); g.stroke();
  }
  const gtex = new THREE.CanvasTexture(gc); gtex.encoding = THREE.sRGBEncoding; gtex.anisotropy = renderer.capabilities.getMaxAnisotropy();
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(WORLD, WORLD), new THREE.MeshStandardMaterial({ map: gtex, roughness: .95 }));
  ground.rotation.x = -Math.PI / 2; scene.add(ground);
  const outer = new THREE.Mesh(new THREE.PlaneGeometry(6000, 6000), new THREE.MeshStandardMaterial({ color: 0x151920, roughness: 1 }));
  outer.rotation.x = -Math.PI / 2; outer.position.y = -.05; scene.add(outer);

  /* ---------- buildings: one instanced mesh, windows drawn in the shader ---------- */
  const hl = { center: new THREE.Vector3(), radius: { value: 0 } };
  const bMat = new THREE.MeshStandardMaterial({ roughness: .78, metalness: .05 });
  bMat.onBeforeCompile = sh => {
    sh.uniforms.uHL = { value: hl.center }; sh.uniforms.uHLR = hl.radius;
    sh.vertexShader = "varying vec3 vWP;\nvarying vec3 vWN;\n" + sh.vertexShader.replace("#include <worldpos_vertex>",
      "#include <worldpos_vertex>\n vec4 kp = vec4(transformed, 1.0);\n #ifdef USE_INSTANCING\n kp = instanceMatrix * kp;\n #endif\n vWP = (modelMatrix * kp).xyz;\n vWN = normal;");
    sh.fragmentShader = "varying vec3 vWP;\nvarying vec3 vWN;\nuniform vec3 uHL;\nuniform float uHLR;\nfloat h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}\n" +
      sh.fragmentShader.replace("#include <emissivemap_fragment>", [
        "#include <emissivemap_fragment>",
        "float wall = step(abs(vWN.y), 0.5);",
        "vec2 fc = vec2(vWP.x + vWP.z, vWP.y) / vec2(1.6, 1.8);",
        "vec2 cell = floor(fc); vec2 fq = fract(fc);",
        "float win = wall * step(.2,fq.x) * step(fq.x,.8) * step(.28,fq.y) * step(fq.y,.78) * step(1.3, vWP.y);",
        "float lit = step(0.6, h21(cell + floor(vWP.x / 7.0) * 13.1));",
        "float aa = 1.0 - smoothstep(0.22, 0.55, max(fwidth(fc.x), fwidth(fc.y)));",
        "win = mix(wall * 0.3, win, aa); lit = mix(0.42, lit, aa);",
        "float near = 1.0 - smoothstep(uHLR * 0.55, uHLR, distance(vWP.xz, uHL.xz));",
        "vec3 wcol = mix(vec3(1.0, .52, .2), vec3(1.0, .78, .45), h21(cell * 1.7 + 3.0));",
        "diffuseColor.rgb = mix(diffuseColor.rgb * mix(0.4, 1.0, wall), vec3(.03, .04, .06), win);",
        "totalEmissiveRadiance += win * lit * wcol * (1.05 + near * 1.3);"
      ].join("\n"));
  };
  const crowns = D.buildings.filter(b => b[5] === 0 && rnd() < .6);
  const bCount = D.buildings.length + crowns.length;
  const box = new THREE.BoxGeometry(1, 1, 1); box.translate(0, .5, 0);
  const bMesh = new THREE.InstancedMesh(box, bMat, bCount);
  const tones = { 0: ["#3f4656", "#55483f", "#363c4a", "#5d5047"], 1: ["#6b5e51", "#77665a", "#57534f", "#7a6252", "#605848"], 2: ["#3d4b5c", "#465366", "#55535b"] };
  let bi = 0;
  D.buildings.forEach(([x, z, w, d, h, t]) => {
    dummy.position.set(x, 0, z); dummy.scale.set(w, h, d); dummy.updateMatrix(); bMesh.setMatrixAt(bi, dummy.matrix);
    const pal = tones[t]; bMesh.setColorAt(bi++, col.set(pal[Math.floor(rnd() * pal.length)]));
  });
  crowns.forEach(([x, z, w, d, h]) => {
    dummy.position.set(x, h, z); dummy.scale.set(w * .7, 3 + rnd() * 5, d * .7); dummy.updateMatrix(); bMesh.setMatrixAt(bi, dummy.matrix);
    bMesh.setColorAt(bi++, col.set("#4b5263"));
  });
  scene.add(bMesh);

  /* shop signs */
  const shops = D.buildings.filter(b => b[5] === 2);
  const signMat = new THREE.MeshBasicMaterial({ color: 0xffc56e });
  const signs = new THREE.InstancedMesh(box, signMat, shops.length);
  shops.forEach(([x, z, w, d, h], i) => { dummy.position.set(x, h - 1.2, z + d / 2 + .1); dummy.scale.set(w * .8, .6, .15); dummy.updateMatrix(); signs.setMatrixAt(i, dummy.matrix); });
  scene.add(signs);

  /* ---------- villas + farmhouses ---------- */
  const V = D.villas, F = D.farmhouses;
  const vBody = new THREE.InstancedMesh(box, new THREE.MeshStandardMaterial({ roughness: .6 }), V.length * 2 + F.length);
  const vSlab = new THREE.InstancedMesh(box, new THREE.MeshStandardMaterial({ color: 0x23252b, roughness: .7 }), V.length * 3 + F.length);
  const vGlow = new THREE.InstancedMesh(box, new THREE.MeshBasicMaterial({ color: 0xffb46a }), V.length * 2);
  const vPool = new THREE.InstancedMesh(box, new THREE.MeshBasicMaterial({ color: 0x3fd6ff }), V.length);
  const put = (mesh, i, x, y, z, sx, sy, sz, c) => { dummy.position.set(x, y, z); dummy.scale.set(sx, sy, sz); dummy.updateMatrix(); mesh.setMatrixAt(i, dummy.matrix); if (c) mesh.setColorAt(i, col.set(c)); };
  let a = 0, s = 0, gl = 0;
  V.forEach(([x, z, alt], i) => {
    const w1 = alt ? "#3b3530" : "#e9e3d8", w2 = alt ? "#e9e3d8" : "#3b3530";
    put(vBody, a++, x - .6, .12, z - .6, 6.2, 2.6, 4.2, w1);
    put(vBody, a++, x + .4, 2.85, z - .8, 4.4, 2.3, 3.8, w2);
    put(vSlab, s++, x, 0, z, 10, .12, 6.6); put(vSlab, s++, x - .4, 2.72, z - .5, 7.2, .22, 5.2); put(vSlab, s++, x + .4, 5.15, z - .8, 5.2, .22, 4.6);
    put(vGlow, gl++, x - .9, .7, z + 1.5, 4, 1.6, .1); put(vGlow, gl++, x + .6, 3.4, z + 1.1, 2.4, 1.3, .1);
    put(vPool, i, x + 2.6, .12, z + 2.3, 3.2, .1, 1.4);
  });
  F.forEach(([x, z]) => { put(vBody, a++, x, 0, z, 6, 2.8, 4.5, "#d8cdb9"); put(vSlab, s++, x, 2.8, z, 6.6, .3, 5.1); });
  [vBody, vSlab, vGlow, vPool].forEach(m => scene.add(m));

  /* ---------- plot boundaries (one line object) ---------- */
  const lp = [];
  D.plots.forEach(([x, z, w, d]) => {
    const c = [[x - w / 2, z - d / 2], [x + w / 2, z - d / 2], [x + w / 2, z + d / 2], [x - w / 2, z + d / 2]];
    for (let i = 0; i < 4; i++) { const p1 = c[i], p2 = c[(i + 1) % 4]; lp.push(p1[0], .15, p1[1], p2[0], .15, p2[1]); }
  });
  const lgeo = new THREE.BufferGeometry(); lgeo.setAttribute("position", new THREE.Float32BufferAttribute(lp, 3));
  const plotMat = new THREE.LineBasicMaterial({ color: 0xf0c36e, transparent: true, opacity: .5 });
  scene.add(new THREE.LineSegments(lgeo, plotMat));

  /* ---------- trees ---------- */
  const cone = new THREE.ConeGeometry(1.1, 3.4, 6); cone.translate(0, 2.1, 0);
  const trees = new THREE.InstancedMesh(cone, new THREE.MeshStandardMaterial({ roughness: .9 }), D.trees.length);
  D.trees.forEach(([x, z, sc], i) => { put(trees, i, x, 0, z, sc, sc * (.9 + rnd() * .4), sc, ["#2c4a34", "#355a3a", "#26402d"][i % 3]); });
  scene.add(trees);

  /* ---------- street lights: soft glowing points ---------- */
  const sc = document.createElement("canvas"); sc.width = sc.height = 64; const sg = sc.getContext("2d");
  const grd = sg.createRadialGradient(32, 32, 0, 32, 32, 32); grd.addColorStop(0, "rgba(255,230,180,1)"); grd.addColorStop(.25, "rgba(255,180,100,.6)"); grd.addColorStop(1, "rgba(255,150,80,0)");
  sg.fillStyle = grd; sg.fillRect(0, 0, 64, 64);
  const lampPos = [];
  for (let k = -D.n; k <= D.n; k++) { const p = k * D.block;
    for (let t = -S; t < S; t += 10) { if (t % 30 === 0) continue; for (const sd of [-1, 1]) { lampPos.push(p + sd * (ROAD / 2 - .4), 4.2, t, t, 4.2, p + sd * (ROAD / 2 - .4)); } } }
  const lampGeo = new THREE.BufferGeometry(); lampGeo.setAttribute("position", new THREE.Float32BufferAttribute(lampPos, 3));
  scene.add(new THREE.Points(lampGeo, new THREE.PointsMaterial({ size: 3.2, map: new THREE.CanvasTexture(sc), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, color: 0xffc890 })));

  /* ---------- traffic ---------- */
  const CARS = touch ? 140 : 220;
  const carMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1.8, .6, .9), new THREE.MeshBasicMaterial(), CARS);
  const cars = [];
  for (let i = 0; i < CARS; i++) {
    const k = Math.floor(rnd() * (D.n * 2 + 1)) - D.n, alongX = rnd() < .5, dir = rnd() < .5 ? 1 : -1;
    cars.push({ p: k * D.block, alongX, dir, off: rnd() * S * 2, speed: 7 + rnd() * 6 });
    carMesh.setColorAt(i, col.set(dir > 0 ? "#fff1cf" : "#ff5a46"));
  }
  scene.add(carMesh);
  const moveCars = (t) => {
    for (let i = 0; i < CARS; i++) { const c = cars[i];
      const s2 = ((c.off + t * c.speed * c.dir) % (S * 2) + S * 2) % (S * 2) - S, lane = c.dir * 1.3;
      if (c.alongX) { dummy.position.set(s2, .4, c.p + lane); dummy.rotation.set(0, 0, 0); }
      else { dummy.position.set(c.p - lane, .4, s2); dummy.rotation.set(0, Math.PI / 2, 0); }
      dummy.scale.set(1, 1, 1); dummy.updateMatrix(); carMesh.setMatrixAt(i, dummy.matrix); }
    carMesh.instanceMatrix.needsUpdate = true;
  };
  moveCars(0);

  /* ---------- office pin ---------- */
  const [ox, oz, oh] = D.office;
  const pin = new THREE.Group(); pin.position.set(ox, oh + 9, oz); scene.add(pin);
  const pinM = new THREE.MeshStandardMaterial({ color: 0xe2b86a, emissive: 0xc98a2e, emissiveIntensity: .8, metalness: .6, roughness: .25 });
  const head = new THREE.Mesh(new THREE.SphereGeometry(2.6, 24, 16), pinM); pin.add(head);
  const tip = new THREE.Mesh(new THREE.ConeGeometry(2.2, 5, 24), pinM); tip.rotation.x = Math.PI; tip.position.y = -3; pin.add(tip);
  const dot = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), new THREE.MeshBasicMaterial({ color: 0x1a1206 })); dot.position.z = 1.9; pin.add(dot);
  const ring = new THREE.Mesh(new THREE.RingGeometry(2.4, 3, 48), new THREE.MeshBasicMaterial({ color: 0xf5d9a3, transparent: true, side: THREE.DoubleSide, depthWrite: false }));
  ring.rotation.x = -Math.PI / 2; ring.position.set(ox, oh + .2, oz); scene.add(ring);

  /* ---------- camera tour ---------- */
  const Vc = (x, y, z) => new THREE.Vector3(x, y, z);
  const stops = [
    { pos: Vc(250, 175, 290), tgt: Vc(0, 0, 0), hl: Vc(0, 0, 0), r: 0 },
    { pos: Vc(-60, 70, 215), tgt: Vc(-138, 0, 85), hl: Vc(-138, 0, 90), r: 120 },
    { pos: Vc(178, 42, 215), tgt: Vc(105, 2, 118), hl: Vc(105, 0, 115), r: 90 },
    { pos: Vc(-115, 92, 95), tgt: Vc(0, 38, -10), hl: Vc(0, 0, 0), r: 70 },
    { pos: Vc(190, 44, 72), tgt: Vc(112, 8, 0), hl: Vc(110, 0, 0), r: 70 },
    { pos: Vc(ox + 42, oh + 30, oz + 48), tgt: Vc(ox, oh + 6, oz), hl: Vc(ox, 0, oz), r: 40 }
  ];
  const curPos = stops[0].pos.clone(), curTgt = stops[0].tgt.clone(), desPos = new THREE.Vector3(), desTgt = new THREE.Vector3(), tmp = new THREE.Vector3();
  const smooth = t => t * t * (3 - 2 * t);
  let yaw = 0, dragging = false, lastX = 0, mx = 0, my = 0;
  const desired = (p, time) => {
    const i = Math.min(N - 1, Math.floor(p)), f = p - i, e = smooth(Math.max(0, Math.min(1, (f - .15) / .7)));
    desPos.copy(stops[i].pos).lerp(stops[i + 1].pos, e); desTgt.copy(stops[i].tgt).lerp(stops[i + 1].tgt, e);
    hl.center.copy(stops[i].hl).lerp(stops[i + 1].hl, e); hl.radius.value = stops[i].r + (stops[i + 1].r - stops[i].r) * e;
    const ang = (reduce ? 0 : time * .04) * Math.max(0, 1 - p * 2.5) + (reduce ? 0 : Math.sin(time * .22) * .05) + yaw;
    tmp.copy(desPos).sub(desTgt); const ca = Math.cos(ang), sa = Math.sin(ang);
    desPos.set(desTgt.x + tmp.x * ca - tmp.z * sa, desPos.y, desTgt.z + tmp.x * sa + tmp.z * ca);
  };
  canvas.addEventListener("pointerdown", e => { dragging = true; lastX = e.clientX; });
  addEventListener("pointermove", e => {
    if (dragging) { yaw = Math.max(-1.3, Math.min(1.3, yaw - (e.clientX - lastX) * .005)); lastX = e.clientX; }
    if (e.pointerType === "mouse") { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; }
  }, { passive: true });
  addEventListener("pointerup", () => dragging = false); addEventListener("pointercancel", () => dragging = false);

  const resize = () => { const w = stage.clientWidth, h = stage.clientHeight; renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.fov = w / h < .8 ? 60 : 45; camera.updateProjectionMatrix(); };
  addEventListener("resize", resize); resize();

  /* render only while the stage is on screen; solid glass over the canvas on touch devices */
  new IntersectionObserver(es => { storyOn = es[0].isIntersecting; if (touch) document.body.classList.toggle("lite", storyOn); }, { threshold: 0 }).observe(stage);

  const clock = new THREE.Clock(); let first = true, acc = 0, frames = 0;
  const frame = () => {
    requestAnimationFrame(frame);
    const dt = Math.min(clock.getDelta(), .1);
    if (!storyOn || document.hidden) return;
    const t = clock.elapsedTime;
    if (!dragging) yaw *= Math.pow(.15, dt);
    desired(P, t);
    const k = 1 - Math.exp(-dt * (reduce ? 30 : 3));
    curPos.lerp(desPos, k); curTgt.lerp(desTgt, k);
    camera.position.set(curPos.x + mx * 6, curPos.y - my * 4, curPos.z); camera.lookAt(curTgt);
    const near = n => Math.max(0, 1 - Math.abs(P - n) * 1.4);
    plotMat.opacity = .35 + near(1) * .6;
    signMat.color.setHSL(.1, .9, .6 + near(4) * .2);
    pin.position.y = oh + 9 + Math.sin(t * 2) * .8; pin.rotation.y = t * .8;
    const rp = (t * .6) % 1; ring.scale.setScalar(1 + rp * 2.5 + near(5)); ring.material.opacity = (1 - rp) * (.45 + near(5) * .5);
    if (!reduce) moveCars(t);
    renderer.render(scene, camera);
    if (first) { first = false; loader.classList.add("done"); }
    /* adaptive resolution: keep ~50+ fps */
    acc += dt; frames++;
    if (frames >= 60) {
      const avg = acc / frames * 1000;
      if (avg > 22 && dpr > .7) { dpr = Math.max(.7, dpr - .15); renderer.setPixelRatio(dpr); resize(); }
      else if (avg < 13 && dpr < DPR_MAX) { dpr = Math.min(DPR_MAX, dpr + .1); renderer.setPixelRatio(dpr); resize(); }
      acc = 0; frames = 0;
    }
  };
  frame();
})();
