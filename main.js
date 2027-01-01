let THREE;
let renderer, scene, camera, phone, frameId = 0;
let pageVisible = !document.hidden;
let heroVisible = true;
let destroyed = false;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const pointer = { x: 0, y: 0 };
const scrollState = { progress: 0 };
const canvas = document.querySelector('#hero-canvas');
const heroVisual = canvas?.closest('.hero-visual');

function panel(w,h,x,y,material,r=.07) {
  const shape = new THREE.Shape().moveTo(-w/2+r,-h/2).lineTo(w/2-r,-h/2).quadraticCurveTo(w/2,-h/2,w/2,-h/2+r).lineTo(w/2,h/2-r).quadraticCurveTo(w/2,h/2,w/2-r,h/2).lineTo(-w/2+r,h/2).quadraticCurveTo(-w/2,h/2,-w/2,h/2-r).lineTo(-w/2,-h/2+r).quadraticCurveTo(-w/2,-h/2,-w/2+r,-h/2);
  return new THREE.Mesh(new THREE.ShapeGeometry(shape), material);
}

function makePhone() {
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(34, 1, .1, 100);
  camera.position.set(0, 0, 8.7);
  renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: 'low-power', stencil: false, depth: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 700 ? 1 : 1.35));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;

  scene.add(new THREE.HemisphereLight(0xf3f7f3, 0x59665d, 2.1));
  const key = new THREE.DirectionalLight(0xffffff, 3.1); key.position.set(4, 6, 7); scene.add(key);
  const rim = new THREE.PointLight(0x70b99b, 16, 12); rim.position.set(-4, 1, 3); scene.add(rim);

  phone = new THREE.Group(); scene.add(phone);
  const body = new THREE.Mesh(new THREE.BoxGeometry(2.25, 4.55, .22), new THREE.MeshPhysicalMaterial({ color: 0x202522, metalness: .82, roughness: .24, clearcoat: .9, clearcoatRoughness: .16 }));
  phone.add(body);
  const rimFrame = new THREE.Mesh(new THREE.BoxGeometry(2.19, 4.49, .045), new THREE.MeshBasicMaterial({ color: 0x9ba69e }));
  rimFrame.position.z = .13; phone.add(rimFrame);
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(2.08, 4.36), new THREE.MeshBasicMaterial({ color: 0xf0f3ef }));
  screen.position.z = .16; phone.add(screen);

  const screenGroup = new THREE.Group(); screenGroup.position.z = .18; phone.add(screenGroup);
  const dark = new THREE.MeshBasicMaterial({ color: 0x171d19 });
  const muted = new THREE.MeshBasicMaterial({ color: 0x87918a });
  const green = new THREE.MeshBasicMaterial({ color: 0x176b5b });
  const red = new THREE.MeshBasicMaterial({ color: 0xe0443d });
  screenGroup.add(panel(1.72,.055,0,1.75,dark));
  screenGroup.add(panel(.72,.045,-.5,1.52,muted));
  screenGroup.add(panel(.12,.12,.76,1.52,red,.04));
  screenGroup.add(panel(1.75,.76,0,.82,dark,.11));
  screenGroup.add(panel(.48,.05,-.52,1.02,green));
  screenGroup.add(panel(1.12,.04,-.18,.81,new THREE.MeshBasicMaterial({color:0xb8c3bb})));
  screenGroup.add(panel(.8,.04,-.34,.65,muted));
  for(let i=0;i<3;i++) {
    screenGroup.add(panel(1.72,.39,0,.12-i*.55,new THREE.MeshBasicMaterial({color:i===0?0xdce5de:0xf7f9f6}),.07));
    screenGroup.add(panel(.07,.24,-.75,.12-i*.55,green,.03));
    screenGroup.add(panel(.65,.045,-.25,.18-i*.55,dark));
    screenGroup.add(panel(.9,.035,-.12,.05-i*.55,muted));
  }
  const notch = new THREE.Mesh(new THREE.BoxGeometry(.55,.08,.025), new THREE.MeshBasicMaterial({color:0x171d19}));
  notch.position.set(0,2.08,.19); phone.add(notch);
  const speaker = new THREE.Mesh(new THREE.BoxGeometry(.2,.018,.01),new THREE.MeshBasicMaterial({color:0x7b847d}));
  speaker.position.set(0,2.025,.195);phone.add(speaker);

  // Restrained technical orbit: fine rings, not a competing particle show.
  const ring = new THREE.Mesh(new THREE.TorusGeometry(2.8,.006,5,96),new THREE.MeshBasicMaterial({color:0x7e9b8a,transparent:true,opacity:.55}));
  ring.rotation.set(1.1,.2,.4); ring.position.z=-1; scene.add(ring);
  for(let i=0;i<16;i++) {
    const dot=new THREE.Mesh(new THREE.SphereGeometry(.018,5,5),new THREE.MeshBasicMaterial({color:i===3?0xe0443d:0x718c7b,transparent:true,opacity:.75}));
    const a=i/16*Math.PI*2;dot.position.set(Math.cos(a)*3.25,Math.sin(a)*2.65,-.4);scene.add(dot);
  }
  resize();
}

