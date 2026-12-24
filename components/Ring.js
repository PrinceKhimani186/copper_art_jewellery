"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import gsap from "gsap";

export const LOOKS = {
  silver: { metal: "#d9dde2", stone: "#eef6ff", size: 0.82, halo: 0 },
  gold: { metal: "#e2b45c", stone: "#12a37f", size: 1.05, halo: 12 },
  diamond: { metal: "#eee3d0", stone: "#ffffff", size: 1.35, halo: 18 },
};

// A procedurally built ring: band, faceted stone, halo and drifting sparkles.
export default function Ring({ look = "gold", className = "" }) {
  const host = useRef(null);
  const api = useRef(null);

  useEffect(() => {
    const el = host.current;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      el.classList.add("noGl");
      return;
    }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    el.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const pm = new THREE.PMREMGenerator(renderer);
    scene.environment = pm.fromScene(new RoomEnvironment(), 0.02).texture;
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
    camera.position.set(0, 0.5, 7);
    camera.lookAt(0, 0.25, 0);

    const metal = new THREE.MeshStandardMaterial({ metalness: 1, roughness: 0.16 });
    const stone = new THREE.MeshPhysicalMaterial({ metalness: 0.75, roughness: 0.02, flatShading: true, iridescence: 0.6, clearcoat: 1, envMapIntensity: 2.2, side: THREE.DoubleSide });
    const white = new THREE.MeshPhysicalMaterial({ color: "#ffffff", metalness: 0.9, roughness: 0.03, flatShading: true, envMapIntensity: 2.4, side: THREE.DoubleSide });

    const ring = new THREE.Group();
    ring.add(new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.11, 32, 140), metal));
    const inner = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.035, 16, 140), metal);
    inner.position.z = 0.13;
    ring.add(inner);

    const cut = [[0.001, -0.42], [0.46, 0], [0.47, 0.05], [0.3, 0.22], [0.001, 0.23]].map(([x, y]) => new THREE.Vector2(x, y));
    const gemGeo = new THREE.LatheGeometry(cut, 10);
    const head = new THREE.Group();
    head.position.y = 1.52;
    const gem = new THREE.Mesh(gemGeo, stone);
    gem.scale.setScalar(1.08);
    head.add(gem);
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.12, 0.28, 20, 1, true), metal);
    cup.position.y = -0.32;
    head.add(cup);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const prong = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 12), metal);
      prong.position.set(Math.cos(a) * 0.46, 0.08, Math.sin(a) * 0.46);
      head.add(prong);
    }
    const halo = new THREE.Group();
    const small = [];
    for (let i = 0; i < 18; i++) {
      const s = new THREE.Mesh(gemGeo, white);
      s.scale.setScalar(0.17);
      small.push(s);
      halo.add(s);
    }
    head.add(halo);
    ring.add(head);
    ring.position.y = -0.3;
    scene.add(ring);

    const n = 140;
    const pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) pos.set([(Math.random() - 0.5) * 9, (Math.random() - 0.5) * 6, (Math.random() - 0.5) * 4], i * 3);
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({ color: "#ffdf9e", size: 0.03, transparent: true, opacity: 0.8 }));
    scene.add(dust);

    let spin = 0, velocity = 0, down = null, tiltX = 0;
    const onDown = (e) => (down = e.clientX);
    const onUp = () => (down = null);
    const onMove = (e) => {
      tiltX = (e.clientY / innerHeight - 0.5) * 0.45;
      if (down !== null) {
        velocity = (e.clientX - down) * 0.006;
        down = e.clientX;
      }
    };
    el.addEventListener("pointerdown", onDown);
    addEventListener("pointerup", onUp);
    addEventListener("pointercancel", onUp);
    addEventListener("pointermove", onMove);

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = el;
      if (!w || !h) return;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.position.z = camera.aspect < 0.9 ? 8.8 : 7;
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    resize();

    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let t = 0;
    const loop = () => {
      t += 0.016;
      spin += (still ? 0 : 0.006) + velocity;
      velocity *= 0.92;
      ring.rotation.y = spin;
      ring.rotation.x += (tiltX - ring.rotation.x) * 0.05;
      ring.position.y = -0.3 + Math.sin(t) * 0.06;
      head.rotation.x = 0.62;
      gem.rotation.y = t * 0.5;
      halo.rotation.y = t * 0.25;
      dust.rotation.y = t * 0.03;
      dust.material.opacity = 0.55 + Math.sin(t * 3) * 0.3;
      renderer.render(scene, camera);
    };
    const io = new IntersectionObserver(([e]) => renderer.setAnimationLoop(e.isIntersecting ? loop : null));
    io.observe(el);

    api.current = (name, instant) => {
      const L = LOOKS[name];
      const d = instant ? 0 : 0.9;
      const m = new THREE.Color(L.metal), s = new THREE.Color(L.stone);
      gsap.to(metal.color, { r: m.r, g: m.g, b: m.b, duration: d });
      gsap.to(stone.color, { r: s.r, g: s.g, b: s.b, duration: d });
      gsap.to(stone.emissive, { r: s.r * 0.16, g: s.g * 0.16, b: s.b * 0.16, duration: d });
      gsap.to(head.scale, { x: L.size, y: L.size, z: L.size, duration: d, ease: "back.out(2)" });
      small.forEach((bead, i) => {
        const on = i < L.halo;
        const a = (i / (L.halo || 1)) * Math.PI * 2;
        if (on) bead.position.set(Math.cos(a) * 0.57, -0.02, Math.sin(a) * 0.57);
        gsap.to(bead.scale, { x: on ? 0.17 : 0, y: on ? 0.17 : 0, z: on ? 0.17 : 0, duration: d });
      });
      if (!instant) velocity = 0.22;
    };
    api.current(look, true);

    return () => {
      renderer.setAnimationLoop(null);
      io.disconnect();
      ro.disconnect();
      el.removeEventListener("pointerdown", onDown);
      removeEventListener("pointerup", onUp);
      removeEventListener("pointercancel", onUp);
      removeEventListener("pointermove", onMove);
      pm.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  useEffect(() => api.current?.(look), [look]);

  return <div ref={host} className={`ring ${className}`} />;
}
