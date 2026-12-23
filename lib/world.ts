// The hero island. Everything is built from simple shapes in code, so there are no models to download.
import {
  BoxGeometry, BufferGeometry, CanvasTexture, CapsuleGeometry, CatmullRomCurve3, CircleGeometry, Color, ConeGeometry, CylinderGeometry,
  DirectionalLight, ExtrudeGeometry, Group, HemisphereLight, LatheGeometry, Mesh, MeshBasicMaterial, MeshStandardMaterial,
  NeutralToneMapping, PCFShadowMap, PerspectiveCamera, RingGeometry, Scene, ShaderMaterial, Shape, SphereGeometry, SRGBColorSpace,
  TubeGeometry, Vector2, Vector3, Vector4, WebGLRenderer, type Material, type Object3D,
} from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

export type Moment = 'school' | 'home' | 'blocked';
export type World = { play(on: boolean): void; look(x: number, y: number): void; dispose(): void };

const BUBBLE = 1.34;
const mats = new Map<string, MeshStandardMaterial>();
const mat = (color: string, glow = 0) => {
  const key = color + glow;
  if (!mats.has(key)) mats.set(key, new MeshStandardMaterial({ color, roughness: 0.72, emissive: color, emissiveIntensity: glow }));
  return mats.get(key)!;
};
const mesh = (g: BufferGeometry, m: Material, x = 0, y = 0, z = 0, shadow = true) => {
  const o = new Mesh(g, m);
  o.position.set(x, y, z);
  o.castShadow = o.receiveShadow = shadow;
  return o;
};
const box = (w: number, h: number, d: number, color: string, x = 0, y = 0, z = 0, r = 0.05) => mesh(new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2, h / 2, d / 2)), mat(color), x, y + h / 2, z);
const add = (parent: Object3D, ...kids: Object3D[]) => { parent.add(...kids); return parent; };
const ease = (k: number) => k * k * (3 - 2 * k);
const clamp = (k: number) => Math.min(1, Math.max(0, k));

function island() {
  const top = new LatheGeometry([[0, 0], [4.7, 0], [4.92, -0.06], [5, -0.2], [4.96, -0.42], [4.8, -0.5]].reverse().map(([x, y]) => new Vector2(x, y)), 96);
  const base = new LatheGeometry([[4.82, -0.42], [4.7, -0.75], [4.1, -1.15], [2.6, -1.6], [0, -1.8]].reverse().map(([x, y]) => new Vector2(x, y)), 96);
  const g = new Group();
  const side = new MeshStandardMaterial({ color: '#f0d9a6', roughness: 0.9 });
  const grass = new MeshStandardMaterial({ color: '#8fd6ba', roughness: 0.9 });
  return add(g, mesh(top, grass), mesh(base, side));
}

function house() {
  const g = new Group();
  const roof = new Shape([new Vector2(-1.02, 0), new Vector2(0, 0.86), new Vector2(1.02, 0)]);
  const lid = mesh(new ExtrudeGeometry(roof, { depth: 1.5, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 3 }), mat('#e2694c'), 0, 0.98, -0.75);
  return add(g, box(1.6, 1.05, 1.3, '#fff6df'), lid, box(0.24, 0.75, 0.24, '#c4523a', 0.5, 1.3, -0.2),
    box(0.4, 0.68, 0.08, '#0d7566', -0.3, 0, 0.65), mesh(new RoundedBoxGeometry(0.42, 0.4, 0.06, 3, 0.04), mat('#ffcf4a', 0.45), 0.36, 0.62, 0.66));
}

