"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "./useReducedMotion";

const VERT = `
attribute vec2 aPos;      // 0..1 field coordinates
attribute float aSize;
attribute float aDepth;   // 0 far .. 1 near
attribute float aPhase;
uniform float uScroll;    // page scroll in px
uniform float uTime;
uniform vec2 uView;       // css px
uniform float uDpr;
varying float vAlpha;
varying float vWarm;
void main() {
  // Parallax: near stars travel further per scrolled pixel; wrap vertically.
  float travel = uScroll * mix(0.02, 0.16, aDepth) / uView.y;
  float y = fract(aPos.y - travel + uTime * 0.0012 * aDepth);
  float x = fract(aPos.x + uTime * 0.0006 * (0.4 + aDepth));
  gl_Position = vec4(x * 2.0 - 1.0, 1.0 - y * 2.0, 0.0, 1.0);
  float twinkle = 0.65 + 0.35 * sin(uTime * (0.6 + aPhase) + aPhase * 40.0);
  vAlpha = mix(0.35, 1.0, aDepth) * twinkle;
  vWarm = step(0.985, fract(aPhase * 13.7)); // ~1.5% of stars burn faintly gold
  gl_PointSize = aSize * uDpr * mix(0.7, 1.6, aDepth);
}`;

const FRAG = `
precision mediump float;
varying float vAlpha;
varying float vWarm;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c);
  float core = smoothstep(0.5, 0.0, d);
  float glow = exp(-d * d * 18.0);
  vec3 cool = vec3(0.93, 0.90, 1.0);
  vec3 warm = vec3(0.96, 0.78, 0.45);
  vec3 col = mix(cool, warm, vWarm);
  float a = (core * 0.6 + glow * 0.8) * vAlpha;
  if (a < 0.01) discard;
  gl_FragColor = vec4(col * a, a);
}`;

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const s = gl.createShader(type)!;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  return s;
}

/** Deterministic PRNG so the sky is identical on every visit. */
function rng(seed: number) {
  return () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
}

function buildStars(count: number) {
  const rand = rng(20260606);
  const data = new Float32Array(count * 5);
  for (let i = 0; i < count; i++) {
    const depth = Math.pow(rand(), 2.2); // most stars far away
    data.set([rand(), rand(), 1.5 + rand() * 3.2, depth, rand()], i * 5);
  }
  return data;
}

/** Compiles the sky program and runs it. Returns a cleanup function. */
function initSky(canvas: HTMLCanvasElement, reduced: boolean): () => void {
  const gl = canvas.getContext("webgl", { premultipliedAlpha: true, antialias: false, alpha: true });
  if (!gl) return () => {}; // CSS sky remains

  const prog = gl.createProgram()!;
  gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return () => {};
  gl.useProgram(prog);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const count = window.innerWidth < 768 ? 420 : 1100;
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, buildStars(count), gl.STATIC_DRAW);
  const stride = 5 * 4;
  const attr = (name: string, size: number, offset: number) => {
    const loc = gl.getAttribLocation(prog, name);
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, size, gl.FLOAT, false, stride, offset * 4);
  };
  attr("aPos", 2, 0);
  attr("aSize", 1, 2);
  attr("aDepth", 1, 3);
  attr("aPhase", 1, 4);

  const u = (n: string) => gl.getUniformLocation(prog, n);
  const uScroll = u("uScroll"), uTime = u("uTime"), uView = u("uView"), uDpr = u("uDpr");
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

  const resize = () => {
    const w = window.innerWidth, h = window.innerHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(uView, w, h);
    gl.uniform1f(uDpr, dpr);
  };

  const draw = (t: number) => {
    gl.uniform1f(uScroll, window.scrollY);
    gl.uniform1f(uTime, reduced ? 0 : t / 1000);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.POINTS, 0, count);
  };

  let raf = 0;
  const loop = (t: number) => {
    draw(t);
    raf = requestAnimationFrame(loop);
  };
  const start = () => {
    if (!reduced && !raf) raf = requestAnimationFrame(loop);
  };
  const stop = () => {
    cancelAnimationFrame(raf);
    raf = 0;
  };
  const onVisibility = () => (document.hidden ? stop() : start());
  const onResize = () => {
    resize();
    if (reduced) draw(0);
  };

  resize();
  draw(0);
  canvas.style.opacity = "1";
  start();
  window.addEventListener("resize", onResize);
  document.addEventListener("visibilitychange", onVisibility);
  if (reduced) window.addEventListener("scroll", onResize, { passive: true });

  return () => {
    stop();
    window.removeEventListener("resize", onResize);
    window.removeEventListener("scroll", onResize);
    document.removeEventListener("visibilitychange", onVisibility);
    gl.getExtension("WEBGL_lose_context")?.loseContext();
  };
}

/** Fixed full-viewport night sky. Decorative: hidden from assistive tech and never intercepts input. */
export function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let cleanup = () => {};
    // Shader compile + first draw wait for an idle moment so they never block first interaction.
    const hasIdle = typeof window.requestIdleCallback === "function";
    const handle = hasIdle
      ? window.requestIdleCallback(() => { cleanup = initSky(canvas, reduced); }, { timeout: 2500 })
      : window.setTimeout(() => { cleanup = initSky(canvas, reduced); }, 300);
    return () => {
      if (hasIdle) window.cancelIdleCallback(handle);
      else window.clearTimeout(handle);
      cleanup();
    };
  }, [reduced]);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 h-full w-full opacity-0 transition-opacity duration-[1600ms]"
      />
      {!reduced && <span aria-hidden="true" className="shooting-star pointer-events-none fixed -z-10" />}
    </>
  );
}
