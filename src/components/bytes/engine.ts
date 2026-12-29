import { SHAPES, type ShapeName } from "./shapes";

export const COUNT = 5600;
const DUST = 150;

const VERT = `#version 300 es
precision highp float;
layout(location=0) in vec3 v; layout(location=1) in vec3 n;
layout(location=2) in vec4 a; layout(location=3) in vec3 ca;
layout(location=4) in vec4 b; layout(location=5) in vec3 cb;
layout(location=6) in vec4 r;
uniform float t,time,burst,calm; uniform vec2 rot,off,scale; uniform vec3 mouse;
out vec3 col;
mat3 ry(float x){float c=cos(x),s=sin(x);return mat3(c,0.,-s,0.,1.,0.,s,0.,c);}
mat3 rx(float x){float c=cos(x),s=sin(x);return mat3(1.,0.,0.,0.,c,s,0.,-s,c);}
void main(){
  float e=smoothstep(0.,1.,clamp((t-r.w*.45)/.55,0.,1.));
  float arc=sin(e*3.14159);
  vec3 p=mix(a.xyz,b.xyz,e)+r.xyz*arc*24.;
  float s=mix(a.w,b.w,e)*(1.-arc*.3);
  float dust=step(s,.8);
  p+=dust*calm*vec3(sin(time*.4+r.x*9.),cos(time*.5+r.y*9.),0.)*2.5;
  mat3 m=rx(rot.x)*ry(rot.y);
  vec3 q=m*p;
  vec2 d=q.xy-mouse.xy; float l=length(d)+.001;
  float push=exp(-l*l/70.)*mouse.z;
  q.xy+=d/l*push*6.; q.z+=push*13.;
  q+=r.xyz*burst*62.;
  float spin=arc*6.28+push*2.2+burst*7.+dust*time*.5*calm;
  mat3 k=m*ry(spin*r.x)*rx(spin*r.y);
  q+=k*v*s*.97;
  vec3 N=k*n;
  float w=(150.-q.z)/150.;
  gl_Position=vec4(q.x*scale.x+off.x*w,q.y*scale.y+off.y*w,-q.z/320.*w,w);
  float light=.60+.40*max(N.z,0.)+.30*max(N.y,0.)-.12*max(-N.y,0.)+.06*N.x*-1.;
  col=mix(ca,cb,e)*light+push*.1;
}`;

const FRAG = `#version 300 es
precision mediump float; in vec3 col; out vec4 o; void main(){o=vec4(col,1.);}`;

// Small repeatable random numbers, so the blocks look the same on every visit
function random(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

function cube() {
  const out: number[] = [];
  const faces: [number[], number[], number[]][] = [
    [[0, 0, 1], [1, 0, 0], [0, 1, 0]],
    [[0, 0, -1], [-1, 0, 0], [0, 1, 0]],
    [[1, 0, 0], [0, 0, -1], [0, 1, 0]],
    [[-1, 0, 0], [0, 0, 1], [0, 1, 0]],
    [[0, 1, 0], [1, 0, 0], [0, 0, -1]],
    [[0, -1, 0], [1, 0, 0], [0, 0, 1]],
  ];
  for (const [n, u, w] of faces)
    for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]])
      out.push(...n.map((c, k) => (c + u[k] * i + w[k] * j) / 2), ...n);
  return new Float32Array(out);
}

export function shapeData(name: ShapeName, seed: number) {
  const voxels = SHAPES[name]();
  const rnd = random(seed);
  for (let i = voxels.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [voxels[i], voxels[j]] = [voxels[j], voxels[i]];
  }
  const data = new Float32Array(COUNT * 7);
  for (let i = 0; i < COUNT; i++) {
    const v = voxels[i % voxels.length];
    let { x, y, z } = v;
    let s = i < voxels.length ? v.s ?? 1 : 0;
    if (i >= COUNT - DUST) {
      const angle = rnd() * 6.283;
      const reach = 36 + rnd() * 34;
      x = Math.cos(angle) * reach;
      y = Math.sin(angle) * reach * 0.72;
      z = rnd() * 40 - 24;
      s = 0.3 + rnd() * 0.45;
    }
    data.set([x, y, z, s, ...v.c], i * 7);
  }
  return data;
}

