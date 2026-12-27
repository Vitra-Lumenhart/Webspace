import {readFileSync,existsSync} from 'node:fs';
import assert from 'node:assert/strict';
const read=p=>readFileSync(p,'utf8');
const m=JSON.parse(read('WORLD_MANIFEST.json'));
const routes=[...read('index.html').matchAll(/data-id="([^"]+)" data-target="([^"]+)"/g)];
const ids=new Map(routes.map(([,id,url])=>[id,url.replaceAll('&amp;','&')]));
assert.equal(ids.size,routes.length);
assert.equal(routes[0][1],'chuzhoy');
const all=[...m.worlds,...m.children,...m.labs];
assert.equal(ids.size,all.length);
const paths=process.env.ATLAS_TREE ? new Set(JSON.parse(read(process.env.ATLAS_TREE))) : null;
for(const item of all){
 const key=item.id==='elisium/kilns'?'kilns':item.id;
 assert.equal(ids.get(key),item.entry,key);
 const p=item.entry.split('?')[0];
 assert(paths?paths.has(p):existsSync(p),p);
 assert(read('shared/world-nav.js').includes('"'+key+'"'),key);
}
console.log('PASS',ids.size,'unique destinations');
