// The twelve guest book poses, in book order. Lottie and Sal share one model.
import { trio } from './trio.js';
import { early } from './early.js';
import { mid } from './mid.js';
import { late } from './late.js';

export function cast(index, material) {
  return [trio, early, mid, late][Math.floor(index / 3)](index, material);
}
