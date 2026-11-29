// R017 reference math; independent of renderer, not integrated.
export const HALL=Object.freeze({half:8.8,apseZ:-19,endZ:24,spring:17.6,apex:21.2,openingX:2.65,openingZ:25,openingCenterZ:-1.5});
export const ATLAS=Object.freeze({width:2048,height:1024,bytes:2097152,tiles:Object.freeze({
 floor:[2,2,1024,384],left:[1030,2,1016,384],
 right:[2,390,1024,384],apse:[1030,390,512,384],end:[1546,390,500,384]
})});
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
export function smooth(a,b,x){const t=clamp((x-a)/(b-a));return t*t*(3-2*t);}
export function roofY(x,z){const q=Math.min(0,z-HALL.apseZ);return HALL.spring+(HALL.apex-HALL.spring)*Math.sqrt(Math.max(0,1-(x*x+q*q)/HALL.half**2));}
export function apertureHalf(z){return Math.min(Math.sqrt(Math.max(0,HALL.half**2-Math.min(0,z-HALL.apseZ)**2)),HALL.openingX*Math.sqrt(Math.max(0,1-((z-HALL.openingCenterZ)/HALL.openingZ)**2)));}
// Idealized vaulted envelope only; excludes mullions, ribs, galleries and stair occlusion.
export function roofExit(p,d){
 if(d[1]<=0)return null;
 const at=t=>p.map((v,i)=>v+d[i]*t);
 const inside=([x,y,z])=>z<=HALL.endZ&&x*x+Math.min(0,z-HALL.apseZ)**2<=HALL.half**2&&y<=roofY(x,z);
 if(!inside(p))return null;
 let lo=0,hi=(HALL.apex-p[1]+.01)/d[1];
 for(let i=0;i<40;i++){const t=(lo+hi)/2;if(inside(at(t)))lo=t;else hi=t;}
 const q=at(lo),onRoof=Math.abs(q[1]-roofY(q[0],q[2]))<1e-5;
 return {point:q,onRoof,aperture:onRoof&&q[2]>=-26.5&&q[2]<=23.5&&Math.abs(q[0])<=apertureHalf(q[2])+1e-6};
}
export function shadowTransfer(visibility,hardness=0){const v=clamp(visibility);return (1-clamp(hardness))*v+clamp(hardness)*smooth(.30,.70,v);}
// A theatrical key is a positive, independent light contribution.
export function compose({sun=0,sunVisibility=1,cloud=1,ambient=0,electric=0,spill=0,key=0,keyVisibility=1,flash=0,hardness=0}){
 return ambient+electric+spill+sun*clamp(cloud)*shadowTransfer(sunVisibility,hardness)+key*clamp(flash)*shadowTransfer(keyVisibility,hardness);
}
export function halo(distance,belowRoof,sigma=1.1){return Math.exp(-.5*(Math.max(0,distance)/sigma)**2)*Math.exp(-Math.max(0,belowRoof)/2.8);}
export function parallaxPoint(point,viewRay,layerY){if(viewRay[1]<=.05||layerY<point[1])return null;const t=(layerY-point[1])/viewRay[1];return [point[0]+t*viewRay[0],point[2]+t*viewRay[2]];}
export function atlasUV(tile,u,v){const [x,y,w,h]=ATLAS.tiles[tile];return [(x+.5+clamp(u)*(w-1))/ATLAS.width,(y+.5+clamp(v)*(h-1))/ATLAS.height];}
// Explicit artistic cue, not a canonical occurrence.
export function theatreCue(elapsed,enabled=false,gentle=false){if(!enabled)return 0;return smooth(.2,.6,elapsed)*(1-smooth(1.1,1.85,elapsed))*(gentle?.18:1);}