export interface Layout {
  /** Centre of the shape, from -1 (left, bottom) to 1 (right, top) */
  x: number;
  y: number;
  /** Share of the canvas width and height the shape may fill */
  w: number;
  h: number;
}

export interface BytesOptions {
  shapes: ShapeName[];
  layout: (width: number, height: number) => Layout;
  /** Which shape to show: 0 is the first, 1.5 is halfway between the second and third */
  progress?: () => number;
}

/** The resting angle of the artwork */
export const YAW = -0.42;
export const PITCH = 0.2;

export const shapeSeed = (index: number) => 11 + index * 97;

/** Size of one block in pixels, so that the shape fits its place */
export const unitSize = (width: number, height: number, place: Layout) =>
  Math.min((width * place.w) / 68, (height * place.h) / 58);

/** Returns null when this browser cannot run WebGL2. */
export function startBytes(canvas: HTMLCanvasElement, { shapes, layout, progress = () => 0 }: BytesOptions) {
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!context) return null;
  const gl: WebGL2RenderingContext = context;
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const program = gl.createProgram()!;
  for (const [type, source] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.error("Block animation could not start:", gl.getProgramInfoLog(program));
    return null;
  }
  gl.useProgram(program);
  const u = (name: string) => gl.getUniformLocation(program, name);
  const at = { t: u("t"), time: u("time"), burst: u("burst"), calm: u("calm"), rot: u("rot"), off: u("off"), scale: u("scale"), mouse: u("mouse") };

  const upload = (data: Float32Array) => {
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    return buffer;
  };
  const attribute = (location: number, size: number, stride: number, start: number, perBlock: boolean) => {
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location, size, gl.FLOAT, false, stride * 4, start * 4);
    gl.vertexAttribDivisor(location, perBlock ? 1 : 0);
  };

  upload(cube());
  attribute(0, 3, 6, 0, false);
  attribute(1, 3, 6, 3, false);
  const rnd = random(77);
  const dirs = new Float32Array(COUNT * 4);
  for (let i = 0; i < COUNT; i++) dirs.set([rnd() * 2 - 1, rnd() * 2 - 1, rnd() * 2 - 1, rnd()], i * 4);
  upload(dirs);
  attribute(6, 4, 4, 0, true);

  const buffers = shapes.map((name, i) => upload(shapeData(name, shapeSeed(i))));
  const bindPair = (from: number, to: number) => {
    gl.bindBuffer(gl.ARRAY_BUFFER, buffers[from]);
    attribute(2, 4, 7, 0, true);
    attribute(3, 3, 7, 4, true);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffers[to]);
    attribute(4, 4, 7, 0, true);
    attribute(5, 3, 7, 4, true);
  };

  gl.enable(gl.DEPTH_TEST);
  gl.enable(gl.CULL_FACE);

  let width = 1, height = 1, place: Layout = { x: 0, y: 0, w: 1, h: 1 }, sx = 1, sy = 1;
  let current = progress();
  let pair = -1;
  let burst = still ? 0 : 1;
  let yaw = 0, pitch = 0, dragYaw = 0, dragPitch = 0;
  const pointer = { x: 0, y: 0, on: 0, strength: 0, tiltX: 0, tiltY: 0 };
  let dragging: { x: number; y: number; moved: number } | null = null;
  let frame = 0, visible = true, last = performance.now();

  const measure = () => {
    const box = canvas.getBoundingClientRect();
    width = box.width || 1;
    height = box.height || 1;
    const ratio = Math.min(window.devicePixelRatio || 1, 1.75);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    gl.viewport(0, 0, canvas.width, canvas.height);
    place = layout(width, height);
    const unit = unitSize(width, height, place);
    sx = (unit * 2) / width;
    sy = (unit * 2) / height;
  };

  const draw = (now: number) => {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    const target = Math.max(0, Math.min(shapes.length - 1, progress()));
    const ease = (speed: number) => (still ? 1 : 1 - Math.exp(-dt * speed));
    current += (target - current) * ease(7);
    if (Math.abs(target - current) < 0.0005) current = target;
    burst += (0 - burst) * ease(3.2);
    pointer.strength += (pointer.on - pointer.strength) * ease(8);
    if (!dragging) {
      dragYaw += (0 - dragYaw) * ease(1.6);
      dragPitch += (0 - dragPitch) * ease(1.6);
    }
    yaw += (YAW + pointer.tiltX * 0.28 + dragYaw - yaw) * ease(9);
    pitch += (PITCH + pointer.tiltY * 0.16 + dragPitch - pitch) * ease(9);

    const from = Math.min(Math.floor(current), Math.max(0, shapes.length - 2));
    if (from !== pair) {
      pair = from;
      bindPair(from, Math.min(from + 1, shapes.length - 1));
    }
    const part = current - from;
    const seconds = now / 1000;
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniform1f(at.t, Math.max(0, Math.min(1, (part - 0.22) / 0.56)));
    gl.uniform1f(at.time, seconds % 1000);
    gl.uniform1f(at.calm, still ? 0 : 1);
    gl.uniform1f(at.burst, burst < 0.001 ? 0 : burst);
    gl.uniform2f(at.rot, pitch + (still ? 0 : Math.sin(seconds * 0.7) * 0.03), yaw + (still ? 0 : Math.sin(seconds * 0.5) * 0.07));
    gl.uniform2f(at.off, place.x, place.y);
    gl.uniform2f(at.scale, sx, sy);
    gl.uniform3f(at.mouse, pointer.x, pointer.y, pointer.strength);
    gl.drawArraysInstanced(gl.TRIANGLES, 0, 36, COUNT);
    frame = visible ? requestAnimationFrame(draw) : 0;
  };

  const host = canvas.parentElement ?? canvas;
  const move = (event: PointerEvent) => {
    const box = canvas.getBoundingClientRect();
    const nx = ((event.clientX - box.left) / width) * 2 - 1;
    const ny = 1 - ((event.clientY - box.top) / height) * 2;
    pointer.x = (nx - place.x) / sx;
    pointer.y = (ny - place.y) / sy;
    pointer.on = still ? 0 : 1;
    pointer.tiltX = nx - place.x;
    pointer.tiltY = -(ny - place.y);
    if (dragging) {
      const dx = event.clientX - dragging.x;
      const dy = event.clientY - dragging.y;
      dragging = { x: event.clientX, y: event.clientY, moved: dragging.moved + Math.abs(dx) + Math.abs(dy) };
      dragYaw += dx * 0.009;
      dragPitch = Math.max(-0.9, Math.min(0.9, dragPitch + dy * 0.006));
    }
  };
  const leave = () => (pointer.on = 0);
  const down = (event: PointerEvent) => {
    if ((event.target as HTMLElement).closest("a,button,input,label")) return;
    dragging = { x: event.clientX, y: event.clientY, moved: 0 };
  };
  const up = (event: PointerEvent) => {
    const tapped = dragging && dragging.moved < 6;
    dragging = null;
    if (event.pointerType !== "mouse") pointer.on = 0;
    if (tapped && !still) burst = 0.6;
  };
  const cancel = () => {
    dragging = null;
    pointer.on = 0;
  };
  host.addEventListener("pointermove", move);
  host.addEventListener("pointerleave", leave);
  host.addEventListener("pointerdown", down);
  window.addEventListener("pointerup", up);
  window.addEventListener("pointercancel", cancel);

  const resize = new ResizeObserver(measure);
  resize.observe(canvas);
  const watch = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible && !frame) {
      last = performance.now();
      frame = requestAnimationFrame(draw);
    }
  });
  watch.observe(canvas);
  measure();
  frame = requestAnimationFrame(draw);

  return () => {
    visible = false;
    cancelAnimationFrame(frame);
    resize.disconnect();
    watch.disconnect();
    host.removeEventListener("pointermove", move);
    host.removeEventListener("pointerleave", leave);
    host.removeEventListener("pointerdown", down);
    window.removeEventListener("pointerup", up);
    window.removeEventListener("pointercancel", cancel);
    buffers.forEach((buffer) => gl.deleteBuffer(buffer));
    gl.deleteProgram(program);
  };
}
