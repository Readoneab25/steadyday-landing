import{poseAt,attachClipInfo}from'./animation.js';
export function createScrollExperience({sceneInfo,applyPose}){
 const gsap=window.gsap,ST=window.ScrollTrigger;if(!gsap||!ST){applyPose(attachClipInfo(poseAt(0),sceneInfo));return()=>{}}
 gsap.registerPlugin(ST);const panels=[...document.querySelectorAll('[data-story]')],bar=document.querySelector('#progress'),label=document.querySelector('#stage-number');
 const timeline=gsap.timeline({scrollTrigger:{trigger:'.journey',start:'top top',end:'bottom bottom',scrub:1,pin:'#stage',pinSpacing:false,anticipatePin:1,invalidateOnRefresh:true,onUpdate:self=>{const p=self.progress;applyPose(attachClipInfo(poseAt(p),sceneInfo));if(bar)bar.style.width=p*100+'%';const n=Math.min(4,Math.floor(p*5));if(label)label.textContent=String(n+1).padStart(2,'0')+' — 05';panels.forEach((el,i)=>el.classList.toggle('active',i===n))}}});
 timeline.to({}, {duration:1,ease:'none'});applyPose(attachClipInfo(poseAt(0),sceneInfo));const refresh=()=>ST.refresh();window.addEventListener('load',refresh,{once:true});return()=>{timeline.scrollTrigger?.kill();timeline.kill();window.removeEventListener('load',refresh)}
}
