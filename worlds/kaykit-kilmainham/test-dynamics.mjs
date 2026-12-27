import assert from 'node:assert/strict';import {BENCHMARKS,imageMetrics} from './dynamics-lab.mjs';
assert.equal(BENCHMARKS.references.length,3);assert.equal(new Set(BENCHMARKS.references.map(r=>r.id)).size,3);
for(const r of BENCHMARKS.references){assert.equal(r.position.length,3);assert.equal(r.target.length,3);assert.ok(r.position.every(Number.isFinite));assert.ok(r.fov>0&&r.fov<180);assert.ok(r.image.startsWith('https://upload.wikimedia.org/'));}
const black=new Uint8ClampedArray(4*4*4);const white=black.map(()=>255);
assert.equal(imageMetrics(black,4,4).shadowFraction,1);assert.equal(imageMetrics(white,4,4).nearWhiteFraction,1);assert.equal(imageMetrics(white,4,4).edgeEnergy,0);assert.throws(()=>imageMetrics(black,5,5));
console.log('KD R001 numerical checks passed');
