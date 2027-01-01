import{createScene,applyPose,resize,destroy}from'./scene.js';import{createScrollExperience}from'./scroll.js';
const $=s=>document.querySelector(s),loader=$('#loader'),pct=$('#loadpct'),bar=$('#loadbar'),msg=$('#loadmsg');let dispose=()=>{};
function progress(v){const n=Math.round(Math.max(0,Math.min(1,v))*100);pct.textContent=String(n).padStart(2,'0')+'%';bar.style.width=n+'%'}
function reveal(){progress(1);msg.textContent='Experience ready';setTimeout(()=>loader.classList.add('done'),250)}
async function start(){try{progress(.05);const info=await createScene($('#product'),p=>progress(.08+p*.8));progress(.94);dispose=createScrollExperience({sceneInfo:info,applyPose});reveal()}catch(e){console.error('3D scene unavailable; keeping the page readable.',e);reveal()}}
const menu=$('#menu'),mobile=$('#mobile');menu?.addEventListener('click',()=>{const open=mobile.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});mobile?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{mobile.classList.remove('open');menu.setAttribute('aria-expanded','false')}));
$('#year').textContent=new Date().getFullYear();let timer;window.addEventListener('resize',()=>{clearTimeout(timer);timer=setTimeout(()=>{resize();window.ScrollTrigger?.refresh()},130)},{passive:true});window.addEventListener('pagehide',()=>{dispose();destroy()},{once:true});start();
