// Joints for the special guests. Each guest is one mesh drawn in a pose of their own; every vertex says how much it
// follows the waist, head, arms, legs and whatever is in hand, and the graphics chip bends it there. The pose itself
// stays as it was modeled, so a guest at rest looks exactly as designed.
import * as THREE from 'three';
import { smooth, clamp } from './geo.js';

// the order the joints are kept in: weights a = waist, head, left arm, right arm; b = left leg, right leg, prop, sway
export const JOINTS = ['waist', 'head', 'armL', 'armR', 'legL', 'legR', 'prop'];
const WAIST = 0, HEAD = 1, ARM = 2, LEG = 4, PROP = 6, SWAY = 7;
const apart = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
const none = [0, 0, 0];

export class Rig {
  constructor(g) { this.g = g; this.parts = []; this.pivots = JOINTS.map(() => none); }
  // where a joint turns, given in the space being modeled in right now
  pivot(joint, p) {
    const at = this.g.m ? new THREE.Vector3(...p).applyMatrix4(this.g.m).toArray() : p;
    this.pivots[JOINTS.indexOf(joint)] = at;
    return at;
  }
  // everything modeled from here on, until the next part, moves like this
  part(weigh) { this.parts.push([this.g.verts, weigh]); }

  // the hips: legs swing from here, and all that is above leans
  hips(y, x = 0.1, z = 0) {
    this.hip = y;
    this.pivots[0] = [0, y, z];
    this.pivots[LEG] = [-x, y, z]; this.pivots[LEG + 1] = [x, y, z];
  }
  leg(side) {
    this.part((p, w) => { w[LEG + (side > 0)] = smooth((this.hip + 0.04 - p[1]) / 0.2); w[SWAY] = clamp(p[1] / this.hip, 0, 1); });
  }
  torso() { this.part((p, w) => this.upper(p, w)); }
  upper(p, w) { w[WAIST] = smooth((p[1] - this.hip) / 0.26); w[SWAY] = clamp(p[1] / this.hip, 0, 1); }
  // the neck bends over its own length, so the collar stays put; the head is all head
  head(p) {
    const [, y] = this.pivot('head', p);
    this.part((q, w) => { w[WAIST] = w[SWAY] = 1; w[HEAD] = smooth((q[1] - y + 0.1) / 0.09); });
  }
  // an arm, from the shoulder. With a hand given it is held somewhere: at the head, or on something that stands on the floor.
  arm(side, shoulder, held, hand) {
    const joint = ARM + (side > 0), s = this.pivot(side > 0 ? 'armR' : 'armL', shoulder);
    const m = this.g.m, h = hand && (m ? new THREE.Vector3(...hand).applyMatrix4(m).toArray() : hand);
    this.part((p, w) => {
      this.upper(p, w);
      if (!held) { w[joint] = smooth(apart(p, s) / 0.15); return; }
      const a = apart(p, s), b = apart(p, h), t = smooth(1.1 * a / (a + b || 1));
      if (held === 'head') { w[WAIST] = w[SWAY] = 1; w[HEAD] = t; }
      else { w[WAIST] *= 1 - t; w[SWAY] = 1 - t; }
    });
  }
  // a thing in the hand goes with the arm, and can turn a little on its own too
  carried(side, grip) {
    if (grip) this.pivot('prop', grip);
    this.part((p, w) => { w[WAIST] = w[SWAY] = w[ARM + (side > 0)] = 1; if (grip) w[PROP] = 1; });
  }
  worn() { this.part((p, w) => { w[WAIST] = w[SWAY] = w[HEAD] = 1; }); }
  still() { this.part(() => {}); }

  build() {
    const geometry = this.g.build(), n = this.g.verts;
    const a = new Float32Array(n * 4), b = new Float32Array(n * 4), w = new Float32Array(8);
    let part = 0;
    for (let i = 0; i < n; i++) {
      while (part + 1 < this.parts.length && this.parts[part + 1][0] <= i) part++;
      w.fill(0);
      this.parts[part][1](this.g.P.slice(i * 3, i * 3 + 3), w);
      a.set(w.subarray(0, 4), i * 4); b.set(w.subarray(4), i * 4);
    }
    geometry.setAttribute('jointA', new THREE.BufferAttribute(a, 4));
    geometry.setAttribute('jointB', new THREE.BufferAttribute(b, 4));
    geometry.userData.pivots = this.pivots;
    return geometry;
  }
}

// The guest's own material: the clay everyone is made of, bent at the joints. Turns are given as axis times angle.
export function guestMaterial(clay) {
  const mat = clay.clone();
  mat.color.multiplyScalar(2.12);
  mat.side = THREE.DoubleSide;
  const pose = mat.userData.pose = {
    pivot: { value: JOINTS.map(() => new THREE.Vector3()) },
    turn: { value: JOINTS.map(() => new THREE.Vector3()) },
    sway: { value: new THREE.Vector3() },
  };
  mat.onBeforeCompile = shader => {
    Object.assign(shader.uniforms, { jointPivot: pose.pivot, jointTurn: pose.turn, jointSway: pose.sway });
    shader.vertexShader = `
attribute vec4 jointA, jointB;
uniform vec3 jointPivot[7], jointTurn[7], jointSway;
void bend(int j, float w, inout vec3 p, inout vec3 n) {
  vec3 r = jointTurn[j] * w;
  float a = length(r);
  if (a < 0.0001) return;
  vec3 k = r / a, d = p - jointPivot[j];
  float c = cos(a), s = sin(a);
  p = jointPivot[j] + d * c + cross(k, d) * s + k * dot(k, d) * (1.0 - c);
  n = n * c + cross(k, n) * s + k * dot(k, n) * (1.0 - c);
}
` + shader.vertexShader
      .replace('#include <beginnormal_vertex>', `
  vec3 bent = position, objectNormal = normal;
  bend(6, jointB.z, bent, objectNormal);
  bend(2, jointA.z, bent, objectNormal);
  bend(3, jointA.w, bent, objectNormal);
  bend(1, jointA.y, bent, objectNormal);
  bend(0, jointA.x, bent, objectNormal);
  bend(4, jointB.x, bent, objectNormal);
  bend(5, jointB.y, bent, objectNormal);
  bent += jointSway * jointB.w;`)
      .replace('#include <begin_vertex>', 'vec3 transformed = bent;');
  };
  mat.customProgramCacheKey = () => 'guest';
  return mat;
}
