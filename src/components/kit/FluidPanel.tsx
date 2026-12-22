"use client";

import { useEffect, useRef, type ReactNode } from "react";
import * as THREE from "three";
import Media from "@/components/kit/Media";
import { softPointer } from "@/components/kit/softPointer";

type FluidPanelProps = { seed?: number; speed?: number; lift?: number; followPointer?: boolean; imageSrc?: string; imageAlt?: string; className?: string; children?: ReactNode };

type Entry = {
  el: HTMLDivElement;
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  seed: number;
  shown: number;
  from: number;
  at: number;
  speed: number;
  lift: number;
  visible: boolean;
  drawn: boolean;
  colorAt: number;
  pointer?: ReturnType<typeof softPointer>;
  colors: [THREE.Vector3, THREE.Vector3, THREE.Vector3];
};

const VERTEX = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`;

const FRAGMENT = `
precision highp float;
uniform vec2 uRes;
uniform float uTime, uSeed, uLift;
uniform vec2 uCss;
uniform vec3 uDeep, uMid, uHigh, uPointer;
varying vec2 vUv;
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f * f * f * (f * (f * 6. - 15.) + 10.); return mix(mix(hash(i), hash(i + vec2(1., 0.)), u.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), u.x), u.y); }
float fbm(vec2 p){ float v = 0., a = .62; mat2 m = mat2(1.6, 1.2, -1.2, 1.6); for (int i = 0; i < 3; i++) { v += a * noise(p); p = m * p; a *= .3; } return v / .8618; }
float field(vec2 p, vec2 r){ return fbm(p + 1.7 * r); }
void main(){
  float asp = uRes.x / uRes.y;
  vec2 uv = (vUv - .5) * vec2(asp, 1.) / max(1., asp * .55);
  vec2 m = (vUv - vec2(uPointer.x, 1. - uPointer.y)) * vec2(asp, 1.);
  float near = uPointer.z * exp(-dot(m, m) / .09);
  uv -= m * near * .75;
  float a = uSeed * 2.4;
  vec2 dir = vec2(cos(a), sin(a));
  mat2 rot = mat2(cos(a), sin(a), -sin(a), cos(a));
  float zoom = 2.1 * mix(1., .62, smoothstep(650., 1100., max(uCss.x, uCss.y)));
  vec2 p = rot * uv * .72 * zoom + vec2(3.1, 1.7);
  float t = uTime * .35 + uSeed * 2.7;
  vec2 q = vec2(fbm(p + vec2(0., t)), fbm(p + vec2(5.2, 1.3) - t * .8));
  vec2 r = vec2(fbm(p + 1.5 * q + vec2(1.7, 9.2) + t * .35), fbm(p + 1.5 * q + vec2(8.3, 2.8) - t * .3));
  float e = .015;
  float h = field(p, r);
  float hx = field(p + vec2(e, 0.), r);
  float hy = field(p + vec2(0., e), r);
  vec3 n = normalize(vec3((h - hx) / e * .7, (h - hy) / e * .7, 1.));
  float diff = clamp(dot(n, normalize(vec3(-.45, .55, .7))), 0., 1.);
  float hs = (h - .5) * 3.4 + .81 + dot(uv, dir) * .2 + uLift + near * .32;
  vec3 peri = mix(uMid, uHigh, .32);
  vec3 col = mix(uMid * .45, min(uMid * 1.2, vec3(1.)), smoothstep(.08, .5, hs));
  col = mix(col, peri, smoothstep(.6, 1., hs));
  col = mix(col, uHigh, smoothstep(.95, 1.35, hs) * .7);
  col *= .82 + .32 * diff;
  float g = r.x - r.y + (q.x - .5) * .5;
  float zone = smoothstep(.62, .32, hs);
  float w = .035 + .05 * zone;
  float crease = (1. - smoothstep(w * .55, w, abs(g))) * zone;
  float rim = exp(-pow((abs(g) - w * 1.15) / (w * .22), 2.)) * zone;
  col = mix(col, uDeep, crease);
  col = mix(col, uHigh, rim * .55);
  col = mix(uDeep, col, smoothstep(-.06, .18, hs));
  col = mix(vec3(dot(col, vec3(.2126, .7152, .0722))), col, 1.18);
  gl_FragColor = vec4(clamp(col, 0., 1.), 1.);
}`;

const entries = new Set<Entry>();
let renderer: THREE.WebGLRenderer | null = null;
let material: THREE.ShaderMaterial | null = null;
let scene: THREE.Scene | null = null;
let camera: THREE.Camera | null = null;
let failed = false;
let raf = 0;
let last = 0;
let clock = 0;
let observer: IntersectionObserver | null = null;
let probe: CanvasRenderingContext2D | null = null;

const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const small = () => matchMedia("(max-width: 879px)").matches;

const engine = () => {
  if (renderer || failed) return renderer;
  try {
    const canvas = document.createElement("canvas");
    renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, depth: false, stencil: false, powerPreference: "low-power" });
    renderer.setPixelRatio(1);
    renderer.autoClear = false;
    material = new THREE.ShaderMaterial({
      vertexShader: VERTEX,
      fragmentShader: FRAGMENT,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        uRes: { value: new THREE.Vector2(1, 1) },
        uTime: { value: 0 },
        uSeed: { value: 0 },
        uLift: { value: 0 },
        uCss: { value: new THREE.Vector2(400, 300) },
        uDeep: { value: new THREE.Vector3() },
        uMid: { value: new THREE.Vector3() },
        uHigh: { value: new THREE.Vector3() },
        uPointer: { value: new THREE.Vector3() },
      },
    });
    scene = new THREE.Scene();
    scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material));
    camera = new THREE.Camera();
    canvas.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
      failed = true;
      entries.forEach((it) => (it.canvas.style.opacity = "0"));
    });
  } catch {
    failed = true;
    renderer = null;
  }
  return renderer;
};

const rgb = (value: string, fallback: [number, number, number]): [number, number, number] => {
  if (!probe) probe = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  if (!probe || !value) return fallback;
  probe.clearRect(0, 0, 1, 1);
  probe.fillStyle = "black";
  probe.fillStyle = value;
  probe.fillRect(0, 0, 1, 1);
  const d = probe.getImageData(0, 0, 1, 1).data;
  return [d[0] / 255, d[1] / 255, d[2] / 255];
};

const readColors = (it: Entry) => {
  const css = getComputedStyle(it.el);
  const deep = rgb(css.getPropertyValue("--deep").trim(), [0.012, 0.016, 0.035]);
  const mid = rgb(css.getPropertyValue("--accent").trim(), [0.145, 0.388, 0.922]);
  const high = mid.map((c) => c + (1 - c) * 0.84) as [number, number, number];
  const dark = deep.map((c, i) => Math.min(c * 0.5 + mid[i] * 0.04, mid[i] * 0.12 + 0.01)) as [number, number, number];
  it.colors[0].set(...dark);
  it.colors[1].set(...mid);
  it.colors[2].set(...high);
};

const step = (now: number) => {
  const dt = Math.min(0.05, (now - last) / 1000 || 0);
  last = now;
  clock += dt;
  const mat = material;
  const ren = renderer;
  const scn = scene;
  const cam = camera;
  if (!mat || !ren || !scn || !cam) return;

  entries.forEach((it) => {
    if (!it.visible) return;
    if (now - it.colorAt > 1200) {
      it.colorAt = now;
      readColors(it);
    }
    const rect = it.el.getBoundingClientRect();
    const w = Math.max(1, Math.round(rect.width));
    const h = Math.max(1, Math.round(rect.height));
    const scale = small() ? 0.36 : 0.48;
    const cw = Math.max(128, Math.round(w * scale));
    const ch = Math.max(96, Math.round(h * scale));
    if (it.canvas.width !== cw || it.canvas.height !== ch) {
      it.canvas.width = cw;
      it.canvas.height = ch;
    }
    it.pointer?.step(dt);

    if (reduced()) {
      if (it.drawn) return;
      it.drawn = true;
    }

    mat.uniforms.uRes.value.set(cw, ch);
    mat.uniforms.uCss.value.set(w, h);
    mat.uniforms.uTime.value = clock * it.speed;
    mat.uniforms.uSeed.value = it.seed;
    mat.uniforms.uLift.value = it.lift;
    mat.uniforms.uDeep.value.copy(it.colors[0]);
    mat.uniforms.uMid.value.copy(it.colors[1]);
    mat.uniforms.uHigh.value.copy(it.colors[2]);
    mat.uniforms.uPointer.value.copy(it.pointer?.value ?? new THREE.Vector3(0.5, 0.5, 0));

    ren.setSize(cw, ch, false);
    ren.render(scn, cam);
    it.ctx.drawImage(ren.domElement, 0, 0, cw, ch);
    if (it.shown < 1) {
      it.shown = Math.min(1, it.shown + dt * 4);
      it.canvas.style.opacity = `${it.shown}`;
    }
  });

  if (entries.size) raf = requestAnimationFrame(step);
};

const mount = (it: Entry) => {
  entries.add(it);
  if (!engine()) return;
  readColors(it);
  observer ??= new IntersectionObserver((list) => {
    list.forEach((e) => {
      const found = Array.from(entries).find((k) => k.el === e.target);
      if (found) found.visible = e.isIntersecting;
    });
  });
  observer.observe(it.el);
  if (!raf) {
    last = performance.now();
    raf = requestAnimationFrame(step);
  }
};

const unmount = (it: Entry) => {
  entries.delete(it);
  observer?.unobserve(it.el);
  if (!entries.size && raf) {
    cancelAnimationFrame(raf);
    raf = 0;
  }
};

export default function FluidPanel({ seed = 1, speed = 1, lift = 0, followPointer = true, imageSrc, imageAlt, className = "", children }: FluidPanelProps) {
  const elRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = elRef.current;
    const canvas = canvasRef.current;
    if (!el || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const pointer = followPointer ? softPointer(el) : undefined;
    const entry: Entry = {
      el,
      canvas,
      ctx,
      seed,
      shown: 0,
      from: 0,
      at: 0,
      speed,
      lift,
      visible: true,
      drawn: false,
      colorAt: 0,
      pointer,
      colors: [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()],
    };
    mount(entry);
    return () => {
      pointer?.stop();
      unmount(entry);
    };
  }, [seed, speed, lift, followPointer]);

  return (
    <div ref={elRef} className={`relative overflow-hidden ${className}`}>
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full opacity-0 transition-opacity duration-300" />
      {imageSrc && (
        <div className="absolute inset-0 z-10 flex items-center justify-center p-6">
          <Media src={imageSrc} alt={imageAlt || ""} className="max-h-full max-w-full rounded-2xl object-cover shadow-2xl" />
        </div>
      )}
      {children && <div className="relative z-20 h-full w-full">{children}</div>}
    </div>
  );
}
