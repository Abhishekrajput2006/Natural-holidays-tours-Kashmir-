
const WHATSAPP='917889863034';
const header=document.querySelector('.site-header');
window.addEventListener('scroll',()=>{if(header)header.classList.toggle('scrolled',window.scrollY>30)});
const toggle=document.querySelector('.menu-toggle'), links=document.querySelector('.nav-links');
if(toggle&&links)toggle.addEventListener('click',()=>links.classList.toggle('show'));
document.querySelectorAll('.faq-q').forEach(q=>q.addEventListener('click',()=>q.parentElement.classList.toggle('open')));
document.querySelectorAll('.enquiry-form').forEach(form=>form.addEventListener('submit',e=>{
 e.preventDefault(); if(!form.reportValidity())return;
 const data=new FormData(form); const rows=[];
 for(const [key,val] of data.entries()) if(String(val).trim()) rows.push(`${key}: ${val}`);
 const msg=`Hello Natural Holidays Tours Kashmir!%0A%0AI would like to enquire about a Kashmir tour.%0A%0A${encodeURIComponent(rows.join('\n'))}%0A%0APlease share package details and pricing.`;
 window.open(`https://wa.me/${WHATSAPP}?text=${msg}`,'_blank','noopener');
 const note=form.querySelector('.form-note');if(note)note.textContent='Your enquiry is ready in WhatsApp. Please press Send to share it with our team.';
}));

// Accessible navigation and subtle reveal-on-scroll motion.
if(toggle){
 toggle.setAttribute('aria-expanded','false');
 toggle.addEventListener('click',()=>toggle.setAttribute('aria-expanded',String(links?.classList.contains('show'))));
}
document.querySelectorAll('.nav-links a').forEach(link=>{
 if(link.href===window.location.href)link.setAttribute('aria-current','page');
});

// ---------- Hero slider ----------
(function(){
 const hero=document.querySelector('.hero-slider'); if(!hero)return;
 const slides=[...hero.querySelectorAll('.slide')], dots=[...hero.querySelectorAll('.hero-dots button')];
 const cap=document.getElementById('heroCap'), sub=document.getElementById('heroSub'), capBox=hero.querySelector('.hero-caption');
 const DUR=4500; // ms per slide; slider always auto-plays
 hero.style.setProperty('--dur',DUR+'ms');
 let i=0,timer=null,first=true;
 function show(n,dir){
  dir=dir||1;
  const old=slides[i];
  i=(n+slides.length)%slides.length;
  const nw=slides[i];
  if(first||nw===old){
   slides.forEach((s,k)=>s.classList.toggle('is-active',k===i));
   first=false;
  }else{
   slides.forEach(s=>s.classList.remove('is-prev','to-right','from-left'));
   nw.classList.add('no-t'); nw.classList.remove('is-active'); nw.classList.toggle('from-left',dir<0);
   void nw.offsetWidth; nw.classList.remove('no-t');
   old.classList.remove('is-active'); old.classList.add('is-prev'); old.classList.toggle('to-right',dir<0);
   nw.classList.add('is-active');
  }
  dots.forEach((d,k)=>{d.classList.remove('is-active');if(k===i){void d.offsetWidth;d.classList.add('is-active');}});
  if(cap)cap.textContent=nw.dataset.caption; if(sub)sub.textContent=nw.dataset.sub;
  if(capBox){capBox.classList.remove('cap-in');void capBox.offsetWidth;capBox.classList.add('cap-in');}
  restart();
 }
 function restart(){clearTimeout(timer); timer=setTimeout(()=>show(i+1,1),DUR);}
 document.getElementById('heroNext').addEventListener('click',()=>show(i+1,1));
 document.getElementById('heroPrev').addEventListener('click',()=>show(i-1,-1));
 dots.forEach((d,k)=>d.addEventListener('click',()=>show(k,k<i?-1:1)));
 let x0=null;
 hero.addEventListener('touchstart',e=>{x0=e.touches[0].clientX;},{passive:true});
 hero.addEventListener('touchend',e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>45)show(i+(dx<0?1:-1),dx<0?1:-1);x0=null;});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)clearTimeout(timer);else restart();});
 hero.addEventListener('keydown',e=>{if(e.key==='ArrowRight')show(i+1,1);if(e.key==='ArrowLeft')show(i-1,-1);});
 show(0);
})();

