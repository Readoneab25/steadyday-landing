import * as THREE from 'three';

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const canvas = document.querySelector('#hero-canvas');
let renderer, scene, camera, phone, frameId = 0;
let pageVisible = !document.hidden;
let heroVisible = true;
const pointer = { x: 0, y: 0 };
const scrollState = { progress: 0 };

function makePhone() {
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
  camera.position.set(0, 0, 8.7);
  renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 700 ? 1.15 : 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  scene.add(new THREE.HemisphereLight(0xc9f6d9, 0x163b2c, 2.2));
  const key = new THREE.DirectionalLight(0xffffff, 3.4); key.position.set(4, 6, 7); scene.add(key);
  const rim = new THREE.PointLight(0x7de5a5, 24, 12); rim.position.set(-4, 1, 3); scene.add(rim);

  phone = new THREE.Group(); scene.add(phone);
  const body = new THREE.Mesh(new THREE.BoxGeometry(2.25, 4.55, .22), new THREE.MeshPhysicalMaterial({ color: 0x132c22, metalness: .65, roughness: .28, clearcoat: .7, clearcoatRoughness: .2 }));
  phone.add(body);
  const edge = new THREE.Mesh(new THREE.BoxGeometry(2.18, 4.48, .045), new THREE.MeshBasicMaterial({ color: 0x9ed9ae }));
  edge.position.z = .13; phone.add(edge);
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(2.08, 4.36), new THREE.MeshBasicMaterial({ color: 0xe7f1e8 }));
  screen.position.z = .16; phone.add(screen);
  const screenGroup = new THREE.Group(); screenGroup.position.z = .18; phone.add(screenGroup);
  const dark = new THREE.MeshBasicMaterial({ color: 0x163b2b });
  const muted = new THREE.MeshBasicMaterial({ color: 0x769582 });
  const green = new THREE.MeshBasicMaterial({ color: 0x83c99a });
  function panel(w,h,x,y,material,r=.07) {
    const shape = new THREE.Shape().moveTo(-w/2+r,-h/2).lineTo(w/2-r,-h/2).quadraticCurveTo(w/2,-h/2,w/2,-h/2+r).lineTo(w/2,h/2-r).quadraticCurveTo(w/2,h/2,w/2-r,h/2).lineTo(-w/2+r,h/2).quadraticCurveTo(-w/2,h/2,-w/2,h/2-r).lineTo(-w/2,-h/2+r).quadraticCurveTo(-w/2,-h/2,-w/2+r,-h/2);
    const mesh = new THREE.Mesh(new THREE.ShapeGeometry(shape), material);
    mesh.position.set(x,y,0); screenGroup.add(mesh);
  }
  panel(1.72,.06,0,1.75,dark); panel(.76,.055,-.48,1.52,muted);
  panel(1.75,.76,0,.82,dark,.11); panel(.54,.055,-.48,1.02,green); panel(1.15,.045,-.22,.81,new THREE.MeshBasicMaterial({color:0x9db5a4})); panel(.8,.045,-.39,.65,muted);
  for(let i=0;i<3;i++){panel(1.72,.39,0,.12-i*.55,new THREE.MeshBasicMaterial({color:i===0?0xd4e7d7:0xf7faf6}),.08);panel(.07,.24,-.75,.12-i*.55,green,.03);panel(.65,.045,-.25,.18-i*.55,dark);panel(.9,.035,-.12,.05-i*.55,muted);}
  const notch = new THREE.Mesh(new THREE.BoxGeometry(.55,.08,.025), new THREE.MeshBasicMaterial({color:0x18392b})); notch.position.set(0,2.08,.19); phone.add(notch);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(2.8,.008,6,80),new THREE.MeshBasicMaterial({color:0x7bc996,transparent:true,opacity:.5}));
  ring.rotation.set(1.1,.2,.4); ring.position.z=-1; scene.add(ring);
  for(let i=0;i<12;i++){const dot=new THREE.Mesh(new THREE.SphereGeometry(.025,6,6),new THREE.MeshBasicMaterial({color:0xa6e9b8,transparent:true,opacity:.7}));const a=i/12*Math.PI*2;dot.position.set(Math.cos(a)*3.3,Math.sin(a)*2.7,-.4);scene.add(dot);}
  resize();
}

