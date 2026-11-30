import assert from 'node:assert/strict';
import {ATLAS,roofExit,shadowTransfer,compose,halo,parallaxPoint,atlasUV,theatreCue} from './shadow-contract.mjs';
let checks=0;const ok=(v,m)=>{assert.ok(v,m);checks++};
ok(roofExit([0,0,0],[0,1,0]).aperture,'vertical ray sees skylight');
ok(!roofExit([0,3,-4],[-13,35,-15]).aperture,'old storm misses aperture from stair');
ok(roofExit([7.5,0,0],[-13,35,-15]).aperture,'old storm footprint displaced to side');
ok(!roofExit([8,0,0],[1,.1,0]).aperture,'wall exit not sky');
ok(!roofExit([0,0,0],[0,-1,0]),'downward rays not sky');
for(let i=0;i<=100;i++){const v=i/100;ok(shadowTransfer(v,1)>=0&&shadowTransfer(v,1)<=1,'bounded visibility');if(i>0)ok(shadowTransfer(v,1)>=shadowTransfer((i-1)/100,1),'monotone');}
ok(shadowTransfer(0,1)===0&&shadowTransfer(1,1)===1,'endpoints');
ok(compose({ambient:.1,electric:.3,key:4,keyVisibility:0,flash:1})===.4,'key cannot subtract unrelated lights');
ok(compose({ambient:.1,electric:.3,key:4,keyVisibility:1,flash:1})===4.4,'lit key');
ok(compose({ambient:.1,electric:.3,key:4,keyVisibility:1,flash:0})===.4,'no key outside cue');
ok(halo(0,0)===1&&halo(2,0)<halo(1,0)&&halo(0,3)<halo(0,1),'spatial halo decay');
ok(parallaxPoint([0,21,0],[.4,1,.3],31)[0]===4,'parallax lateral shift');
ok(parallaxPoint([0,21,0],[0,.01,1],31)===null,'grazing guard');
const tiles=Object.entries(ATLAS.tiles);
for(const [id,[x,y,w,h]] of tiles){ok(x>=2&&y>=2&&x+w+2<=ATLAS.width&&y+h+2<=ATLAS.height,'tile in bounds with gutters');const a=atlasUV(id,0,0),b=atlasUV(id,1,1);ok(a[0]<b[0]&&a[1]<b[1],'texel-centered UV');}
for(let i=0;i<tiles.length;i++)for(let j=i+1;j<tiles.length;j++){const [x,y,w,h]=tiles[i][1],[X,Y,W,H]=tiles[j][1];ok(x+w+4<=X||X+W+4<=x||y+h+4<=Y||Y+H+4<=y,'tile and gutter disjoint');}
ok(theatreCue(.8,false)===0&&theatreCue(.8,true)===1&&theatreCue(.8,true,true)===.18&&theatreCue(2,true)===0,'bounded opt-in cue');
console.log(JSON.stringify({checks,atlasBytes:ATLAS.bytes,oldStormStair:roofExit([0,3,-4],[-13,35,-15]),oldStormSide:roofExit([7.5,0,0],[-13,35,-15])}));