function school() {
  const g = new Group();
  const cap = mesh(new ConeGeometry(0.82, 0.62, 4), mat('#0d7566'), 0, 2.2, 0.1);
  cap.rotation.y = Math.PI / 4;
  const clock = mesh(new CylinderGeometry(0.2, 0.2, 0.05, 32), mat('#ffffff'), 0, 1.5, 0.67);
  clock.rotation.x = Math.PI / 2;
  add(g, box(2.7, 1.1, 1.05, '#fff6df'), box(2.84, 0.14, 1.19, '#0d7566', 0, 1.08, 0), box(0.95, 1.92, 1.1, '#ffcf4a', 0, 0, 0.1), cap, clock,
    box(0.03, 0.13, 0.03, '#10192b', 0, 1.5, 0.7, 0.01), box(0.1, 0.03, 0.03, '#10192b', 0.04, 1.485, 0.7, 0.01), box(0.42, 0.66, 0.08, '#07564a', 0, 0, 0.64));
  for (const x of [-1.08, -0.7, 0.7, 1.08]) for (const y of [0.18, 0.64]) g.add(mesh(new RoundedBoxGeometry(0.24, 0.28, 0.05, 2, 0.03), mat('#3fa48b'), x, y + 0.14, 0.52));
  const flag = mesh(new BoxGeometry(0.42, 0.24, 0.02), mat('#e2694c'), 0.23, 2.95, 0.1);
  add(g, mesh(new CylinderGeometry(0.02, 0.02, 0.7, 8), mat('#10192b'), 0, 2.76, 0.1), flag);
  return { g, flag };
}

function tree(x: number, z: number, s: number) {
  const g = new Group(), crown = new Group();
  add(crown, mesh(new SphereGeometry(0.46, 24, 18), mat('#0f7d6c'), 0, 0.95, 0), mesh(new SphereGeometry(0.32, 24, 18), mat('#1c927d'), 0.2, 1.3, 0.06), mesh(new SphereGeometry(0.28, 24, 18), mat('#2a9a84'), -0.24, 1.18, 0.14));
  add(g, mesh(new CylinderGeometry(0.06, 0.09, 0.7, 10), mat('#7a5238'), 0, 0.35, 0), crown);
  g.position.set(x, 0, z);
  g.scale.setScalar(s);
  return { g, crown };
}

function child() {
  const g = new Group(), body = new Group(), head = new Group();
  const legs = [-0.1, 0.1].map((x) => {
    const leg = new Group();
    add(leg, mesh(new CapsuleGeometry(0.075, 0.2, 6, 12), mat('#26344f'), 0, -0.14, 0), mesh(new SphereGeometry(0.095, 14, 10), mat('#ffffff'), 0, -0.27, 0.04));
    leg.position.set(x, 0.36, 0);
    return leg;
  });
  const arms = [-0.25, 0.25].map((x) => {
    const arm = new Group();
    add(arm, mesh(new CapsuleGeometry(0.06, 0.2, 6, 12), mat('#f3bd35'), 0, -0.12, 0), mesh(new SphereGeometry(0.066, 12, 10), mat('#b0703f'), 0, -0.28, 0));
    arm.position.set(x, 0.72, 0);
    arm.rotation.z = Math.sign(x) * 0.22;
    return arm;
  });
  const hair = mesh(new SphereGeometry(0.345, 32, 20, 0, Math.PI * 2, 0, Math.PI * 0.5), mat('#2a1a14'), 0, 0.06, -0.03);
  hair.rotation.x = -0.38;
  add(head, mesh(new SphereGeometry(0.32, 32, 24), mat('#b0703f')), hair, mesh(new SphereGeometry(0.07, 12, 10), mat('#8f5532'), -0.32, -0.02, 0), mesh(new SphereGeometry(0.07, 12, 10), mat('#8f5532'), 0.32, -0.02, 0));
  for (const x of [-0.11, 0.11]) head.add(mesh(new SphereGeometry(0.036, 12, 10), mat('#1c1410'), x, 0, 0.3, false));
  const smile = mesh(new TubeGeometry(new CatmullRomCurve3([new Vector3(-0.08, -0.1, 0.302), new Vector3(0, -0.145, 0.296), new Vector3(0.08, -0.1, 0.302)]), 12, 0.013, 6), mat('#6b2f20'), 0, 0, 0, false);
  head.add(smile);
  head.position.y = 1.1;
  add(body, mesh(new CapsuleGeometry(0.21, 0.24, 8, 20), mat('#ffcf4a'), 0, 0.58, 0), box(0.36, 0.44, 0.2, '#e2694c', 0, 0.42, -0.26, 0.08), ...arms, head);
  add(g, ...legs, body);
  g.scale.setScalar(1.38);
  return { g, legs, arms, body };
}

