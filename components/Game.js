'use client';
import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import Lenis from 'lenis';
import Sections from './Sections';
import makeAvatars from './avatars';
import { html } from '@/data/content';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

// id, gate title, caption
const STOPS = [
  ['start', 'Kavipriya S', 'B.Tech Information Technology student'],
  ['about', 'About', 'Hello, I\'m Kavipriya S'],
  ['skills', 'Skills', 'Tools I use every day'],
  ['experience', 'Experience', 'Work Experience'],
  ['projects', 'Projects', 'Things I have built'],
  ['certifications', 'Certifications', 'My Certificates'],
  ['education', 'Education', 'Education'],
  ['contact', 'Contact', 'Let us build something together'],
];
const LAST = STOPS.length - 1;

export default function Game() {
  const canvas = useRef(null), ride = useRef(null);
  const [stop, setStop] = useState(0);
  const go = (i) => ride.current?.go(i);

  useEffect(() => {
    const renderer = new THREE.WebGLRenderer({ canvas: canvas.current, antialias: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.9;
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    const scene = new THREE.Scene();
    scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environmentIntensity = 0.45;
    const flow = { value: 0 };
    const vertexShader = 'varying vec3 v; varying vec2 vUv; void main(){ v = position; vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }';
    const sky = new THREE.Mesh(new THREE.SphereGeometry(480, 32, 24), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { flow }, vertexShader,
      fragmentShader: 'uniform float flow; varying vec3 v; void main(){ vec3 d = normalize(v); vec3 c = mix(vec3(.11,.03,.27), vec3(.006,.002,.035), smoothstep(-.05,.55,d.y)); float a = sin(d.x*7. + sin(d.z*5. + flow*.15)*2.) * .5 + .5; c += vec3(.22,.05,.35) * pow(a,3.) * exp(-pow((d.y-.18)*6.,2.)); gl_FragColor = vec4(c,1.); \n#include <colorspace_fragment>\n }' }));
    scene.add(sky);
    const water = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { flow }, vertexShader,
      fragmentShader: 'uniform float flow; varying vec2 vUv; void main(){ float s = pow(.5+.5*sin(vUv.y*14. + flow*5. + sin(vUv.x*23.)*9.), 2.); float edge = smoothstep(0.,.3,vUv.x)*smoothstep(1.,.7,vUv.x); gl_FragColor = vec4(mix(vec3(.35,.18,.75), vec3(.85,.7,1.), s), edge*(.35+.5*s)*smoothstep(0.,.5,vUv.y)); }' });
    scene.fog = new THREE.Fog(0x1c0a4a, 40, 180);
    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 600);
    scene.add(new THREE.HemisphereLight(0xc9a0ff, 0x24064a, 2));
    const sun = new THREE.DirectionalLight(0xff9df5, 1.4); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -15, right: 15, top: 15, bottom: -15 });
    scene.add(sun, sun.target);
    const rim = new THREE.DirectionalLight(0x6fd8ff, 0.9); rim.position.set(10, 6, -12); scene.add(rim);
    const cache = {};
    const mat = (c, glow = 0) => (cache[c + '-' + glow] ||= new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: glow, roughness: 0.6 }));
    const add = (geo, m, x, y, z, parent = scene) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); parent.add(o); return o; };
    const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
    const cyl = (a, b, h, n = 16) => new THREE.CylinderGeometry(a, b, h, n);
    const ball = (r) => new THREE.SphereGeometry(r, 16, 12);
    const ring = (r, t, arc) => new THREE.TorusGeometry(r, t, 10, 64, arc);
    const stone = 0x8a6ac4, neon = 0xc44dff, pink = 0xd46bf0;

    const lantern = (x, y, z) => { const halo = new THREE.Sprite(glowMat); halo.position.set(x, y + 1.7, z); halo.scale.setScalar(2.8); scene.add(halo); add(cyl(0.15, 0.2, 1.4), mat(stone), x, y + 0.7, z); add(box(0.6, 0.7, 0.6), mat(0xffb38a, 1), x, y + 1.7, z); add(cyl(0, 0.6, 0.45, 4), mat(stone), x, y + 2.3, z); };
    const blooms = [];
    const flowers = (x, y, z) => { for (let i = 0; i < 16; i++) blooms.push([x + Math.sin(i * 2.4) * (0.3 + (i % 5) * 0.22), y + 0.15 + (i % 4) * 0.12, z + Math.cos(i * 2.4) * (0.3 + (i % 3) * 0.3)]); };
    const dot = document.createElement('canvas'); dot.width = dot.height = 64;
    const dg = dot.getContext('2d'), fade = dg.createRadialGradient(32, 32, 0, 32, 32, 32);
    fade.addColorStop(0, '#ffffff'); fade.addColorStop(1, '#ffffff00'); dg.fillStyle = fade; dg.fillRect(0, 0, 64, 64);
    const glowMat = new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(dot), color: 0xffa070, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false });
    const label = (text) => {
      const c = document.createElement('canvas'); c.width = 512; c.height = 128;
      const g = c.getContext('2d');
      g.font = '700 64px Outfit, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillStyle = '#f6e6ff'; g.fillText(text, 256, 64);
      const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace;
      return new THREE.Mesh(new THREE.PlaneGeometry(5, 1.25), new THREE.MeshBasicMaterial({ map, transparent: true }));
    };


    // the road through the sky
    const path = new THREE.CatmullRomCurve3(Array.from({ length: 15 }, (_, i) =>
      new THREE.Vector3(Math.sin(i * 0.9) * 14, Math.sin(i * 0.6) * 3, -i * 38)));
    const UP = new THREE.Vector3(0, 1, 0);
    const at = (u, side = 0, y = 0) => {
      const tan = path.getTangentAt(u), p = path.getPointAt(u);
      p.addScaledVector(new THREE.Vector3().crossVectors(tan, UP).normalize(), side).y += y;
      return { p, angle: Math.atan2(-tan.x, -tan.z), tan };
    };
    const group = (u, side = 0, y = 0, turn = 0) => {
      const g = new THREE.Group(), s = at(u, side, y);
      g.position.copy(s.p); g.rotation.y = s.angle + turn; scene.add(g);
      return g;
    };
    const [roadA, roadB] = [0x4b2f86, 0x6a4aa8].map((color) => new THREE.MeshStandardMaterial({ color, roughness: 0.22, metalness: 0.45 }));
    for (let i = 0; i <= 420; i++) {
      const u = i / 420, g = group(u);
      add(box(7, 0.5, 1.4), (i % 2 ? roadA : roadB), 0, -0.25, 0, g).receiveShadow = true;
      [-3.4, 3.4].forEach((x) => add(box(0.12, 0.12, 1.4), mat(neon, 1), x, 0.05, 0, g));
      if (i % 9 === 0) [-4, 4].forEach((x) => { const p = at(u, x).p; lantern(p.x, p.y - 0.6, p.z); flowers(p.x, p.y - 0.4, p.z); });
    }

    // floating islands with trees and waterfalls beside the road
    for (let i = 4; i < 46; i++) {
      const g = group((i + 0.5) / 46, (i % 2 ? 1 : -1) * (19 + (i % 4) * 6), (i % 5) * 2 - 6);
      add(cyl(5, 4.4, 1), mat(stone), 0, 0, 0, g);
      add(cyl(4.4, 0.4, 8, 7), mat(0x2e1560), 0, -4.5, 0, g);
      add(new THREE.PlaneGeometry(2.2, 14), water, i % 2 ? -3 : 3, -7, 4, g);
      for (let k = 0; k < 5; k++) {
        const tall = 1.6 + (k % 3) * 0.9;
        add(new THREE.OctahedronGeometry(0.8), mat(k % 2 ? pink : 0x8d4be0, 0.45), Math.sin(k * 2) * 2.6, 0.5 + tall * 0.6, Math.cos(k * 2) * 2, g).scale.set(0.8, tall, 0.8);
      }
    }

    // canvas text used for gate names, boards and words painted on the road
    const text = (lines, w, h, bg) => {
      const c = document.createElement('canvas'); c.width = 1024; c.height = Math.round((1024 * h) / w);
      const g = c.getContext('2d');
      if (bg) { g.fillStyle = bg; g.fillRect(0, 0, c.width, c.height); g.strokeStyle = '#d68bff'; g.lineWidth = 16; g.strokeRect(0, 0, c.width, c.height); }
      const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 8;
      const draw = () => {
        g.clearRect(0, 0, c.width, c.height);
        if (bg) { g.fillStyle = bg; g.fillRect(0, 0, c.width, c.height); }
        g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
        g.fillStyle = '#ffffff'; g.strokeStyle = '#1a0440'; g.lineWidth = 18;
        const two = lines.length > 1;
        if (bg && !two) { // signs: wrap onto lines instead of squeezing
          let size = 150, rows;
          do {
            size -= 6; g.font = `700 ${size}px Outfit, sans-serif`; rows = [''];
            lines[0].split(' ').forEach((word) => {
              const next = rows[rows.length - 1] ? rows[rows.length - 1] + ' ' + word : word;
              if (g.measureText(next).width > 920 && rows[rows.length - 1]) rows.push(word); else rows[rows.length - 1] = next;
            });
          } while (size > 60 && (rows.length * size * 1.2 > c.height - 40 || rows.some((r) => g.measureText(r).width > 920)));
          rows.forEach((r, i) => g.fillText(r, 512, c.height / 2 + (i - (rows.length - 1) / 2) * size * 1.2, 940));
          map.needsUpdate = true;
          return;
        }
        lines.forEach((line, i) => {
          if (/^M\d/.test(line)) {
            g.save(); g.translate(512 - 170, c.height * 0.38 - 170); g.scale(340 / 24, 340 / 24);
            g.strokeStyle = '#ffffff'; g.lineWidth = 1.5; g.lineCap = 'round'; g.stroke(new Path2D(line)); g.restore();
            return;
          }
          g.font = `${two && i ? 700 : 400} ${two ? (i ? 170 : 260) : 190}px ${two && i ? 'Outfit' : "Outfit"}, sans-serif`;
          const y = two ? c.height * (i ? 0.72 : 0.38) : c.height / 2;
          g.strokeText(line, 512, y, two ? 800 : 960); g.fillText(line, 512, y, two ? 800 : 960);
        });
        map.needsUpdate = true;
      };
      draw();
      Promise.all([document.fonts.load('700 96px Outfit'), document.fonts.load('400 96px Outfit')]).then(draw, () => {});
      return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map, transparent: true, toneMapped: false }));
    };
    const stopU = (i) => 0.02 + (i / LAST) * 0.9;
    STOPS.slice(1).forEach(([id, name], k) => {
      const i = k + 1, g = group(stopU(i) + 0.025);
      [-5, 5].forEach((x) => { add(box(1, 5, 1.2), mat(stone), x, 2.5, 0, g); add(box(0.35, 5, 0.35), mat(neon, 1.9), x * 0.86, 2.5, 0.7, g); });
      add(ring(5, 0.55, Math.PI), mat(stone), 0, 5, 0, g);
      add(ring(4.4, 0.24, Math.PI), mat(neon, 1.9), 0, 5, 0.7, g);
      add(box(8.6, 0.08, 0.5), mat(0xffd27a, 1.6), 0, 0.06, 0.7, g);
      const title = text([name], 8, 2.4, '#2a0870'); title.material.fog = false; title.position.set(0, 7.5, 1); g.add(title);
      // billboards with the headings from the current portfolio
      [...(html[id] || '').matchAll(/<h3[^>]*>(.*?)<\/h3>/gs)].slice(0, 4).forEach((m, n) => {
        if (id === 'about' || id === 'education') return;
        const side = n % 2 ? 1 : -1;
        const board = group(stopU(i) - 0.035 + n * 0.015, side * 8, 3.5, -side * 0.25);
        const plain = new DOMParser().parseFromString(m[1], 'text/html').body.textContent;
        const sign = text([plain], 7, 3.6, '#1c0648'); sign.material.fog = false; board.add(sign);
      });
    });
    // one large, wrapped-by-hand board for education
    const edu = document.createElement('canvas'); edu.width = 1024; edu.height = 704;
    const eduMap = new THREE.CanvasTexture(edu); eduMap.colorSpace = THREE.SRGBColorSpace; eduMap.anisotropy = 8;
    const drawEdu = () => {
      const g = edu.getContext('2d');
      g.fillStyle = '#1c0648'; g.fillRect(0, 0, 1024, 704);
      g.textAlign = 'center'; g.textBaseline = 'middle';
      [['B.Tech, Information', 82, 80], ['Technology', 82, 170], ['2024 to 2028, CGPA 8.03', 58, 270], ["St. Joseph's Institute of Technology", 48, 345], ['Higher Secondary', 76, 490], ['12th: 66.16%   10th: 51%', 58, 590]].forEach(([line, size, y]) => {
        g.font = `700 ${size}px Outfit, sans-serif`; g.fillStyle = size > 70 ? '#ffffff' : '#f0c4ff'; g.fillText(line, 512, y, 970);
      });
      g.fillStyle = '#c77dff'; g.fillRect(212, 410, 600, 6);
      eduMap.needsUpdate = true;
    };
    drawEdu(); document.fonts.load('700 82px Outfit').then(drawEdu, () => {});
    group(stopU(STOPS.findIndex((x) => x[0] === 'education')) + 0.012, -9, 4.5, 0.3).add(new THREE.Mesh(new THREE.PlaneGeometry(8, 5.5), new THREE.MeshBasicMaterial({ map: eduMap, toneMapped: false, fog: false })));
    ['Python', 'Java', 'SQL', 'HTML', 'CSS', 'JavaScript', 'Flask', 'Figma'].forEach((word, n) => {
      const g = group(stopU(2) - 0.06 + n * 0.01, 0, 0.06);
      const m = text([word], 6, 2.4); m.rotation.x = -Math.PI / 2; g.add(m);
    });

    // hub: a glowing portal for each section, floating around the start
    const hub = group(0.02), doors = [];
    const ICONS = {
      about: 'M16 8a4 4 0 1 1-8 0a4 4 0 0 1 8 0 M4 21c0-4 4-6 8-6s8 2 8 6',
      skills: 'M8 6l-6 6 6 6 M16 6l6 6-6 6 M14 4l-4 16',
      experience: 'M3 8h18v12H3z M8 8V4h8v4 M3 13h18',
      projects: 'M4 5h16v11H4z M2 20h20',
      certifications: 'M7 4h10v5a5 5 0 0 1-10 0z M7 6H3c0 3 2 5 4 5 M17 6h4c0 3-2 5-4 5 M12 14v5 M8 20h8',
      education: 'M2 9l10-5 10 5-10 5z M6 11v5c3 3 9 3 12 0v-5 M22 9v6',
      contact: 'M3 6h18v13H3z M3 7l9 7 9-7' };
    const arch = new THREE.Shape(); arch.moveTo(-2, 0); arch.lineTo(-2, 3); arch.absarc(0, 3, 2, Math.PI, 0, true); arch.lineTo(2, 0);
    const doorGeo = new THREE.ShapeGeometry(arch, 32);
    const portals = [['about', -22, 2.5, -20], ['skills', -9.5, 5, -27], ['education', -12, -0.5, -10], ['projects', 9.5, 5, -27], ['experience', 20, 5, -20], ['certifications', 12, -0.5, -10], ['contact', 23, -1, -19]].map(([id, x, y, z]) => {
      const g = new THREE.Group(), to = STOPS.findIndex((s) => s[0] === id); g.position.set(x, y, z); hub.add(g);
      add(cyl(3.8, 3.3, 0.7, 24), mat(stone), 0, -0.35, 0, g);
      add(cyl(3.3, 0.3, 5, 7), mat(0x2e1560), 0, -3.2, 0, g);
      add(new THREE.PlaneGeometry(1.5, 8), water, 0, -4.4, 3.4, g);
      const face = text([ICONS[id], STOPS[to][1]], 4, 5, '#3a0f8a'); face.position.z = 0.36; g.scale.setScalar(1.2);
      face.geometry.dispose(); face.geometry = doorGeo.clone();
      const uv = face.geometry.attributes.uv, pos = face.geometry.attributes.position;
      for (let i = 0; i < uv.count; i++) uv.setXY(i, (pos.getX(i) + 2) / 4, pos.getY(i) / 5);
      face.material.fog = false; g.add(face); face.userData.to = to; doors.push(face);
      [-2.2, 2.2].forEach((px) => { add(box(0.5, 3, 0.6), mat(stone), px, 1.5, 0, g); add(box(0.12, 3, 0.12), mat(neon, 1.6), px * 0.91, 1.5, 0.3, g); });
      add(ring(2.2, 0.28, Math.PI), mat(stone), 0, 3, 0, g);
      add(ring(2, 0.08, Math.PI), mat(neon, 1.6), 0, 3, 0.3, g);
      for (let k = 0; k <= 22; k++) { // blossom vines over the arch
        const a = (k / 22) * Math.PI;
        add(ball(0.14 + (k % 3) * 0.05), mat([0xd46bf0, 0x9b5cf0, 0xffa8e8][k % 3], 0.35), Math.cos(a) * 2.35, 3 + Math.sin(a) * 2.35, 0.2 + (k % 2) * 0.15, g);
      }
      [-3, 3].forEach((px) => { add(box(0.4, 0.55, 0.4), mat(0xffb38a, 1.2), px, 0.8, 1.5, g); add(cyl(0.08, 0.1, 0.6), mat(stone), px, 0.3, 1.5, g); add(ball(0.7), mat(0x8d4be0, 0.25), px * 0.9, 0.3, 0, g); });
      return { g, x, y };
    });
    const keep = new THREE.Group(); keep.position.set(0, 13, -65); hub.add(keep);
    add(cyl(11, 1, 9, 9), mat(0x2e1560), 0, -4.5, 0, keep);
    add(box(14, 5, 4), mat(0xa477e0, 0.3), 0, 2, 0, keep);
    [[0, 15], [-4, 11], [4, 11], [-8, 7], [8, 7]].forEach(([x, h]) => {
      add(cyl(1.2, 1.4, h), mat(0xa477e0, 0.3), x, h / 2, 1, keep);
      add(cyl(0, 1.8, 4), mat(neon, 0.6), x, h + 2, 1, keep);
      add(box(0.6, 1.1, 0.2), mat(0xffc0e8, 1.3), x, h - 2, 2.5, keep);
    });
    add(ring(13, 0.12), mat(neon, 1.4), 0, 8, 0, keep).rotation.x = 1.35;

    // castle at the end of the road
    const castle = group(1, 0, 0); castle.translateZ(-22);
    [[0, 30], [-5, 23], [5, 23], [-10, 17], [10, 17], [-14, 11], [14, 11]].forEach(([x, h]) => {
      add(cyl(2, 2.3, h), mat(0xa477e0, 0.2), x, h / 2 - 3, 0, castle);
      add(cyl(0, 2.9, 6), mat(neon, 0.5), x, h, 0, castle);
      add(box(0.9, 1.8, 0.2), mat(0xffc0e8, 1), x, h - 7, 2.3, castle);
    });
    add(box(26, 10, 6), mat(0xa477e0, 0.2), 0, 2, -1, castle);
    const halo = add(ring(22, 0.18), mat(neon, 1), 0, 18, 0, castle); halo.rotation.x = 1.3;

    // moon, clouds, balloons, stars
    add(ball(16), mat(0x9b5cf0, 0.4), -90, 60, -420).material.fog = false;
    const puff = new THREE.SpriteMaterial({ map: glowMat.map, color: 0x6a3cb0, opacity: 0.12, depthWrite: false });
    for (let i = 0; i < 360; i++) {
      const c = new THREE.Sprite(puff), side = i % 2 ? 1 : -1;
      c.position.set(side * (26 + (i % 7) * 10) + Math.sin(i * 2.4) * 8, -18 + (i % 9) * 2.2, -i * 1.6);
      c.scale.set(22 + (i % 5) * 4, 11 + (i % 3) * 3, 1); scene.add(c);
    }
    const aura = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowMat.map, color: 0xb57bff, opacity: 0.7, fog: false, depthWrite: false, blending: THREE.AdditiveBlending }));
    aura.position.set(-90, 60, -424); aura.scale.setScalar(80); scene.add(aura);
    // glowing stage where the journey starts
    const stage = group(0.02, 0, 0.04);
    [1.6, 2.7, 3.2].forEach((r) => add(ring(r, 0.035), mat(0xe0a0ff, 1.6), 0, 0, 0, stage).rotation.x = Math.PI / 2);
    const balloons = Array.from({ length: 10 }, (_, i) => {
      const g = group(i / 10 + 0.05, (i % 2 ? 1 : -1) * (14 + (i % 3) * 5), 13 + (i % 4) * 2);
      add(ball(2.2), mat(pink, 0.35), 0, 0, 0, g); add(box(0.9, 0.7, 0.9), mat(stone), 0, -3.4, 0, g);
      g.userData.y = g.position.y;
      return g;
    });
    const stars = new THREE.BufferGeometry().setFromPoints(Array.from({ length: 1500 }, (_, i) =>
      new THREE.Vector3(Math.sin(i * 91) * 200, 5 + ((i * 37) % 110), 40 - ((i * 53) % 620))));
    scene.add(new THREE.Points(stars, new THREE.PointsMaterial({ color: 0xffffff, size: 0.45, fog: false })));
    const { girl, cat, wheels } = makeAvatars(scene);

    const petal = new THREE.Shape();
    for (let i = 0; i <= 40; i++) { const a = (i / 40) * Math.PI * 2, r = 0.1 + 0.08 * Math.abs(Math.sin(a * 2.5)); petal[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); }
    const field = new THREE.InstancedMesh(new THREE.ShapeGeometry(petal), new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0x6a1fa0, side: THREE.DoubleSide }), blooms.length);
    const o = new THREE.Object3D(), tint = new THREE.Color();
    blooms.forEach((p, i) => {
      o.position.set(...p); o.rotation.set(-1.2 + Math.sin(i) * 0.6, Math.sin(i * 3) * 0.6, i); o.updateMatrix();
      field.setMatrixAt(i, o.matrix); field.setColorAt(i, tint.setHex([0xd46bf0, 0x9b5cf0, 0xffa8e8][i % 3]));
    });
    scene.add(field);
    const sparks = new THREE.BufferGeometry().setFromPoints(Array.from({ length: 700 }, (_, i) =>
      at((i % 350) / 350, Math.sin(i * 12.9) * 18, 1 + ((i * 7) % 11)).p));
    const fireflies = new THREE.Points(sparks, new THREE.PointsMaterial({ map: glowMat.map, color: 0xffd6ff, size: 0.55, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    scene.add(fireflies);
    const flies = Array.from({ length: 24 }, (_, i) => {
      const g = group(i / 25 + 0.02, (i % 2 ? 1 : -1) * (5 + (i % 3)), 2 + (i % 4));
      const wings = [-1, 1].map((side) => { const w = new THREE.Group(); add(new THREE.CircleGeometry(0.22, 10), mat(0xe08cff, 0.9), side * 0.22, 0, 0, w).rotation.x = -Math.PI / 2; g.add(w); return w; });
      return { g, wings, y: g.position.y };
    });
    [girl, cat].forEach((c) => c.traverse((m) => (m.castShadow = true)));

    // optional real model: put public/models/girl.glb (with a walk animation) to replace the simple girl
    let mixer = null, alive = true, idle = 2;
    new GLTFLoader().load('/models/girl.glb', ({ scene: model, animations }) => {
      if (!alive) return;
      const size = new THREE.Box3().setFromObject(model).getSize(new THREE.Vector3());
      model.scale.setScalar(3.2 / size.y); model.rotation.y = Math.PI;
      girl.children.forEach((c) => (c.visible = false)); girl.add(model);
      if (animations[0]) { mixer = new THREE.AnimationMixer(model); mixer.clipAction(animations[0]).play(); }
    }, undefined, () => {});

    const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4 }));
    composer.addPass(new RenderPass(scene, camera));
    composer.addPass(new UnrealBloomPass(new THREE.Vector2(512, 512), 0.25, 0.3, 0.93));
    composer.addPass(new OutputPass());

    const lenis = new Lenis({ lerp: 0.07 });
    const limit = () => document.documentElement.scrollHeight - innerHeight;
    ride.current = { go: (i) => lenis.scrollTo((i / LAST) * limit(), { duration: 2.5 }) };
    const keys = {};
    let jump = 0, vy = 0, walk = 0, shown = 0, last = scrollY / limit() || 0;
    const down = (e) => {
      if (e.target.closest?.('input, textarea, button, a')) return;
      if (['KeyW', 'KeyS', 'ArrowUp', 'ArrowDown', 'Space'].includes(e.code)) e.preventDefault();
      keys[e.code] = true;
      if (e.code === 'Space' && !jump) vy = 8;
    };
    const up = (e) => (keys[e.code] = false);
    const resize = () => { renderer.setSize(innerWidth, innerHeight, false); composer.setSize(innerWidth, innerHeight); camera.aspect = innerWidth / innerHeight; camera.fov = innerWidth < innerHeight ? 78 : 55; camera.updateProjectionMatrix(); const k = THREE.MathUtils.clamp(camera.aspect / 1.7, 0.36, 1); portals.forEach(({ g, x, y }) => { g.position.x = x * k; g.position.y = y; g.scale.setScalar(Math.sqrt(k)); }); };
    const ray = new THREE.Raycaster();
    const pick = (e) => {
      if (e.target !== canvas.current) return;
      ray.setFromCamera(new THREE.Vector2((e.clientX / innerWidth) * 2 - 1, 1 - (e.clientY / innerHeight) * 2), camera);
      const hit = ray.intersectObjects(doors)[0];
      if (hit) ride.current.go(hit.object.userData.to);
    };
    addEventListener('click', pick);
    addEventListener('keydown', down); addEventListener('keyup', up); addEventListener('resize', resize); resize();

    const clock = new THREE.Clock(), eye = new THREE.Vector3();
    let first = true;
    renderer.setAnimationLoop((ms) => {
      const dt = Math.min(clock.getDelta(), 0.05), t = clock.elapsedTime;
      const drive = (keys.KeyW || keys.ArrowUp ? 1 : 0) - (keys.KeyS || keys.ArrowDown ? 1 : 0);
      if (drive) lenis.scrollTo(scrollY + drive * 130, { immediate: false, lerp: 0.1 });
      lenis.raf(ms);
      const p = THREE.MathUtils.clamp(scrollY / limit() || 0, 0, 1), speed = p - last; last = p;
      const u = 0.02 + p * 0.9, here = at(u);
      const moving = Math.abs(speed) > 0.00002;
      if (moving) walk += dt * 10;
      vy -= 20 * dt; jump = Math.max(jump + vy * dt, 0); if (!jump) vy = 0;
      girl.position.copy(here.p); girl.position.y += jump;
      idle = moving ? 0 : idle + dt;
      const face = here.angle + (speed < -0.00002 ? Math.PI : 0);
      girl.rotation.y += Math.atan2(Math.sin(face - girl.rotation.y), Math.cos(face - girl.rotation.y)) * Math.min(1, dt * 7);
      if (moving) wheels.forEach((w) => (w.rotation.x -= dt * 12));
      mixer?.update(moving ? dt : 0);
      const c = at(u, -1.8); cat.position.copy(c.p); cat.position.y += moving ? Math.abs(Math.sin(walk)) * 0.15 : 0; cat.rotation.y = c.angle;

      eye.copy(here.p).addScaledVector(here.tan, -8).y += 4.7;
      if (first) camera.position.copy(eye); else camera.position.lerp(eye, 1 - Math.exp(-dt * 5));
      first = false;
      camera.lookAt(eye.copy(here.p).addScaledVector(here.tan, 10).setY(here.p.y + 2.5));
      flow.value = t; sky.position.copy(camera.position);
      sun.target.position.copy(here.p); sun.position.copy(here.p).add({ x: -8, y: 15, z: 10 });
      flies.forEach((f, i) => { f.g.position.y = f.y + Math.sin(t + i) * 0.5; f.wings.forEach((w, k) => (w.rotation.z = (k ? 1 : -1) * Math.sin(t * 9 + i) * 0.9)); });
      balloons.forEach((g, i) => (g.position.y = g.userData.y + Math.sin(t + i) * 0.8));
      halo.rotation.z = t * 0.1;
      fireflies.position.y = Math.sin(t * 0.7) * 0.4;
      const s = Math.round(p * LAST);
      if (s !== shown) { shown = s; setStop(s); }
      composer.render();
    });

    return () => {
      alive = false; renderer.setAnimationLoop(null); lenis.destroy(); composer.dispose(); renderer.dispose();
      removeEventListener('click', pick); removeEventListener('keydown', down); removeEventListener('keyup', up); removeEventListener('resize', resize);
    };
  }, []);

  const [id, name, line] = STOPS[stop];
  return (<div className="game">
    <canvas ref={canvas} className="world" aria-label="3D portfolio journey" />
    <div style={{ height: `${STOPS.length * 160}vh` }} />
    <header className="hud name panel"><h1><span aria-hidden="true">🦋 </span>Kavipriya S</h1><p>{stop ? name : 'Web Developer and UI/UX Designer'}</p>
      {!stop && <div className="cta"><button onClick={() => go(STOPS.findIndex((x) => x[0] === 'projects'))}>View projects</button><button onClick={() => go(LAST)}>Contact me</button></div>}
    </header>
    <nav className="menu">{STOPS.map(([k, n], i) => <button key={k} aria-current={i === stop} onClick={() => go(i)}>{i ? n : 'Start'}</button>)}</nav>
    {stop > 0 && <aside key={id} className={`sheet content ${id}`} data-lenis-prevent onClick={(e) => {
      const to = STOPS.findIndex((x) => e.target.getAttribute?.('href') === `#${x[0]}`);
      if (to > 0) { e.preventDefault(); go(to); }
    }} onSubmit={(e) => {
      e.preventDefault();
      const [n, m, msg] = [...e.target.querySelectorAll('input, textarea')].map((x) => x.value);
      location.href = `mailto:kavipriya.skip@gmail.com?subject=${encodeURIComponent('Portfolio message from ' + n)}&body=${encodeURIComponent(msg + '\n\n' + n + ' (' + m + ')')}`;
    }}><Sections only={id} /></aside>}
    <footer className="hud caption panel"><p>{line}</p>
      <small className="keys"><kbd>W</kbd><kbd>S</kbd> Ride <kbd>Space</kbd> Jump <kbd>Click</kbd> Open a portal</small>
      <small className="touch">Swipe to ride. Tap a portal to open it.</small>
    </footer>
  </div>);
}
