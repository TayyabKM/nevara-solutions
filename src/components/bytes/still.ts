import { COUNT, PITCH, YAW, shapeData, shapeSeed, unitSize, type BytesOptions } from "./engine";

// Each side of a block: the way it faces, and its four corners
const SIDES: { n: number[]; corners: number[][] }[] = [0, 1, 2].flatMap((axis) =>
  [1, -1].map((sign) => {
    const corner = (i: number, j: number) => {
      const point = [0, 0, 0];
      point[axis] = sign / 2;
      point[(axis + 1) % 3] = i / 2;
      point[(axis + 2) % 3] = j / 2;
      return point;
    };
    const n = [0, 0, 0];
    n[axis] = sign;
    return { n, corners: [corner(-1, -1), corner(1, -1), corner(1, 1), corner(-1, 1)] };
  })
);

const EYE = 150;

// The same turn that the moving version applies in its shader
function turn([x, y, z]: number[]) {
  const cy = Math.cos(YAW), sy = Math.sin(YAW), cp = Math.cos(PITCH), sp = Math.sin(PITCH);
  const depth = cy * z - sy * x;
  return [cy * x + sy * z, cp * y - sp * depth, sp * y + cp * depth];
}

const TURNED = SIDES.map(({ n, corners }) => {
  const facing = turn(n);
  const light =
    0.6 + 0.4 * Math.max(facing[2], 0) + 0.3 * Math.max(facing[1], 0) - 0.12 * Math.max(-facing[1], 0) - 0.06 * facing[0];
  return { facing, light, corners: corners.map(turn) };
});

/** Draws the block artwork as a still picture, for browsers without WebGL2. */
export function drawStill(canvas: HTMLCanvasElement, { shapes, layout, progress = () => 0 }: BytesOptions) {
  const context = canvas.getContext("2d");
  if (!context) return null;
  const ctx: CanvasRenderingContext2D = context;
  let shown = -1;

  const wanted = () => Math.max(0, Math.min(shapes.length - 1, Math.round(progress())));

  const paint = () => {
    shown = wanted();
    const width = canvas.clientWidth || 1;
    const height = canvas.clientHeight || 1;
    const ratio = Math.min(window.devicePixelRatio || 1, 1.75);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.scale(ratio, ratio);
    const place = layout(width, height);
    const unit = unitSize(width, height, place);
    const centreX = (width * (1 + place.x)) / 2;
    const centreY = (height * (1 - place.y)) / 2;

    const data = shapeData(shapes[shown], shapeSeed(shown));
    const blocks: { at: number[]; size: number; colour: Float32Array }[] = [];
    for (let i = 0; i < COUNT * 7; i += 7) {
      if (data[i + 3] > 0) {
        blocks.push({ at: turn([data[i], data[i + 1], data[i + 2]]), size: data[i + 3] * 0.97, colour: data.subarray(i + 4, i + 7) });
      }
    }
    // Far blocks first, so that near ones cover them
    blocks.sort((a, b) => a.at[2] - b.at[2]);

    ctx.lineWidth = 0.4;
    for (const { at: [x, y, z], size, colour } of blocks) {
      for (const { facing, light, corners } of TURNED) {
        const half = size / 2;
        const seen = -facing[0] * x - facing[1] * y + facing[2] * (EYE - z) - half;
        if (seen <= 0) continue;
        ctx.beginPath();
        for (const corner of corners) {
          const scale = (unit * EYE) / (EYE - z - corner[2] * size);
          ctx.lineTo(centreX + (x + corner[0] * size) * scale, centreY - (y + corner[1] * size) * scale);
        }
        ctx.closePath();
        const [r, g, b] = Array.from(colour, (part) => Math.round(Math.min(1, part * light) * 255));
        ctx.fillStyle = ctx.strokeStyle = `rgb(${r},${g},${b})`;
        ctx.fill();
        ctx.stroke();
      }
    }
  };

  // On the home page the picture changes with each chapter
  const onScroll = () => {
    if (wanted() !== shown) paint();
  };
  if (shapes.length > 1) window.addEventListener("scroll", onScroll, { passive: true });
  const resize = new ResizeObserver(paint);
  resize.observe(canvas);

  return () => {
    window.removeEventListener("scroll", onScroll);
    resize.disconnect();
  };
}