function resize(){
  if(!renderer||!canvas)return;
  const rect=canvas.getBoundingClientRect(),w=Math.max(1,rect.width),h=Math.max(1,rect.height);
  renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();
}
function draw(){
  if(!renderer||!scene||!camera)return;
  if(!reducedMotion){
    phone.rotation.y+=(pointer.x*.24+scrollState.progress*.42-phone.rotation.y)*.035;
    phone.rotation.x+=(-pointer.y*.13+Math.sin(scrollState.progress*3)*.08-phone.rotation.x)*.035;
    phone.position.y=Math.sin(performance.now()*.00055)*.07-scrollState.progress*.18;
    phone.rotation.z=Math.sin(scrollState.progress*2)*.06;
  }
  renderer.render(scene,camera);
}
function animate(){
  if(!pageVisible||!heroVisible||reducedMotion||!renderer)return;
  draw();frameId=requestAnimationFrame(animate);
}
function start(){if(frameId||!renderer||!pageVisible||!heroVisible||reducedMotion)return;frameId=requestAnimationFrame(animate);}
function stop(){if(frameId){cancelAnimationFrame(frameId);frameId=0;}}

if(canvas){
  try{
    makePhone();
    if(reducedMotion) draw(); else start();
    const hero=canvas.closest('.hero');
    if('IntersectionObserver' in window && hero){
      const observer=new IntersectionObserver(entries=>{heroVisible=entries[0].isIntersecting;if(heroVisible)start();else stop();},{threshold:0.02});
      observer.observe(hero);
    }
    document.addEventListener('visibilitychange',()=>{pageVisible=!document.hidden;if(pageVisible)start();else stop();});
    window.addEventListener('resize',resize,{passive:true});
    if(!reducedMotion && matchMedia('(pointer:fine)').matches){
      window.addEventListener('pointermove',e=>{pointer.x=(e.clientX/innerWidth-.5)*2;pointer.y=(e.clientY/innerHeight-.5)*2;},{passive:true});
    }
    canvas.addEventListener('webglcontextlost',event=>{event.preventDefault();stop();},{passive:false});
    canvas.addEventListener('webglcontextrestored',()=>{resize();start();});
  }catch(error){
    console.warn('3D scene unavailable; the page remains usable.',error);
    stop();if(renderer){renderer.dispose();renderer=null;}
    canvas.style.display='none';
    canvas.parentElement?.classList.add('webgl-fallback');
  }
}

if(window.gsap && window.ScrollTrigger && !reducedMotion){
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.create({trigger:'.hero',start:'top top',end:'bottom top',onUpdate:self=>{scrollState.progress=self.progress;}});
  gsap.utils.toArray('.section-kicker,.feature-card,.screen-card,.together-copy,.offline-copy').forEach(el=>{
    gsap.fromTo(el,{y:24,opacity:0},{y:0,opacity:1,duration:.75,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 88%',once:true}});
  });
  gsap.to('.hero-copy',{y:-35,opacity:.72,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
  gsap.to('.hero-visual',{y:55,rotate:2,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
  gsap.to('.offline-ring',{rotation:90,ease:'none',scrollTrigger:{trigger:'.offline',start:'top bottom',end:'bottom top',scrub:true}});
  gsap.to('.download-orb',{scale:1.3,rotation:35,ease:'none',scrollTrigger:{trigger:'.download',start:'top bottom',end:'bottom top',scrub:true}});
}
const gallery=document.querySelector('#gallery');
document.querySelector('#gallery-prev')?.addEventListener('click',()=>gallery.scrollBy({left:-300,behavior:reducedMotion?'auto':'smooth'}));
document.querySelector('#gallery-next')?.addEventListener('click',()=>gallery.scrollBy({left:300,behavior:reducedMotion?'auto':'smooth'}));
const year=document.querySelector('#year');if(year)year.textContent=new Date().getFullYear();
window.addEventListener('pagehide',()=>{stop();if(renderer){renderer.dispose();renderer=null;}},{once:true});
