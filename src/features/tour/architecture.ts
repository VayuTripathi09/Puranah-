import * as T from 'three';
import { temples } from './temples';

// Batch static masonry by shape and finish. Carved details share a draw call.
export function architecture(world: T.Scene, day: number, silk: T.Texture, wheelArt: T.Texture) {
  const block = new T.BoxGeometry();
  const drum = new T.CylinderGeometry(0.5, 0.5, 1, 16);
  const ball = new T.SphereGeometry(0.5, 16, 12);
  const cone = new T.ConeGeometry(0.5, 1, 12);
  const grain = new Uint8Array(128 * 128 * 4);
  for (let i = 0; i < 128 * 128; i++) {
    const x = i % 128,
      y = i >> 7;
    const c = 181 + 32 * Math.sin(0.6 * x + 3 * Math.sin(0.05 * y + x * 0.11)) + Math.random() * 40;
    grain.set([c, c, c, 255], i * 4);
  }
  const wood = new T.DataTexture(grain, 128, 128);
  wood.wrapS = wood.wrapT = T.RepeatWrapping;
  wood.magFilter = T.LinearFilter;
  wood.needsUpdate = true;
  const finish = (color: string, roughness = 0.8, metalness = 0, map: T.Texture | null = null) =>
    new T.MeshStandardMaterial({ color, metalness, roughness, map });
  const stone = finish(
    ['#be7548', '#979397', '#db6632', '#ffecce', '#b12e19', '#c9ae9c', '#ce9b6b'][day],
    0.81,
    0,
    wood,
  );
  const teak = finish('#8e432b', 0.54, 0, wood);
  const lacquer = finish('#ac2216', 0.23, 0.1, wood);
  const gold = finish('#ffc361', 0.31, 0.62);
  const cloth = finish('#ffa178', 0.9, 0, silk);
  const night = finish('#321824', 0.87, 0, wood);
  const leaves = finish('#152e33');
  const bank = finish('#25252d');
  const orange = finish('#ff7113');
  const fire = new T.MeshStandardMaterial({
    color: '#fff6b5',
    emissive: '#ff9c21',
    emissiveIntensity: 4,
  });
  const parts = new Map<T.BufferGeometry, Map<T.Material, T.Matrix4[]>>();
  const temp = new T.Object3D();
  function add(
    geo: T.BufferGeometry,
    m: T.Material,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    angle = 0,
  ) {
    if (!parts.has(geo)) parts.set(geo, new Map());
    const batch = parts.get(geo)!;
    if (!batch.has(m)) batch.set(m, []);
    temp.position.set(x, y, z);
    temp.scale.set(w, h, d);
    temp.rotation.z = angle;
    temp.updateMatrix();
    batch.get(m)!.push(temp.matrix.clone());
  }
  const halos: number[] = [];
  function lamp(x: number, y: number, z: number) {
    add(drum, gold, x, y + 0.09, z, 0.38, 0.14, 0.38);
    add(ball, fire, x, y + 0.26, z, 0.12, 0.27, 0.12);
    halos.push(x, y + 0.26, z);
  }
  function pillar(x: number, z: number, h: number, m: T.Material) {
    add(drum, m, x, h / 2, z, 0.52, h, 0.52);
    for (const y of [0.18, 0.5, h - 0.5, h - 0.18]) {
      add(block, m, x, y, z, 0.82, 0.25, 0.82);
      add(drum, gold, x, y + 0.14, z, 0.85, 0.07, 0.85);
    }
    for (let k = 0; k < 8; k++) {
      const a = (k * Math.PI) / 4;
      add(drum, gold, x + 0.26 * Math.cos(a), h / 2, z + 0.26 * Math.sin(a), 0.035, h - 1.2, 0.035);
    }
  }
  function crown(x: number, y: number, z: number, w: number, h: number, material: T.Material) {
    const tiers = day === 0 ? 15 : 9;
    for (let i = 0; i < tiers; i++) {
      const width = w * (1 - 0.78 * (i / tiers) ** 1.45);
      const base = y + (h * i) / tiers;
      const shape = day === 3 ? drum : block;
      add(shape, material, x, base, z, width, h / tiers + 0.02, width);
      add(
        shape,
        i % 3 === 0 ? gold : material,
        x,
        base + (h / tiers) * 0.39,
        z,
        width + 0.23,
        0.1,
        width + 0.23,
      );
      for (const side of [-1, 1]) {
        add(ball, gold, x + side * width * 0.37, base, z + width * 0.51, 0.13, 0.2, 0.13);
      }
    }
    add(drum, gold, x, y + h, z, w * 0.4, 0.22, w * 0.4);
    add(ball, gold, x, y + h + 0.36, z, 0.6, 0.7, 0.6);
    add(cone, gold, x, y + h + 0.97, z, 0.42, 1, 0.42);
  }

  // A freestanding torana across the water. The gallery starts at z=0.
  for (const side of [-1, 1]) {
    pillar(side * 3.1, 10, 7, lacquer);
    for (let i = 0; i < 4; i++) lamp(side * 3.1, 0.12, 9 + i * 0.63);
    add(block, stone, side * 5, 2.75, -0.45, 5.6, 5.5, 1);
    pillar(side * 2.6, 0.5, 5.4, stone);
    pillar(side * 6.5, 0.4, 5.4, stone);
    for (let j = 0; j < 10; j++) {
      add(block, stone, side * 5, j * 0.55, 0.06, 5.45, 0.51, 0.19);
      lamp(side * (2 + j * 0.6), 0.1, 1.45);
    }
    if (day === 0) {
      const wheel = new T.Mesh(new T.TorusGeometry(1.5, 0.16, 8, 40), gold);
      wheel.position.set(side * 4.6, 2.2, 0.6);
      world.add(wheel);
      for (let i = 0; i < 8; i++)
        add(block, gold, side * 4.6, 2.2, 0.6, 3, 0.08, 0.08, (i * Math.PI) / 8);
    }
    if (day === 1 || day === 4) {
      add(block, day === 1 ? stone : lacquer, side * 3.65, 6.7, -0.5, 8, 1, 3, -side * 0.36);
      add(block, gold, side * 3.65, 7.14, 1, 8, 0.13, 0.18, -side * 0.36);
    }
    if ([2, 3, 4, 5].includes(day))
      crown(5 * side, 5.7, -2, 3.9, day === 2 ? 1.2 : 3, day === 4 ? gold : stone);
    if (day === 2) add(ball, lacquer, side * 5, 6.4, -2, 4.3, 3, 4.3);
    for (let i = 0; i < 28; i++) {
      const z = 17 - i * 5,
        x = side * (15 + Math.sin(i * 13) * 2 + Math.max(0, -z - 77) * 0.58);
      const h = 2.6 + Math.sin(i * 7) * 1.1;
      add(ball, bank, x, -0.08, z, 9, 1.5, 11);
      add(drum, teak, x, h / 2, z, 0.34, h, 0.34);
      for (let j = 0; j < 8; j++) {
        const width = h * (1 - j / 10);
        if (temples[day].alpine) {
          add(cone, leaves, x, h * (0.74 + j * 0.19), z, width * 1.32, h * 0.9, width * 1.32);
        } else {
          add(
            ball,
            leaves,
            x + Math.cos(j * 5) * width * 0.55,
            h + j * 0.23,
            z + Math.sin(j * 5) * width * 0.55,
            width,
            2.5,
            width,
          );
        }
      }
    }
  }
  for (let i = 0; i < 3; i++)
    add(block, i === 1 ? gold : lacquer, 0, 6.4 + i * 0.29, 10, 8.2 + i * 0.45, 0.32, 0.9);
  for (let i = 0; i <= 64; i++)
    add(
      ball,
      orange,
      -3.1 + i * 0.097,
      6.2 - 0.6 * Math.abs(Math.sin((i * Math.PI) / 16)),
      10,
      0.19,
      0.2,
      0.2,
    );
  for (let i = -2; i <= 2; i++) {
    add(drum, gold, i * 1.55, 5.94, 10, 0.035, 0.72, 0.035);
    add(cone, gold, i * 1.55, 5.45, 10, 0.46, 0.5, 0.46);
    add(ball, gold, i * 1.55, 5.18, 10, 0.14, 0.14, 0.14);
  }
  if (day !== 6) {
    add(block, stone, 0, 5.57, -3, 15.4, 0.6, 7);
    add(block, gold, 0, 5.86, -3, 15.6, 0.12, 7.2);
    crown(0, 6, -4, day === 0 ? 12 : 6.5, day === 1 ? 8 : 5, stone);
    if (day === 2) add(ball, lacquer, 0, 10, -4, 5, 4, 5);
  } else {
    // Keep the Shani stone outside the covered gallery.
    add(block, night, 4.5, 2.25, 4, 1.75, 4.5, 1.1);
    for (let i = 0; i < 24; i++)
      add(
        ball,
        orange,
        4.5 + 0.8 * Math.cos(i * 0.27),
        3.5 + 0.87 * Math.sin(i * 0.27),
        4.65,
        0.22,
        0.25,
        0.22,
      );
  }
  const doors: T.Group[] = [];
  const leaf = new T.BoxGeometry(2.14, 5.15, 0.2);
  const carving = new T.MeshStandardMaterial({ map: wheelArt, metalness: 0.21, roughness: 0.64 });
  const medallion = new T.CircleGeometry(1.52, 48, -Math.PI / 2, Math.PI);
  const otherHalf = new T.CircleGeometry(1.52, 48, Math.PI / 2, Math.PI);
  for (let bay = 0; bay <= 6; bay++) {
    const z = -bay * 12;
    for (const side of [-1, 1]) {
      const door = new T.Group();
      const panel = new T.Mesh(leaf, teak);
      panel.position.y = 2.58;
      door.add(panel);
      const relief = new T.Mesh(side > 0 ? medallion : otherHalf, carving);
      relief.position.set(-1.07 * side, 2.62, 0.126);
      door.add(relief);
      for (const edge of [-1, 1]) {
        const trim = new T.Mesh(block, gold);
        trim.scale.set(0.055, 5.1, 0.24);
        trim.position.set(edge * 0.98, 2.56, 0);
        door.add(trim);
      }
      for (let j = 0; j < 5; j++) {
        const bar = new T.Mesh(block, gold);
        bar.scale.set(2.12, 0.055, 0.24);
        bar.position.y = 0.35 + j * 1.1;
        door.add(bar);
      }
      door.position.z = z;
      doors.push(door);
      world.add(door);
      if (bay > 0) add(block, teak, side * 4.4, 2.75, z, 4.5, 5.5, 0.32);
      pillar(side * 2.6, z + 0.32, 5.5, teak);
      if (bay === 6) continue;
      add(block, night, side * 6.1, 2.75, z - 6, 0.25, 5.5, 12);
      add(block, cloth, side * 5.85, 2.75, z - 6, 0.1, 5, 8);
      for (let i = 0; i < 4; i++) {
        pillar(side * 5.45, z - 1.5 - 3 * i, 5.5, teak);
        lamp(side * 2.75, 0, z - 1.5 - 3 * i);
        add(block, gold, side * 5.75, 2.75, z - 1.4 - 3 * i, 0.12, 5, 0.08);
      }
      if (side === (bay % 2 === 0 ? 1 : -1)) {
        add(block, teak, side * 5.25, 2.5, z - 6, 0.38, 3.99, 3.99);
        add(block, gold, side * 5.05, 2.5, z - 6, 0.08, 3.74, 3.74);
        for (const sign of [-1, 1]) {
          const lz = z - 6 + sign * 2.16;
          add(drum, gold, side * 4.6, 0.66, lz, 0.14, 1.32, 0.14);
          for (let j = 0; j < 3; j++)
            add(drum, gold, side * 4.6, 0.15 + j * 0.49, lz, 0.52 - j * 0.08, 0.1, 0.52 - j * 0.08);
          lamp(side * 4.6, 1.3, lz);
        }
      }
    }
    add(block, gold, 0, 5.22, z, 5.6, 0.18, 0.6);
    if (bay === 6) continue;
    add(block, night, 0, 5.62, z - 6, 13, 0.3, 12);
    for (let j = 0; j < 4; j++) add(block, teak, 0, 5.42, z - 3 * j, 12, 0.29, 0.42);
  }
  for (const [geometry, map] of parts) {
    for (const [material, matrices] of map) {
      const mesh = new T.InstancedMesh(geometry, material, matrices.length);
      matrices.forEach((matrix, i) => mesh.setMatrixAt(i, matrix));
      world.add(mesh);
    }
  }
  // Additive radial bloom only at the emissive wicks.
  const points = new T.BufferGeometry();
  points.setAttribute('position', new T.Float32BufferAttribute(halos, 3));
  const glow = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    vertexShader: `void main(){
      vec4 p=modelViewMatrix*vec4(position,1.);
      gl_Position=projectionMatrix*p;
      gl_PointSize=clamp(950./max(.1,-p.z),3.,145.);
    }`,
    fragmentShader: `void main(){
      float a=max(0.,1.-2.*length(gl_PointCoord-.5));
      gl_FragColor=vec4(1.,.38,.05,a*a*a*.84);
    }`,
  });
  world.add(new T.Points(points, glow));
  return { doors, fire, wood };
}