const bubble = () => new ShaderMaterial({
  transparent: true, depthWrite: false,
  uniforms: { hits: { value: Array.from({ length: 4 }, () => new Vector4(0, 1, 0, 99)) } }, // direction, seconds since the hit
  vertexShader: `varying vec3 vN; varying vec3 vV; varying vec3 vP;
    void main(){ vP=normalize(position); vec4 p=modelViewMatrix*vec4(position,1.); vN=normalMatrix*normal; vV=-p.xyz; gl_Position=projectionMatrix*p; }`,
  fragmentShader: `uniform vec4 hits[4]; varying vec3 vN; varying vec3 vV; varying vec3 vP;
    void main(){
      vec3 n=normalize(vN); float rim=pow(1.-abs(dot(n,normalize(vV))),2.4);
      float shine=pow(max(dot(n,normalize(vec3(-.5,.75,.55))),0.),38.);
      float wave=0.;
      for(int i=0;i<4;i++){ float d=acos(clamp(dot(normalize(vP),hits[i].xyz),-1.,1.)); float t=hits[i].w;
        wave+=(smoothstep(.2,0.,abs(d-t*2.1))+smoothstep(.55,0.,d)*.5)*exp(-t*2.4); }
      vec3 c=mix(vec3(.02,.36,.29),vec3(1.),clamp(shine*1.2,0.,1.)); c=mix(c,vec3(1.,.62,.07),clamp(wave,0.,1.));
      gl_FragColor=vec4(c,clamp(.07+rim*.72+shine*.85+wave*.7,0.,.95));
      #include <colorspace_fragment>
    }`,
});

// Generic app icons, drawn on an 82 by 82 square. No real logos.
type Mark = [d: string, fill: string | null, stroke?: string, width?: number];
const icons: { bg: string; marks: Mark[]; from: [number, number, number] }[] = [
  { bg: '#ee4d7a', from: [0.95, 0.62, 0.35], marks: [['M0 20C-34-4-20-24-7-20q5 1 7 7 2-6 7-7C20-24 34-4 0 20z', '#fff']] },
  { bg: '#7a5cf0', from: [-0.9, 0.75, 0.3], marks: [['M-22-18h44v30H-4l-12 11V12h-6z', '#fff'], ['M-6-8q6-7 11-1 1 5-5 8M0 5v.5', null, '#7a5cf0', 4.5]] },
  { bg: '#e2482f', from: [0.15, 1, 0.1], marks: [['M-11-18L19 0-11 18z', '#fff']] },
  { bg: '#0a72d8', from: [-1, 0.2, 0.5], marks: [['M-12-12h24q9 0 9 9v12q0 9-9 9h-24q-9 0-9-9v-12q0-9 9-9z', '#fff'], ['M0-12v-9', null, '#fff', 6], ['M-8 2v.1M8 2v.1', null, '#0a72d8', 8], ['M-6 11H6', null, '#0a72d8', 3]] },
  { bg: '#e88300', from: [0.7, 0.95, -0.1], marks: [['M-14-13h28q12 0 13 17t-10 13L8 8H-8l-9 9q-11 4-10-13t13-17z', '#fff'], ['M-12-6V4M-17-1h10', null, '#e88300', 4], ['M11-3v.1M16 3v.1', null, '#e88300', 6]] },
];
function appTile({ bg, marks }: (typeof icons)[number]) {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const x = c.getContext('2d')!;
  x.fillStyle = bg;
  x.fillRect(0, 0, 256, 256);
  x.translate(128, 128);
  x.scale(3.3, 3.3);
  x.lineCap = x.lineJoin = 'round';
  for (const [d, fill, stroke, width] of marks) {
    const p = new Path2D(d);
    if (fill) { x.fillStyle = fill; x.fill(p); }
    if (stroke) { x.strokeStyle = stroke; x.lineWidth = width!; x.stroke(p); }
  }
  const map = new CanvasTexture(c);
  map.colorSpace = SRGBColorSpace;
  map.anisotropy = 4;
  const g = new Group();
  const face = mesh(new CircleGeometry(0.27, 40), new MeshStandardMaterial({ map, roughness: 0.6 }), 0, 0, 0.116, false);
  return add(g, mesh(new RoundedBoxGeometry(0.72, 0.72, 0.22, 5, 0.1), new MeshStandardMaterial({ color: bg, roughness: 0.42 })), face);
}

