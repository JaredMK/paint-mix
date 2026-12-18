// The handful of materials the whole hall is drawn with. Nearly all the light is painted into the
// geometry's own colors as it is built, so every material here is cheap to draw on a phone.
import * as THREE from 'three';
import { HALL_MAPS, wallMap, plaster, stone, checkedStone, oak, terrazzo, parquet, coffer, glass, matcaps } from './tex.js';

const STEP_FLOORS = ['stone', 'check', 'oak', 'terrazzo', 'parquet'];

// a polished floor: it lets the upside-down copy of the room under it show through, more at a low angle
function floorMat(map, r0, r1) {
  const m = new THREE.MeshBasicMaterial({ map, vertexColors: true, transparent: true, depthWrite: false });
  m.userData.uR = { value: new THREE.Vector2(r0, r1) };
  m.userData.shine = [r0, r1];
  m.onBeforeCompile = sh => {
    sh.uniforms.uR = m.userData.uR;
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWp;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvWp = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWp;\nuniform vec2 uR;')
      .replace('#include <opaque_fragment>', 'float fr = pow(1.0 - clamp(normalize(cameraPosition - vWp).y, 0.0, 1.0), 3.0);\ndiffuseColor.a = 1.0 - mix(uR.x, uR.y, fr);\n#include <opaque_fragment>');
  };
  return m;
}
// light and shade laid over what is already drawn: `light` brightens (what is there x (1 + color)), `shade` multiplies
const decal = (src, dst) => new THREE.MeshBasicMaterial({
  vertexColors: true, transparent: true, depthWrite: false,
  blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: src, blendDst: dst,
  blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor,
  polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2
});

// The lettering (labels, the boards over the arches, the rooms' names) is drawn on sheets whose size depends on how
// many pictures and rooms there are, so build.js makes those and hands them to `label`, `plaque` and `title`.
export function makeMats(renderer, atlas) {
  const aniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const mc = matcaps();
  const T = { plaster: plaster(aniso), stone: stone(aniso), oak: oak(aniso), terrazzo: terrazzo(aniso), parquet: parquet(aniso), coffer: coffer(), glass: glass(), gloss: mc.gloss, clay: mc.clay };
  T.check = checkedStone(T.stone);
  const basic = o => new THREE.MeshBasicMaterial({ vertexColors: true, ...o });
  const M = {
    wall: basic({ map: T.plaster }),
    flat: basic({}),
    dome: basic({ map: T.coffer }),
    glow: basic({ map: T.glass }),
    paint: basic({ map: atlas }),
    label: basic({}),
    plaque: basic({}),
    gloss: new THREE.MeshMatcapMaterial({ vertexColors: true, matcap: T.gloss }),
    clay: new THREE.MeshMatcapMaterial({ vertexColors: true, matcap: T.clay }),
    stone: floorMat(T.stone, 0.06, 0.36),
    check: floorMat(T.check, 0.06, 0.36),
    oak: floorMat(T.oak, 0.04, 0.27),
    terrazzo: floorMat(T.terrazzo, 0.06, 0.34),
    parquet: floorMat(T.parquet, 0.04, 0.27),
    // lettering painted on a wall: the sheet says how solid it is (alphaMap), the quad's own color is the paint
    title: new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }),
    // a rug lies on the floor: solid, so the floor's polish does not show through it
    rug: basic({ polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }),
    shade: decal(THREE.DstColorFactor, THREE.ZeroFactor),
    radiance: decal(THREE.OneFactor, THREE.OneFactor),
    light: decal(THREE.DstColorFactor, THREE.OneFactor)
  };
  // Treads share the selected floor map but must write depth to hide the risers behind them.
  for (const id of STEP_FLOORS) M['step:' + id] = basic({ map: T[id] });
  // Draw each finish only on first use, then share the same map between all exhibits.
  for (const id of Object.keys(HALL_MAPS)) {
    let material;
    Object.defineProperty(M, id, { get() {
      if (!material) {
        T[id] = wallMap(id, aniso);
        material = basic({ map: T[id] });
        // A soft grazing reflection that moves as the visitor walks along the wall.
        material.onBeforeCompile = sh => {
          sh.vertexShader = sh.vertexShader.replace('#include <project_vertex>', `#include <project_vertex>
            float glance = 1.0 - abs(dot(normalize(normalMatrix * normal), normalize(mvPosition.xyz)));
            vColor.rgb = mix(vColor.rgb, vec3(1.0, 0.97, 0.89), 0.086 * glance * glance);
          `);
        };
      }
      return material;
    } });
  }
  // how polished the floors look: 1 as built, 0 dull (used when the copy underneath is switched off on a slow phone)
  const setShine = k => { for (const f of [M.stone, M.check, M.oak, M.terrazzo, M.parquet]) f.userData.uR.value.set(f.userData.shine[0] * k, f.userData.shine[1] * k); };
  return { M, T, aniso, setShine };
}

// which meshes get an upside-down twin under the floor, and the order the see-through ones are drawn in
export const BUCKETS = {
  ...Object.fromEntries(STEP_FLOORS.map(id => ['step:' + id, {}])),
  ...Object.fromEntries(Object.keys(HALL_MAPS).map(id => [id, { twin: true }])),
  wall: { twin: true }, flat: { twin: true }, dome: { twin: true }, glow: { twin: true }, paint: { twin: true },
  plaque: { twin: true }, gloss: { twin: true }, clay: { twin: true }, label: {},
  stone: { order: 0 }, check: { order: 0 }, oak: { order: 0 }, terrazzo: { order: 0 }, parquet: { order: 0 }, rug: { order: 0 }, shade: { order: 1 }, light: { order: 2 }, radiance: { order: 2 }, title: { order: 3 }
};
