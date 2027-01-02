import * as T from 'three';
import { Asset } from 'expo-asset';
import { Platform } from 'react-native';
import { architecture } from './architecture';
import { pose, smooth } from './path';
import { artImages, exhibits, skyImages, temples } from './temples';

export function createWorld(day: number, fail: () => void) {
  const scene = new T.Scene();
  const temple = temples[day];
  const textures = new Map<number, T.Texture>();
  let disposed = false;
  function load(id: number) {
    if (!textures.has(id)) {
      const texture = new T.TextureLoader().load(
        // Fiber's Expo loader takes the actual Metro module ID on native.
        Platform.OS === 'web' ? Asset.fromModule(id).uri : (id as unknown as string),
        undefined,
        undefined,
        () => {
          if (!disposed) fail();
        },
      );
      texture.colorSpace = T.SRGBColorSpace;
      textures.set(id, texture);
    }
    return textures.get(id)!;
  }
  const { doors, fire, wood } = architecture(
    scene,
    day,
    load(require('@/assets/images/sacred-silk-cloth.jpg')),
    load(artImages[3]),
  );
  const rooms = exhibits(temple);
  const panels = rooms.map((_, i) => {
    const side = i % 2 === 0 ? 1 : -1;
    const panel = new T.Mesh(
      new T.PlaneGeometry(3.56, 3.56),
      new T.MeshBasicMaterial({ toneMapped: false }),
    );
    panel.position.set(5 * side, 2.5, -6 - 12 * i);
    panel.rotation.y = (-side * Math.PI) / 2;
    scene.add(panel);
    return panel;
  });
  const sky = new T.Mesh(
    new T.PlaneGeometry(1170, 296),
    new T.MeshBasicMaterial({ fog: false, toneMapped: false }),
  );
  sky.position.set(0, 132, -265);
  const moon = new T.Mesh(
    new T.CircleGeometry(11, 48),
    new T.MeshBasicMaterial({ fog: false, toneMapped: false }),
  );
  moon.position.set(38, 47, -213);
  const light = new T.DirectionalLight('#ffca84', 2.1);
  light.position.set(9, 8, 5);
  const ambient = new T.HemisphereLight('#ecc6c0', '#a05036', 1);
  const torch = new T.PointLight('#ff9c46', 34, 11);
  scene.add(sky, moon, ambient, light, torch);
  const fog = new T.FogExp2('#d49f83', 0.012);
  scene.fog = fog;

  const mirror = new T.PerspectiveCamera();
  const reflection = new T.WebGLRenderTarget(512, 384);
  const floor = new T.Mesh(
    new T.PlaneGeometry(640, 640),
    new T.ShaderMaterial({
      uniforms: {
        image: { value: reflection.texture },
        time: { value: 0 },
        size: { value: new T.Vector2() },
      },
      vertexShader: `varying vec3 point;
      void main(){point=(modelMatrix*vec4(position,1.)).xyz;
      gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);}`,
      fragmentShader: `uniform sampler2D image; uniform float time; uniform vec2 size;
      varying vec3 point;
      void main(){
        vec2 uv=gl_FragCoord.xy/size;
        uv.y=1.-uv.y;
        bool inside=point.z<0.&&point.z>-72.&&abs(point.x)<6.2;
        if(!inside){
          float w=sin(point.z*17.+time+sin(point.x*2.))+sin(point.z*28.-time*1.4+point.x);
          uv+=vec2(w*.002,w*.005);
        }
        vec3 reflected=texture2D(image,clamp(uv,.002,.998)).rgb;
        vec2 tile=abs(fract(point.xz*.65)-.5);
        float grout=smoothstep(.485,.499,max(tile.x,tile.y));
        vec3 marble=(vec3(.077,.029,.018)+.012*sin(point.x*5.+point.z*8.))*(1.-.75*grout);
        gl_FragColor=vec4(inside?marble+.29*reflected:vec3(.006,.018,.038)+.72*reflected,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    }),
  );
  floor.rotation.x = -Math.PI / 2;
  scene.add(floor);

  const flecks = new Float32Array(360 * 3);
  for (let i = 0; i < flecks.length; i += 3) {
    flecks[i] = Math.random() * 44 - 22;
    flecks[i + 1] = Math.random() * 21;
    flecks[i + 2] = Math.random() * 40;
  }
  const air = new T.BufferGeometry();
  air.setAttribute('position', new T.BufferAttribute(flecks, 3));
  const weather = new T.Points(
    air,
    new T.PointsMaterial({
      size: temple.alpine ? 0.063 : 0.033,
      transparent: true,
      opacity: 0.72,
      color: temple.alpine || day === 3 ? '#edffff' : '#ffd488',
    }),
  );
  scene.add(weather);

  const white = new T.MeshStandardMaterial({ color: '#fff7ec' });
  const black = new T.MeshStandardMaterial({ color: '#241320' });
  const flock = [0, 1, 2, 3].map((i) => {
    const bird = new T.Group();
    const part = (x: number, y: number, z: number, w: number, h: number, d: number, m = white) => {
      const obj = new T.Mesh(new T.SphereGeometry(1, 10, 6), m);
      obj.position.set(x, y, z);
      obj.scale.set(w, h, d);
      bird.add(obj);
      return obj;
    };
    part(0, 0, 0, 0.56, 0.14, 0.16);
    part(0.7, 0.09, 0, 0.53, 0.055, 0.056);
    part(1.14, 0.12, 0, 0.14, 0.1, 0.09);
    part(1.36, 0.12, 0, 0.22, 0.028, 0.034, black);
    part(-0.77, 0, 0, 0.49, 0.03, 0.034, black);
    const wings = [-1, 1].map((side) => {
      const wing = new T.Group();
      wing.add(
        part(0, 0, side * 0.55, 0.34, 0.048, 0.63),
        part(-0.18, 0, side * 1.25, 0.23, 0.04, 0.56, black),
      );
      bird.add(wing);
      return wing;
    });
    bird.position.set(0, 7 + i * 0.7, -116 - i * 4);
    scene.add(bird);
    return { bird, wings };
  });
  let elapsed = 0;
  const camera = new T.PerspectiveCamera(55, 1, 0.06, 520);
  function render(gl: T.WebGLRenderer, p: number, dark: boolean, dt: number, aspect: number) {
    elapsed += Math.min(dt, 0.05);
    const view = pose(p, aspect);
    const { x, y, z, yaw, pitch, fov, offsetX, offsetY } = view;
    camera.position.set(x, y, z);
    camera.rotation.set(pitch, yaw, 0, 'YXZ');
    camera.fov = fov;
    camera.setViewOffset(aspect, 1, offsetX * aspect, offsetY, aspect, 1);
    sky.material.map = load(skyImages[(temple.alpine ? 0 : 2) + (dark ? 0 : 1)]);
    moon.position.x = aspect < 1 ? 16 : 38;
    moon.material.color.set(dark ? '#ff503e' : '#fff6b6');
    fog.color.set(dark ? '#493859' : '#ffb977');
    fog.density = dark ? 0.009 : 0.014;
    light.intensity = (dark ? 1.45 : 2.65) + smooth(p - 9.2) * 1.6;
    ambient.color.set(dark ? '#c4c2ff' : '#ffead5');
    ambient.intensity = dark ? 0.94 : 1.67;
    torch.position.set(x, 3, z - 1);
    torch.intensity = 45 + Math.sin(elapsed * 5) * 3;
    fire.emissiveIntensity = 4 + 0.4 * Math.sin(elapsed * 7);
    doors.forEach((leaf, i) => {
      const distance = z - leaf.position.z;
      const amount = smooth((6.3 - Math.abs(distance)) / 4.4);
      leaf.position.x = (i % 2 ? 1 : -1) * (1.07 + 2.21 * amount);
    });
    panels.forEach((panel, i) => {
      panel.visible = Math.abs(panel.position.z - z) < 20;
      if (panel.visible && !panel.material.map) {
        panel.material.map = load(rooms[i].image);
        panel.material.needsUpdate = true;
      }
    });
    weather.visible = z > 0 || z < -72;
    if (weather.visible) {
      weather.position.z = z > 0 ? 0 : -113;
      for (let i = 0; i < flecks.length; i += 3) {
        flecks[i] += Math.min(dt, 0.05) * (0.28 + 0.22 * Math.cos(i + elapsed));
        flecks[i + 1] -= Math.min(dt, 0.05) * (day === 3 ? 7 : temple.alpine ? 1.25 : 0.35);
        if (flecks[i] > 22) flecks[i] = -22;
        if (flecks[i + 1] < 0) flecks[i + 1] = 21;
      }
      air.attributes.position.needsUpdate = true;
    }
    flock.forEach(({ bird, wings }, i) => {
      const phase = elapsed + i * 0.63;
      bird.position.x = ((elapsed * 1.85) % 26) - 15 + i * 2;
      bird.position.y = 7 + i * 0.63 + Math.sin(phase) * 0.38;
      bird.rotation.y = 0.5;
      wings.forEach(
        (wing, j) =>
          (wing.rotation.x =
            (j ? 1 : -1) * (0.08 + 0.6 * Math.sin(phase * 6) * smooth(2 * Math.sin(phase * 1.3)))),
      );
    });
    gl.toneMapping = T.ACESFilmicToneMapping;
    gl.toneMappingExposure = dark ? 1.03 : 1.16;
    const size = gl.getDrawingBufferSize(floor.material.uniforms.size.value);
    const scale = Math.min(0.5, 768 / Math.max(size.x, size.y));
    reflection.setSize(
      Math.max(1, Math.round(size.x * scale)),
      Math.max(1, Math.round(size.y * scale)),
    );
    mirror.copy(camera);
    mirror.position.y = -y;
    mirror.rotation.set(-pitch, yaw, 0, 'YXZ');
    mirror.setViewOffset(aspect, 1, offsetX * aspect, -offsetY, aspect, 1);
    floor.visible = false;
    gl.setRenderTarget(reflection);
    gl.render(scene, mirror);
    gl.setRenderTarget(null);
    floor.visible = true;
    gl.render(scene, camera);
  }
  function dispose() {
    disposed = true;
    reflection.dispose();
    wood.dispose();
    textures.forEach((t) => t.dispose());
    const resources = new Set<T.Material | T.BufferGeometry>();
    scene.traverse((obj) => {
      if (obj instanceof T.Mesh || obj instanceof T.Points) {
        resources.add(obj.geometry);
        resources.add(obj.material);
        if (obj instanceof T.InstancedMesh) obj.dispose();
      }
    });
    resources.forEach((item) => item.dispose());
    scene.clear();
  }
  return { render, dispose };
}