function resize() {
  if(!renderer||!canvas||!camera)return;
  const rect=canvas.getBoundingClientRect(),w=Math.max(1,rect.width),h=Math.max(1,rect.height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,window.innerWidth<700?1:1.35));
  renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();
  if(reducedMotion.matches) draw();
}
function draw() {
  if(!renderer||!scene||!camera||!phone)return;
  if(!reducedMotion.matches) {
    phone.rotation.y+=(pointer.x*.2+scrollState.progress*.48-phone.rotation.y)*.045;
    phone.rotation.x+=(-pointer.y*.1+Math.sin(scrollState.progress*3)*.06-phone.rotation.x)*.045;
    phone.position.y=Math.sin(performance.now()*.0005)*.055-scrollState.progress*.16;
    phone.rotation.z=Math.sin(scrollState.progress*2)*.045;
  }
  renderer.render(scene,camera);
}
function animate() {
  if(!pageVisible||!heroVisible||reducedMotion.matches||!renderer||destroyed)return;
  draw();frameId=requestAnimationFrame(animate);
}
function start() {
  if(frameId||!renderer||!pageVisible||!heroVisible||reducedMotion.matches||destroyed)return;
  frameId=requestAnimationFrame(animate);
}
function stop() { if(frameId){cancelAnimationFrame(frameId);frameId=0;} }
function fallback(error) {
  console.warn('3D scene unavailable; keeping the page fully usable.',error);
  stop();if(renderer){renderer.dispose();renderer=null;}
  if(canvas)canvas.style.display='none';
  heroVisual?.classList.add('webgl-fallback');
}

async function init3D() {
  if(!canvas||destroyed)return;
  try {
    THREE = await import('three');
    if(destroyed)return;
    makePhone();
    if(reducedMotion.matches)draw();else start();
    if('IntersectionObserver' in window) {
      const observer=new IntersectionObserver(entries=>{
        heroVisible=entries[0].isIntersecting;
        if(heroVisible)start();else stop();
      },{threshold:.02});
      observer.observe(canvas.closest('.hero')||canvas);
      window.addEventListener('pagehide',()=>observer.disconnect(),{once:true});
    }
    document.addEventListener('visibilitychange',()=>{pageVisible=!document.hidden;if(pageVisible)start();else stop();});
    window.addEventListener('resize',resize,{passive:true});
    reducedMotion.addEventListener?.('change',()=>{stop();if(reducedMotion.matches)draw();else start();});
    if(matchMedia('(pointer:fine)').matches) {
      window.addEventListener('pointermove',e=>{pointer.x=(e.clientX/innerWidth-.5)*2;pointer.y=(e.clientY/innerHeight-.5)*2;},{passive:true});
    }
    canvas.addEventListener('webglcontextlost',event=>{event.preventDefault();stop();},{passive:false});
    canvas.addEventListener('webglcontextrestored',()=>{resize();start();});
  } catch(error) { fallback(error); }
}

// Load the 3D engine when the browser is idle, so text and navigation win first paint.
if('requestIdleCallback' in window) requestIdleCallback(()=>init3D(),{timeout:1800});
else window.addEventListener('load',()=>setTimeout(init3D,120),{once:true});

if(window.gsap&&window.ScrollTrigger&&!reducedMotion.matches) {
  const gsap=window.gsap,ScrollTrigger=window.ScrollTrigger;
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.create({trigger:'.hero',start:'top top',end:'bottom top',onUpdate:self=>{scrollState.progress=self.progress;}});
  gsap.utils.toArray('.section-kicker,.feature-card,.screen-card,.together-copy,.offline-copy').forEach(el=>{
    gsap.fromTo(el,{y:22,opacity:0},{y:0,opacity:1,duration:.7,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 88%',once:true}});
  });
  gsap.to('.hero-copy',{y:-28,opacity:.78,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
  gsap.to('.hero-visual',{y:42,rotate:1.5,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
  gsap.to('.offline-ring',{rotation:75,ease:'none',scrollTrigger:{trigger:'.offline',start:'top bottom',end:'bottom top',scrub:true}});
  gsap.to('.download-orb',{scale:1.2,rotation:28,ease:'none',scrollTrigger:{trigger:'.download',start:'top bottom',end:'bottom top',scrub:true}});
}

const gallery=document.querySelector('#gallery');
document.querySelector('#gallery-prev')?.addEventListener('click',()=>gallery.scrollBy({left:-300,behavior:reducedMotion.matches?'auto':'smooth'}));
document.querySelector('#gallery-next')?.addEventListener('click',()=>gallery.scrollBy({left:300,behavior:reducedMotion.matches?'auto':'smooth'}));
const year=document.querySelector('#year');if(year)year.textContent=new Date().getFullYear();
window.addEventListener('pagehide',()=>{destroyed=true;stop();if(renderer){renderer.dispose();renderer=null;}},{once:true});