const pulse = (x: number, z: number, r: number) => {
  const ring = new Mesh(new RingGeometry(r - 0.045, r, 72), new MeshBasicMaterial({ color: '#ffffff', transparent: true, depthWrite: false }));
  const disc = new Mesh(new CircleGeometry(r, 72), new MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.2, depthWrite: false }));
  ring.rotation.x = disc.rotation.x = -Math.PI / 2;
  ring.position.set(x, 0.022, z);
  disc.position.set(x, 0.016, z);
  return { ring, disc };
};

export function createWorld(canvas: HTMLCanvasElement, tell: (m: Moment) => void): World {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.toneMapping = NeutralToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;

  const scene = new Scene(), land = new Group();
  const camera = new PerspectiveCamera(28, 1, 1, 60);
  camera.position.set(0, 9.6, 21.5);
  camera.lookAt(0, 0.55, 0);
  const sun = new DirectionalLight('#fff1d6', 2.7);
  sun.position.set(-6, 11, 7);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.radius = 5;
  sun.shadow.normalBias = 0.03;
  Object.assign(sun.shadow.camera, { left: -6.5, right: 6.5, top: 6.5, bottom: -6.5, near: 1, far: 30 });
  add(scene, new HemisphereLight('#ffffff', '#a9d8c8', 1.9), sun, land);

  // Home, school and the way between them
  const home = house(), { g: sch, flag } = school();
  home.position.set(-2.75, 0, -1.1);
  home.rotation.y = 0.42;
  sch.position.set(2.05, 0, -1.75);
  sch.rotation.y = -0.22;
  const way = new CatmullRomCurve3([[-2.3, 0.5], [-1.7, 1.75], [-0.2, 2.45], [1.35, 1.9], [1.9, 0.35]].map(([x, z]) => new Vector3(x, 0, z)));
  const road = mesh(new TubeGeometry(way, 80, 0.34, 12), mat('#ffe9b5'));
  road.scale.y = 0.05;
  const zones = [pulse(-2.6, -0.75, 1.75), pulse(2, -1.1, 2.05)];
  const trees = [tree(-0.55, -2.6, 1.15), tree(-1.15, -3.3, 0.85), tree(4.1, 0.9, 0.95), tree(-4.1, 1.15, 0.9), tree(3.3, 2.35, 0.7), tree(0.1, 0.1, 0.72)];
  add(land, island(), road, home, sch, ...trees.map((t) => t.g), ...zones.flatMap((z) => [z.ring, z.disc]));
  land.rotation.y = -0.12;

  const kid = child(), dome = new Group(), film = bubble();
  dome.position.y = 1.02;
  dome.add(new Mesh(new SphereGeometry(BUBBLE, 56, 40), film));
  const walker = new Group();
  add(walker, kid.g, dome);
  land.add(walker);
  const tiles = icons.map((icon, i) => ({ g: appTile(icon), dir: new Vector3(...icon.from).normalize(), wait: (i * 6.5) / icons.length, hit: false }));
  walker.add(...tiles.map((t) => { t.g.position.y = 1.02; return t.g; }));

  const clouds = [[-3.9, 4.4, -2.6, 0.8], [3.8, 5.1, -3.2, 0.62]].map(([x, y, z, s]) => {
    const g = new Group(), white = new MeshStandardMaterial({ color: new Color('#ffffff'), roughness: 1, emissive: '#dff0f2', emissiveIntensity: 0.35 });
    for (const [a, b, r] of [[-0.75, 0, 0.42], [-0.2, 0.2, 0.6], [0.45, 0.1, 0.5], [0.95, -0.05, 0.32]]) g.add(mesh(new SphereGeometry(r, 24, 18), white, a, b, 0, false));
    g.position.set(x, y, z);
    g.scale.setScalar(s);
    scene.add(g);
    return g;
  });

  // One trip: walk to school, wait, walk home, wait
  const WALK = 11, STAY = 3.5, TRIP = 2 * (WALK + STAY);
  let time = 7, spot = '', hits = 0, frame = 0, last = 0;
  let aimX = 0, aimY = 0, nowX = 0, nowY = 0;
  const p = new Vector3(), dir = new Vector3();

  function update(dt: number) {
    time += dt;
    const t = time % TRIP, back = t >= WALK + STAY, leg = back ? t - WALK - STAY : t;
    const walking = leg < WALK, k = ease(clamp(leg / WALK)), at = back ? 1 - k : k;
    way.getPointAt(at, p);
    way.getTangentAt(at, dir);
    walker.position.set(p.x, 0.02, p.z);
    // Face the way they are going; turn to the viewer while waiting
    const goal = walking ? Math.atan2(dir.x, dir.z) + (back ? Math.PI : 0) : 0;
    const turn = Math.atan2(Math.sin(goal - kid.g.rotation.y), Math.cos(goal - kid.g.rotation.y));
    kid.g.rotation.y += turn * Math.min(1, dt * 5);
    const swing = walking ? Math.sin(time * 8.5) * Math.min(1, leg, WALK - leg) : 0;
    kid.legs[0].rotation.x = kid.arms[1].rotation.x = swing * 0.62;
    kid.legs[1].rotation.x = kid.arms[0].rotation.x = -swing * 0.62;
    kid.body.position.y = Math.abs(swing) * 0.035 + (walking ? 0 : Math.sin(time * 2) * 0.008);

    const here = walking ? '' : back ? 'home' : 'school';
    if (here && here !== spot) tell(here as Moment);
    spot = here;

    for (const h of film.uniforms.hits.value as Vector4[]) h.w += dt;
    for (const tile of tiles) {
      const c = ((time + tile.wait) % 6.5) / 6.5, touch = BUBBLE + 0.38;
      let far = 3.2, size = 1, spin = 0;
      if (c < 0.3) { far = touch + (3.2 - touch) * (1 - (c / 0.3) ** 2); size = clamp(c / 0.1); tile.hit = false; }
      else {
        const q = (c - 0.3) / 0.7, out = 1 - (1 - clamp(q * 1.5)) ** 3;
        far = touch + (3.3 - touch) * out;
        spin = out * 2.4;
        size = 1 - ease(clamp((q - 0.5) / 0.35));
        if (!tile.hit) {
          tile.hit = true;
          if (c < 0.4) { film.uniforms.hits.value[hits++ % 4].set(tile.dir.x, tile.dir.y, tile.dir.z, 0); if (tile === tiles[0] && walking) tell('blocked'); }
        }
      }
      tile.g.position.copy(tile.dir).multiplyScalar(far);
      tile.g.position.y += 1.02;
      tile.g.scale.setScalar(Math.max(0.001, size));
      tile.g.rotation.set(spin * 0.35, tile.dir.x * 0.25 + spin * 0.5, -tile.dir.x * spin);
    }

    zones.forEach(({ ring }, i) => {
      const z = (time * 0.32 + i * 0.5) % 1;
      ring.scale.setScalar(0.72 + z * 0.4);
      (ring.material as MeshBasicMaterial).opacity = Math.sin(z * Math.PI) * 0.95;
    });
    trees.forEach(({ crown }, i) => { crown.rotation.z = Math.sin(time * 0.9 + i) * 0.025; });
    clouds.forEach((g, i) => { g.position.x += Math.sin(time * 0.25 + i * 2) * dt * 0.09; });
    flag.rotation.y = Math.sin(time * 3) * 0.22;
    nowX += (aimX - nowX) * Math.min(1, dt * 3);
    nowY += (aimY - nowY) * Math.min(1, dt * 3);
    land.rotation.set(nowY * 0.1, -0.12 + nowX * 0.32, 0);
    land.position.y = Math.sin(time * 0.7) * 0.05;
  }

  const draw = () => renderer.render(scene, camera);
  const tick = (now: number) => {
    frame = requestAnimationFrame(tick);
    update(Math.min(0.05, (now - last) / 1000));
    last = now;
    draw();
  };
  const fit = new ResizeObserver(() => {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    draw();
  });
  update(0);
  fit.observe(canvas);

  return {
    play(on) {
      cancelAnimationFrame(frame);
      if (on) { last = performance.now(); frame = requestAnimationFrame(tick); }
    },
    look(x, y) { aimX = x; aimY = y; },
    dispose() {
      cancelAnimationFrame(frame);
      fit.disconnect();
      scene.traverse((o) => {
        if (!(o instanceof Mesh)) return;
        o.geometry.dispose();
        (o.material as MeshStandardMaterial).map?.dispose();
        (o.material as Material).dispose();
      });
      mats.clear();
      renderer.dispose();
    },
  };
}
