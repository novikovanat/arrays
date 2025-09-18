import { MEMORY_PARAMS } from '../const/const.js';

export default function memoryObjSubstraction(minuend, subtrahend) {
  const residual = {};
  for (const param of MEMORY_PARAMS) {
    residual[param] = minuend[param] - subtrahend[param];
  }
  return residual;
}