// ---------- Expanding panels ----------
document.querySelectorAll('.panels').forEach(box=>{
 const ps=[...box.querySelectorAll('.panel')];
 const open=p=>ps.forEach(q=>{const on=q===p;q.classList.toggle('is-open',on);q.setAttribute('aria-expanded',on);});
 ps.forEach(p=>{p.addEventListener('click',()=>open(p));p.addEventListener('mouseenter',()=>{if(window.matchMedia('(hover:hover) and (min-width:641px)').matches)open(p);});});
});

// ---------- Season tabs ----------
(function(){
 const tabs=[...document.querySelectorAll('.season-tab')]; if(!tabs.length)return;
 const imgs=[...document.querySelectorAll('.season-view img')], notes=[...document.querySelectorAll('.season-note')];
 function pick(n){
  tabs.forEach((t,k)=>t.classList.toggle('is-active',k===n));
  imgs.forEach((m,k)=>m.classList.toggle('is-active',k===n));
  notes.forEach((m,k)=>m.hidden=k!==n);
 }
 tabs.forEach((t,k)=>{t.addEventListener('click',()=>pick(k));t.addEventListener('mouseenter',()=>{if(window.matchMedia('(hover:hover)').matches)pick(k);});});
 pick(0);
})();


// ---------- Active link on bottom dock ----------
(function(){
 const here=(location.pathname.split('/').pop()||'index.html');
 document.querySelectorAll('.mobile-dock a').forEach(a=>{if(a.getAttribute('href')===here)a.setAttribute('aria-current','page');});
 document.querySelectorAll('.nav-links a').forEach(a=>{if(a.getAttribute('href')===here)a.setAttribute('aria-current','page');});
})();

// ---------- Scroll animations: content flies in from left or right ----------
(function(){
 if(!('IntersectionObserver' in window)||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const SEL=['.about2-media','.about2>div:last-child','.dest-head','.bento a','.pk-head','.pk-row','.pk-note','.beyond-head','.panels','.seasons>div','.plan-img','.plan-grid>div:last-child','.heritage-head','.strip figure','.stories>div','.faq-wrap>div','.closing .container',
  '.sec-head','.split-media','.split>div:not(.split-media)','.card3','.ribbon-grid>div','.mosaic figure','.qband .container','.places>div','.route-card','.table-wrap','.reach a','.hsteps li','.checks',
  '.about-grid>*','.feature','.package-card','.photo-card','.contact-card','.form-card','.review-banner','.faq-list','.section-head','.number-tile','.tip-card','.quote','.contact-grid>*'].join(',');
 const all=[...document.querySelectorAll(SEL)].filter(e=>!e.closest('.hero-slider')&&!e.closest('.page-hero')&&!e.closest('.site-footer')&&!e.closest('header'));
 // drop elements that sit inside another animated element
 const set=new Set(all);
 const els=all.filter(e=>{let p=e.parentElement;while(p){if(set.has(p))return false;p=p.parentElement;}return true;});
 document.documentElement.classList.add('anim-ready');
 const W=window.innerWidth, narrow=W<700; let flip=0;
 const seen=new Map();
 els.forEach(e=>{
  const r=e.getBoundingClientRect(), cx=r.left+r.width/2, ratio=cx/W;
  let dir;
  if(narrow){dir=(flip++%2)?'right':'left';}
  else if(r.width>W*.72){dir='up';}
  else dir=ratio<.46?'left':ratio>.54?'right':'up';
  e.dataset.a=dir;
  const n=(seen.get(e.parentElement)||0);seen.set(e.parentElement,n+1);
  e.style.setProperty('--d',Math.min(n,5)*90+'ms');
 });
 const io=new IntersectionObserver(es=>es.forEach(en=>{
  if(!en.isIntersecting)return;
  const t=en.target;t.classList.add('is-in');io.unobserve(t);
  setTimeout(()=>{t.removeAttribute('data-a');t.classList.remove('is-in');t.style.removeProperty('--d');},1700);
 }),{threshold:.12,rootMargin:'0px 0px -40px 0px'});
 els.forEach(e=>io.observe(e));
})();


// ---------- Notch position for mobile dock ----------
(function(){
 const dock=document.querySelector('.mobile-dock'); if(!dock)return;
 function place(){
  const a=dock.querySelector('a[aria-current="page"]'); if(!a)return;
  const d=dock.getBoundingClientRect(), r=a.getBoundingClientRect();
  dock.style.setProperty('--nx',(r.left-d.left+r.width/2)+'px');
 }
 place(); window.addEventListener('resize',place); window.addEventListener('load',place);
})();
