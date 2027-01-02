// One unit between exhibits, with half a unit on each side of a stop.
export const first = 4;
export const last = 9;
export const end = 11;
export const clamp = (x: number) => Math.max(0, Math.min(1, x));
export function smooth(x: number) {
  const t = clamp(x);
  return t * t * (3 - 2 * t);
}

export function advance(position: number, velocity: number, target: number, seconds: number) {
  const dt = Math.min(0.05, Math.max(seconds, 0));
  const delta = position - target;
  if (Math.abs(delta) < 0.0005) return { position: target, velocity: 0 };
  const omega = 13;
  const b = (velocity * delta < 0 ? velocity : 0) + omega * delta;
  const decay = Math.exp(-omega * dt);
  const next = target + (delta + b * dt) * decay;
  const limit = dt * 4.8;
  if (Math.abs(next - position) > limit) {
    return { position: position - Math.sign(delta) * limit, velocity: 0 };
  }
  return { position: next, velocity: (b - omega * (delta + b * dt)) * decay };
}

export function pose(p: number, aspect: number) {
  const portrait = aspect < 1;
  const room = Math.max(0, Math.min(5, Math.round(p) - first));
  const local = p - first - room;
  const turn = smooth((0.48 - Math.abs(local)) / 0.34);
  const approach = smooth(p / 3.5);
  const departure = smooth((p - 9.5) / 1.5);
  const z =
    p < 3.5
      ? (portrait ? 33 : 24) * (1 - approach)
      : p > 9.5
        ? -72 - 30 * departure
        : -12 * (room + 0.5 + Math.sign(local) * 0.5 * smooth((Math.abs(local) - 0.12) / 0.38));
  // Side niches face the centre of the aisle at x=5. Fit the 3.6m frame
  // with room above for controls and below for portrait captions.
  const fov = portrait ? 73 : 55;
  const fit =
    3.6 /
    (2 *
      Math.tan((fov * Math.PI) / 360) *
      Math.min(portrait ? 0.37 : 0.67, aspect * (portrait ? 0.85 : 0.49)));
  const side = room % 2 === 0 ? 1 : -1;
  return {
    z,
    x: side * turn * (5 - Math.min(7.8, fit)),
    y: 0.85 + 1.65 * approach + departure * 1.6,
    yaw: ((-side * Math.PI) / 2) * turn,
    pitch: 0.19 * (1 - approach) + departure * 0.08,
    fov,
    offsetX: portrait ? 0 : -0.19 * Math.max(turn, 1 - smooth((p - 1.2) / 2)),
    offsetY: portrait ? 0.14 * turn : 0,
  };
}
