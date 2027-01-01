import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
export const MODEL_URL='./assets/product.glb'; // Replace this file with your own model.
let renderer,scene,camera,product,mixer,pmrem,envTarget,disposed=false,canvas,baseCameraX=0,baseCameraY=0,pointerX=0,pointerY=0,clipActions=[];
function placeholder(){
 const g=new THREE.Group(),body=new THREE.Mesh(new THREE.BoxGeometry(2.05,4.25,.22),new THREE.MeshPhysicalMaterial({color:0x202923,metalness:.86,roughness:.2,clearcoat:1}));g.add(body);
 const screen=new THREE.Mesh(new THREE.PlaneGeometry(1.94,4.12),new THREE.MeshBasicMaterial({color:0xe9eee9}));screen.position.z=.119;g.add(screen);
 const ui=new THREE.Group();ui.position.z=.13;g.add(ui);
 const bar=(w,h,x,y,c)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,.008),new THREE.MeshBasicMaterial({color:c}));m.position.set(x,y,0);ui.add(m)};
 bar(.55,.05,-.45,1.65,0x17231b);bar(.12,.12,.75,1.65,0xe65b50);bar(1.55,.7,0,.92,0x17251c);bar(.48,.05,-.43,1.1,0x79c7a4);
 for(let i=0;i<4;i++){bar(1.55,.42,0,.2-i*.58,0xf5f7f3);bar(.06,.25,-.68,.2-i*.58,0x176b5b);bar(.62,.035,-.22,.26-i*.58,0x25342a);bar(.9,.025,-.08,.13-i*.58,0xa2aca3)}
 const notch=new THREE.Mesh(new THREE.BoxGeometry(.48,.07,.025),new THREE.MeshBasicMaterial({color:0x101713}));notch.position.set(0,1.96,.14);g.add(notch);return g;
}
function fit(root){const box=new THREE.Box3().setFromObject(root),size=box.getSize(new THREE.Vector3()),center=box.getCenter(new THREE.Vector3()),s=3.9/(Math.max(size.x,size.y,size.z)||1);root.scale.setScalar(s);root.position.set(-center.x*s,-center.y*s,-center.z*s)}
export async function createScene(target,onProgress=()=>{}){
 canvas=target;scene=new THREE.Scene();scene.fog=new THREE.FogExp2(0x080d0a,.035);camera=new THREE.PerspectiveCamera(32,1,.1,100);camera.position.set(0,.05,8.3);
 renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:innerWidth>700,powerPreference:'high-performance'});renderer.setPixelRatio(Math.min(devicePixelRatio||1,innerWidth<700?1.15:1.5));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;
 scene.add(new THREE.HemisphereLight(0xdcebe0,0x1b241e,2));const key=new THREE.DirectionalLight(0xffffff,4);key.position.set(4,6,7);scene.add(key);const rim=new THREE.PointLight(0x78cba3,20,18);rim.position.set(-4,1,2);scene.add(rim);
 pmrem=new THREE.PMREMGenerator(renderer);envTarget=pmrem.fromScene(new RoomEnvironment(),.04);scene.environment=envTarget.texture;
 const ring=new THREE.Mesh(new THREE.TorusGeometry(2.45,.008,5,128),new THREE.MeshBasicMaterial({color:0x638a70,transparent:true,opacity:.55}));ring.rotation.x=1.22;ring.position.z=-.8;scene.add(ring);
 product=new THREE.Group();scene.add(product);
 try{const gltf=await new GLTFLoader().loadAsync(MODEL_URL,e=>{if(e.total)onProgress(e.loaded/e.total)});if(disposed)return{model:'cancelled',duration:0};fit(gltf.scene);product.add(gltf.scene);let duration=0;if(gltf.animations.length){mixer=new THREE.AnimationMixer(gltf.scene);clipActions=gltf.animations.map(clip=>{const action=mixer.clipAction(clip);action.play();action.paused=true;return action});duration=Math.max(...gltf.animations.map(c=>c.duration))}resize();render();return{model:'glb',duration,clips:gltf.animations.length}}
 catch(error){console.info('GLB unavailable; using procedural placeholder.',error?.message||error);product.add(placeholder());onProgress(1);resize();render();return{model:'placeholder',duration:0,clips:0}}
}
export function resize(){if(!renderer||!camera)return;const w=Math.max(1,canvas.clientWidth),h=Math.max(1,canvas.clientHeight);renderer.setPixelRatio(Math.min(devicePixelRatio||1,innerWidth<700?1.15:1.5));renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}
export function setPointer(x,y){pointerX=x;pointerY=y}\nexport function applyPose(p){if(!product||!camera)return;product.position.set(p.x,p.y,p.z);product.rotation.set(p.rx+pointerY*.025,p.ry+pointerX*.035,p.rz);product.scale.setScalar(p.scale);camera.position.set(p.cx+pointerX*.12,p.cy-pointerY*.08,p.cz);camera.lookAt(p.tx,p.ty,p.tz);camera.fov=p.fov;camera.updateProjectionMatrix();if(mixer&&p.clipDuration>0){mixer.setTime(p.progress*p.clipDuration)}render()}
export function render(){if(renderer&&!disposed)renderer.render(scene,camera)}
export function destroy(){disposed=true;envTarget?.dispose();pmrem?.dispose();scene?.traverse(o=>{o.geometry?.dispose();if(o.material)for(const m of(Array.isArray(o.material)?o.material:[o.material])){for(const v of Object.values(m))if(v?.isTexture)v.dispose();m.dispose()}});renderer?.dispose();renderer?.forceContextLoss()}
