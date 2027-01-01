const shots=[
{file:'Screenshot_20270101-154619.png',title:'See your day',em:'at a glance.',desc:'Your schedule, activities and free time — all in one view.',label:'SCHEDULE / TODAY',kicker:'01 / YOUR DAY'},
{file:'Screenshot_20270101-154625.png',title:'Look ahead',em:'with clarity.',desc:'See the week ahead and how much time is still free.',label:'WEEK / OVERVIEW',kicker:'02 / PLAN AHEAD'},
{file:'Screenshot_20270101-154629.png',title:'Keep track',em:'of important dates.',desc:'Use the calendar to keep exams, assignments and events in view.',label:'CALENDAR / EXAMS',kicker:'03 / STAY AWARE'},
{file:'Screenshot_20270101-154642.png',title:'Bring classes',em:'into one plan.',desc:'Course representatives can share the class timetable.',label:'TOOLS / CLASS',kicker:'04 / CLASS TIMETABLE'},
{file:'Screenshot_20270101-154648.png',title:'Show up',em:'and track it.',desc:'Keep attendance records for your courses.',label:'TOOLS / ATTENDANCE',kicker:'05 / ATTENDANCE'},
{file:'Screenshot_20270101-154654.png',title:'Make time',em:'to focus.',desc:'Use the Focus timer to support your study sessions.',label:'TOOLS / FOCUS',kicker:'06 / FOCUS'},
{file:'Screenshot_20270101-154705.png',title:'Find time',em:'together.',desc:'Free Together helps friends find when everyone is free.',label:'TOOLS / FREE TOGETHER',kicker:'07 / FRIENDS'},
{file:'Screenshot_20270101-154927.png',title:'A look that feels',em:'like yours.',desc:'Switch between light and dark themes in Steadyday.',label:'SCHEDULE / DARK THEME',kicker:'08 / YOUR STYLE'},
{file:'Screenshot_20270101-154729.png',title:'Alarms that use',em:'your Clock app.',desc:'Steadyday hands alarm setup to your phone’s Clock app.',label:'SETTINGS / CLOCK',kicker:'09 / ALARMS'},
{file:'Screenshot_20270101-154619.png',title:'Your day,',em:'your way.',desc:'Keep your saved schedule available when you are offline.',label:'SCHEDULE / TODAY',kicker:'10 / READY WHEN YOU ARE'}
];
const $=s=>document.querySelector(s),img=$('#story-image'),frame=$('#screen-frame');let active=-1,trigger=null,showTimer=null;
function show(i){i=Math.max(0,Math.min(shots.length-1,i));if(i===active)return;active=i;const d=shots[i];clearTimeout(showTimer);frame.classList.add('changing');showTimer=setTimeout(()=>{img.src='./'+d.file;img.alt=d.title+' '+d.em;$('#story-title').innerHTML=d.title+'<br><em>'+d.em+'</em>';$('#story-desc').textContent=d.desc;$('#story-kicker').textContent=d.kicker;$('#side-index').textContent=d.label;$('#count').textContent=String(i+1).padStart(2,'0')+' / 10';$('#progress').style.width=((i+1)/10*100)+'%';frame.classList.remove('changing')},160)}
function initScroll(){if(!window.gsap||!window.ScrollTrigger||matchMedia('(prefers-reduced-motion: reduce)').matches){show(0);return}gsap.registerPlugin(ScrollTrigger);const track=$('.experience-track');trigger=ScrollTrigger.create({trigger:'.experience',start:'top top',end:()=>'+='+Math.max(1,track.offsetHeight-window.innerHeight),scrub:.35,invalidateOnRefresh:true,onUpdate:s=>show(Math.max(0,Math.min(9,Math.floor(s.progress*10)))),onLeaveBack:()=>show(0),onLeave:()=>show(9)})}
$('#year').textContent=new Date().getFullYear();show(0);initScroll();window.addEventListener('load',()=>window.ScrollTrigger?.refresh?.(),{once:true});window.addEventListener('pagehide',()=>trigger?.kill(),{once:true});

/* Keep the presentation clean: no text-selection cursor or browser context menu. */
document.addEventListener('contextmenu',event=>event.preventDefault());
document.addEventListener('copy',event=>event.preventDefault());

/* Accessible sidebar navigation: close on link, backdrop, Escape and after navigation. */
const menuButton=document.getElementById('menu-trigger');
const sidebar=document.getElementById('site-sidebar');
const sidebarScrim=document.getElementById('sidebar-scrim');
const closeButton=document.getElementById('sidebar-close');
function setSidebar(open){
  sidebar.classList.toggle('is-open',open);
  sidebar.setAttribute('aria-hidden',String(!open));
  sidebar.inert=!open;
  menuButton.setAttribute('aria-expanded',String(open));
  menuButton.setAttribute('aria-label',open?'Close navigation':'Open navigation');
  sidebarScrim.hidden=!open;
  document.body.classList.toggle('sidebar-open',open);
  if(open) closeButton.focus(); else menuButton.focus();
}
menuButton.addEventListener('click',()=>setSidebar(!sidebar.classList.contains('is-open')));
closeButton.addEventListener('click',()=>setSidebar(false));
sidebarScrim.addEventListener('click',()=>setSidebar(false));
sidebar.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>setSidebar(false)));
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&sidebar.classList.contains('is-open'))setSidebar(false)});
