// Edit at values for scroll timing and pose values for camera/product motion.
export const KEYFRAMES=[
{at:0,x:1.05,y:0,z:0,rx:-.06,ry:-.24,rz:-.05,scale:.88,cx:0,cy:.05,cz:8.3,tx:0,ty:0,tz:0,fov:32},
{at:.2,x:.72,y:.02,z:0,rx:.02,ry:.72,rz:.02,scale:.98,cx:.2,cy:.12,cz:7.1,tx:0,ty:0,tz:0,fov:30},
{at:.4,x:-.72,y:-.02,z:0,rx:.04,ry:2.05,rz:-.04,scale:1.08,cx:-.25,cy:.12,cz:6.25,tx:0,ty:0,tz:0,fov:28},
{at:.6,x:-.8,y:.08,z:-.1,rx:-.1,ry:3.75,rz:.06,scale:1.12,cx:-.4,cy:.25,cz:6.8,tx:0,ty:0,tz:0,fov:29},
{at:.8,x:.35,y:-.02,z:0,rx:.08,ry:5.25,rz:-.06,scale:1.02,cx:.35,cy:-.05,cz:7.2,tx:0,ty:0,tz:0,fov:31},
{at:1,x:0,y:0,z:0,rx:0,ry:Math.PI*2,rz:0,scale:.82,cx:0,cy:.05,cz:9.1,tx:0,ty:0,tz:0,fov:34}
];
const fields=['x','y','z','rx','ry','rz','scale','cx','cy','cz','tx','ty','tz','fov'],ease=t=>t*t*(3-2*t);
export function poseAt(progress){const p=Math.max(0,Math.min(1,progress));let i=0;while(i<KEYFRAMES.length-2&&p>KEYFRAMES[i+1].at)i++;const a=KEYFRAMES[i],b=KEYFRAMES[i+1],t=ease((p-a.at)/(b.at-a.at)),pose={progress:p};for(const f of fields)pose[f]=a[f]+(b[f]-a[f])*t;return pose}
export function attachClipInfo(pose,info){return{...pose,clipDuration:info?.duration||0}}
