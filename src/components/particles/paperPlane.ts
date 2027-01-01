import type { MorphTarget } from "./ParticleField";

type Point = [number, number, number];
export function planeCenter(width: number, height: number): [number, number] {
  return [width / 2 + (width >= 860 ? Math.min(1160, width * .91) * .245 : 0), height / 2];
}

// Folded wings share the nose. Sample the creases more densely than the faces.
export function paperPlane(count: number, width: number, height: number): MorphTarget {
  const center = planeCenter(width, height);
  const scale = Math.min(width < 860 ? Math.min(.88, width / 580) : Math.min(1.18, width / 1170), height / 370);
  const xyz = new Float32Array(count * 3);
  const rgb = new Float32Array(count * 3);
  const nose: Point = [220, -138, 0];
  const fold: Point = [-90, 27, 28];
  const keel: Point = [-67, 137, -12];
  const ridge: Point = [-48, 53, 38];
  let index = 0;
  function face(a: Point, b: Point, c: Point, end: number, color: Point) {
    while (index < count * end) {
      let u = Math.random(), v = Math.random();
      if (u + v > 1) { u = 1 - u; v = 1 - v; }
      const edge = Math.random() < .12;
      if (edge) {
        if (index % 3 === 0) u = 0;
        else if (index % 3 === 1) v = 0;
        else v = 1 - u;
      }
      const light = edge ? 1.25 : .58 + Math.random() * .5;
      for (let j = 0; j < 3; j++) {
        xyz[index * 3 + j] = (center[j] ?? 0) + scale * (a[j] * (1-u-v) + b[j] * u + c[j] * v);
        rgb[index * 3 + j] = Math.min(1, color[j] * light);
      }
      index++;
    }
  }
  face(nose, [-210,-13,0], fold, .35, [.17,.9,1]);
  face(nose, fold, keel, .49, [.02,.35,.5]);
  face(keel, ridge, [-3,73,0], .56, [0,.9,1]);
  face(nose, ridge, [105,127,8], .96, [.6,.96,1]);
  for (; index < count; index++) {
    const t = (index / count - .96) * 25;
    const wave = Math.sin(t * Math.PI * 2);
    xyz.set([center[0] + scale * (-312 + 222*t + 32*wave),
      center[1] + scale * (128 - 90*t + 32*wave + Math.random()*9), 0], index*3);
    rgb.set([.01,.53*t,.8*t], index*3);
  }
  return { xyz, rgb, count, center, spin: false, additive: true, alpha: .78, size: count < 7000 && width >= 860 ? [2.2, 3.6] : [1.7, 2.95] };
}
