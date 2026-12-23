import * as THREE from 'three';

export default function makeAvatars(scene) {
  const std = (color, roughness = 0.65, glow = 0) => new THREE.MeshStandardMaterial({ color, roughness, emissive: color, emissiveIntensity: glow, side: THREE.DoubleSide });
  const suit = std(0x17121f), skin = std(0xf2bfa6, 0.8, 0.08), hair = std(0x2a120f, 0.4, 0.12), bow = std(0xc44dff, 0.4, 0.5), white = std(0xf6ecff, 0.6, 0.18), dark = std(0x120818);
  const add = (p, geo, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); p.add(o); return o; };
  const ball = (r) => new THREE.SphereGeometry(r, 32, 24);
  const lathe = (pts) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), 32);
  const tube = (pts, r) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), 24, r, 8);
  const limb = (p, x, y) => { const g = new THREE.Group(); g.position.set(x, y, 0); p.add(g); return g; };

  const girl = new THREE.Group(); scene.add(girl);
  // fashion-doll proportions: long legs, narrow waist, small head (front is -z)
  const cloth = new THREE.MeshPhysicalMaterial({ color: 0x15111c, roughness: 0.55, sheen: 1, sheenColor: 0x7b5aa8, sheenRoughness: 0.45, side: THREE.DoubleSide });
  const gloss = new THREE.MeshPhysicalMaterial({ color: 0x08060c, roughness: 0.15, clearcoat: 1 });
  const gold = new THREE.MeshStandardMaterial({ color: 0xffcc66, metalness: 1, roughness: 0.22, emissive: 0x3a2200 });
  const eyeW = std(0xffffff, 0.3, 0.3), iris = std(0x6b3420, 0.15), lip = std(0xd4527a, 0.25, 0.15), blush = std(0xf29a9a, 0.9, 0.12);
  const V = (x, y, z) => [x, y, z];
  const legs = [-0.14, 0.14].map((x) => {
    const g = limb(girl, x, 1.95);
    add(g, lathe([[0.085, -1.72], [0.095, -1.2], [0.11, -0.9], [0.15, -0.35], [0.165, 0.05]]), cloth);
    add(g, new THREE.CylinderGeometry(0.055, 0.045, 0.14, 16), skin, 0, -1.76);
    add(g, new THREE.ConeGeometry(0.085, 0.36, 20), gloss, 0, -1.87, -0.1).rotation.x = -Math.PI / 2;
    add(g, ball(0.085), gloss, 0, -1.86, 0.03);
    add(g, new THREE.CylinderGeometry(0.022, 0.012, 0.18, 8), gloss, 0, -1.86, 0.08);
    return g;
  });
  // blazer, camisole, lapels, belt
  add(girl, lathe([[0, 1.82], [0.31, 1.86], [0.3, 1.98], [0.23, 2.2], [0.3, 2.55], [0.34, 2.74], [0.24, 2.87], [0.09, 2.95]]), cloth).scale.z = 0.7;
  add(girl, lathe([[0.34, 1.72], [0.315, 1.98], [0.245, 2.2]]), cloth).scale.z = 0.74;
  add(girl, new THREE.TorusGeometry(0.235, 0.028, 8, 40), gloss, 0, 2.18).rotation.x = Math.PI / 2;
  girl.children[girl.children.length - 1].scale.y = 0.72;
  add(girl, new THREE.BoxGeometry(0.1, 0.075, 0.03), gold, 0, 2.18, -0.185);
  add(girl, new THREE.CylinderGeometry(0.07, 0.085, 0.26, 16), skin, 0, 3.02);
  [-1, 1].forEach((s) => {
    add(girl, tube([V(s * 0.12, 2.93, -0.13), V(s * 0.17, 2.68, -0.25), V(s * 0.02, 2.3, -0.2)], 0.035), gloss);
    add(girl, ball(0.028), gold, 0, 2.32 - (s + 1) * 0.08, -0.215);
  });
  add(girl, tube([V(-0.09, 2.95, -0.09), V(0, 2.82, -0.21), V(0.09, 2.95, -0.09)], 0.016), gold);
  // head and face
  add(girl, ball(0.31), skin, 0, 3.35).scale.set(0.92, 1.05, 0.92);
  [-1, 1].forEach((s) => {
    add(girl, ball(0.072), eyeW, s * 0.105, 3.37, -0.252).scale.set(1.1, 1, 0.45);
    add(girl, ball(0.047), iris, s * 0.102, 3.367, -0.282).scale.z = 0.4;
    add(girl, ball(0.022), dark, s * 0.102, 3.367, -0.3).scale.z = 0.4;
    add(girl, ball(0.012), eyeW, s * 0.087, 3.388, -0.31);
    add(girl, tube([V(s * 0.035, 3.415, -0.285), V(s * 0.11, 3.448, -0.29), V(s * 0.2, 3.425, -0.245)], 0.011), dark);
    add(girl, tube([V(s * 0.04, 3.475, -0.285), V(s * 0.12, 3.51, -0.27), V(s * 0.19, 3.48, -0.23)], 0.01), hair);
    add(girl, ball(0.035), blush, s * 0.17, 3.27, -0.235).scale.set(1.2, 0.7, 0.3);
    add(girl, new THREE.TorusGeometry(0.055, 0.012, 8, 24), gold, s * 0.29, 3.23, -0.03).rotation.y = Math.PI / 2;
  });
  add(girl, ball(0.026), skin, 0, 3.3, -0.29);
  add(girl, tube([V(-0.065, 3.22, -0.268), V(0, 3.2, -0.29), V(0.065, 3.22, -0.268)], 0.017), lip);
  const arms = [-1, 1].map((s) => {
    const g = limb(girl, s * 0.33, 2.73);
    add(g, ball(0.105), cloth);
    add(g, tube([V(0, 0, 0), V(s * 0.1, -0.42, 0.02), V(s * 0.12, -0.82, -0.03)], 0.075), cloth);
    add(g, new THREE.TorusGeometry(0.055, 0.014, 8, 24), gold, s * 0.12, -0.85, -0.03).rotation.x = Math.PI / 2;
    add(g, ball(0.058), skin, s * 0.122, -0.93, -0.035).scale.set(0.8, 1.35, 0.8);
    return g;
  });
  // structured handbag
  add(arms[0], new THREE.BoxGeometry(0.2, 0.36, 0.48), gloss, -0.17, -1.2, -0.03);
  add(arms[0], new THREE.TorusGeometry(0.13, 0.022, 8, 24, Math.PI), gloss, -0.15, -1.02, -0.03).rotation.y = Math.PI / 2;
  add(arms[0], new THREE.BoxGeometry(0.02, 0.07, 0.1), gold, -0.28, -1.16, -0.03);
  // long glossy waves
  const sheen = std(0x4a1f2c, 0.25, 0.14);
  add(girl, new THREE.SphereGeometry(0.335, 32, 24, 0, Math.PI * 2, 0, Math.PI * 0.36), hair, 0, 3.37, 0.005).rotation.x = 0.25;
  add(girl, ball(0.31), hair, 0, 3.37, 0.08);
  for (let i = 0; i < 66; i++) {
    const a = -1.7 + (i % 22) * 0.162, layer = Math.floor(i / 22), r = 0.31 - layer * 0.04;
    const pts = Array.from({ length: 11 }, (_, k) => {
      const spread = 1 + Math.sin((k / 10) * Math.PI) * 0.28, wave = Math.sin(k * 1.5 + layer) * 0.05 * (k / 5);
      return V(Math.sin(a) * r * spread + wave, 3.52 - k * (0.152 - layer * 0.01), Math.cos(a) * r * (1 - k * 0.025) + 0.09 + wave * 0.4);
    });
    add(girl, tube(pts, 0.036), i % 5 ? hair : sheen);
    add(girl, ball(0.036), i % 5 ? hair : sheen, ...pts[10]);
  }
  // ribbon bow
  const wing = new THREE.Shape();
  wing.moveTo(0, 0); wing.bezierCurveTo(0.14, 0.2, 0.36, 0.2, 0.33, 0); wing.bezierCurveTo(0.36, -0.17, 0.14, -0.16, 0, 0);
  const loop = new THREE.ExtrudeGeometry(wing, { depth: 0.04, bevelSize: 0.015, bevelThickness: 0.015 });
  add(girl, loop, bow, 0, 3.47, 0.44);
  add(girl, loop, bow, 0, 3.47, 0.48).rotation.y = Math.PI;
  add(girl, ball(0.07), bow, 0, 3.47, 0.48);

  const cat = new THREE.Group(); scene.add(cat);
  add(cat, lathe([[0, 0], [0.36, 0.05], [0.42, 0.3], [0.3, 0.65], [0.16, 0.85], [0, 0.9]]), white);
  add(cat, ball(0.34), white, 0, 1.08, -0.04).scale.set(1.12, 0.95, 1);
  [-1, 1].forEach((s) => {
    add(cat, new THREE.ConeGeometry(0.13, 0.28, 16), white, s * 0.22, 1.39, -0.04).rotation.z = -s * 0.3;
    add(cat, ball(0.04), dark, s * 0.13, 1.11, -0.36);
    add(cat, ball(0.13), white, s * 0.17, 0.09, -0.28);
    add(cat, loop, bow, 0, 0.82, 0.24).scale.set(s * 0.6, 0.6, 1);
  });
  add(cat, tube([[0, 0.15, 0.3], [0.3, 0.1, 0.6], [0.6, 0.35, 0.55], [0.55, 0.75, 0.45]], 0.09), white);
  add(cat, ball(0.09), white, 0.55, 0.75, 0.45);
  // seated on a scooter: lower the rider, bend the legs, reach for the handlebar
  const rider = new THREE.Group(); [...girl.children].forEach((c) => rider.add(c)); rider.position.y = -0.5; girl.add(rider);
  legs.forEach((l) => (l.visible = false));
  arms.forEach((a) => (a.rotation.x = 0.95));
  arms[0].children.slice(-3).forEach((c) => (c.visible = false));
  const paint = new THREE.MeshPhysicalMaterial({ color: 0x9b3fe0, roughness: 0.25, metalness: 0.3, clearcoat: 1 });
  [-1, 1].forEach((s) => {
    add(girl, tube([V(s * 0.14, 1.45, 0.05), V(s * 0.2, 1.38, -0.5)], 0.13), cloth);
    add(girl, tube([V(s * 0.2, 1.38, -0.5), V(s * 0.21, 0.72, -0.62)], 0.09), cloth);
    add(girl, ball(0.13), cloth, s * 0.2, 1.38, -0.5);
    add(girl, ball(0.1), gloss, s * 0.21, 0.66, -0.7).scale.set(0.9, 0.7, 1.9);
    add(girl, ball(0.08), gloss, s * 0.45, 1.72, -0.77);
  });
  const wheels = [-1.1, 0.9].map((z) => {
    const w = limb(girl, 0, 0.45); w.position.z = z;
    add(w, new THREE.TorusGeometry(0.34, 0.12, 14, 32), gloss).rotation.y = Math.PI / 2;
    add(w, new THREE.BoxGeometry(0.08, 0.5, 0.07), gold); add(w, new THREE.BoxGeometry(0.08, 0.07, 0.5), gold);
    return w;
  });
  add(girl, new THREE.BoxGeometry(0.62, 0.12, 1.1), paint, 0, 0.56, -0.4);
  add(girl, ball(0.45), paint, 0, 0.92, 0.6).scale.set(0.85, 0.85, 1.5);
  add(girl, new THREE.CapsuleGeometry(0.17, 0.55, 8, 16), gloss, 0, 1.3, 0.3).rotation.x = Math.PI / 2;
  add(girl, ball(0.4), paint, 0, 1.05, -0.95).scale.set(0.9, 1.4, 0.45);
  add(girl, tube([V(0, 0.45, -1.1), V(0, 1.72, -0.82)], 0.07), paint);
  add(girl, tube([V(-0.48, 1.72, -0.77), V(0, 1.76, -0.82), V(0.48, 1.72, -0.77)], 0.045), gold);
  add(girl, ball(0.14), std(0xfff2c0, 0.3, 1.2), 0, 1.58, -1.02);
  add(girl, ball(0.09), std(0xff5c9a, 0.3, 1), 0, 1.02, 1.27);
  return { girl, cat, legs, arms, wheels };
}
