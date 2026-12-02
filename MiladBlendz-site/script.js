(()=>{
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
$('#yr').textContent=new Date().getFullYear();

// Calendly popup; plain link is the fallback if the widget is blocked
document.addEventListener('click',e=>{
 const a=e.target.closest('[data-book]');
 if(a&&window.Calendly){e.preventDefault();Calendly.initPopupWidget({url:a.href})}
});

// Split text
$$('[data-split]').forEach(e=>{e.innerHTML=[...e.textContent].map(c=>`<span class="ch">${c}</span>`).join('')});
$$('[data-words]').forEach(e=>{e.innerHTML=e.textContent.trim().split(/\s+/).map(w=>`<span class="w">${w}</span>`).join(' ')});

// Nav + mobile bar state
const nav=$('nav'),bar=$('.bar');
const onScroll=()=>{const y=scrollY;nav.classList.toggle('on',y>40);bar.classList.toggle('on',y>innerHeight*.6)};
addEventListener('scroll',onScroll,{passive:true});onScroll();

// Videos play only while visible; tap toggles
const io=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;(e.isIntersecting&&!RM)?v.play().catch(()=>{}):v.pause()}),{threshold:.6});
$$('.v video').forEach(v=>{const box=v.parentElement;io.observe(v);
 box.addEventListener('click',()=>v.paused?v.play():v.pause());
 v.addEventListener('play',()=>box.classList.remove('paused'));
 v.addEventListener('pause',()=>box.classList.add('paused'));});

// Map loads only after a click (privacy: no Google request before consent)
$('#loadmap').addEventListener('click',e=>{
 const f=document.createElement('iframe');
 f.title='MiladBlendz kartalla';f.loading='lazy';f.referrerPolicy='no-referrer';
 f.src='https://www.google.com/maps?q=MiladBlendz+Paksalonkatu+7&output=embed';
 e.currentTarget.replaceWith(f);
});

// GSAP
const boot=()=>{
 if(!window.gsap||!window.ScrollTrigger||RM)return;
 gsap.registerPlugin(ScrollTrigger);
 const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;

 // Hero intro: one orchestrated moment
 gsap.timeline({defaults:{ease:'power4.out'}})
  .from('.hero-bg',{scale:1.25,opacity:0,duration:1.8},0)
  .from('.ch',{yPercent:115,rotate:4,duration:1.1,stagger:.05},.2)
  .from('.tag',{opacity:0,y:18,duration:.9},.9)
  .from('.cta .btn',{opacity:0,y:24,duration:.8,stagger:.12},1.05)
  .from('.ghost',{opacity:0,scale:.9,duration:2},0);

 // Hero parallax
 const hs={trigger:'.hero',start:'top top',end:'bottom top',scrub:true};
 gsap.to('.hero-bg',{yPercent:18,ease:'none',scrollTrigger:hs});
 gsap.to('.ghost',{yPercent:-12,scale:1.12,ease:'none',scrollTrigger:hs});
 gsap.to('.hero-in',{yPercent:-14,opacity:.2,ease:'none',scrollTrigger:hs});
 gsap.to('.scroll',{opacity:0,scrollTrigger:{trigger:'.hero',start:'top top',end:'+=160',scrub:true}});

 // Progress bar
 gsap.to('.prog',{scaleX:1,ease:'none',scrollTrigger:{trigger:document.body,start:'top top',end:'bottom bottom',scrub:.3}});

 // Marquee reacts to scroll speed and direction
 const mq=gsap.to('.mq-t',{xPercent:-50,ease:'none',duration:28,repeat:-1});
 ScrollTrigger.create({onUpdate:s=>{const v=gsap.utils.clamp(-6,6,s.getVelocity()/260);gsap.to(mq,{timeScale:s.direction*(1+Math.abs(v)),duration:.2,overwrite:true});gsap.to(mq,{timeScale:s.direction,duration:1,delay:.2})}});
 $('.mq-t').style.animation='none';

 // Statement: words light up as you scroll
 gsap.to('.w',{opacity:1,stagger:.1,ease:'none',scrollTrigger:{trigger:'.stmt p',start:'top 82%',end:'bottom 48%',scrub:true}});

 // Reveals
 $$('.rv').forEach(el=>gsap.from(el,{y:50,opacity:0,duration:1,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 92%',once:true}}));
 gsap.from('.card li',{x:-30,opacity:0,stagger:.14,duration:.8,ease:'power3.out',scrollTrigger:{trigger:'.card',start:'top 80%',once:true}});

 // Price counter
 const p=$('#price'),o={v:0};
 ScrollTrigger.create({trigger:p,start:'top 90%',once:true,onEnter:()=>{p.textContent='0';gsap.to(o,{v:+p.dataset.to,duration:1.6,ease:'power2.out',onUpdate:()=>p.textContent=Math.round(o.v)})}});

 // Gallery: pinned horizontal scroll (works with touch) with image parallax
 const g=$('.gal'),track=$('.track');
 g.classList.add('pinned');track.scrollLeft=0;
 const dist=()=>Math.max(0,track.scrollWidth-innerWidth+parseFloat(getComputedStyle(track).paddingLeft));
 const h=gsap.to(track,{x:()=>-dist(),ease:'none',scrollTrigger:{trigger:'.gal-pin',start:'top 140px',end:()=>'+='+dist(),pin:true,scrub:.6,anticipatePin:1,invalidateOnRefresh:true}});
 $$('.track img').forEach(i=>gsap.fromTo(i,{xPercent:-8},{xPercent:8,ease:'none',scrollTrigger:{trigger:i.parentElement,containerAnimation:h,start:'left right',end:'right left',scrub:true}}));

 // Video cards rise in
 gsap.from('.v',{y:70,opacity:0,duration:1,stagger:.14,ease:'power3.out',scrollTrigger:{trigger:'.rail',start:'top 88%',once:true}});

 // Magnetic buttons (desktop only)
 if(fine)$$('.mag').forEach(b=>{const x=gsap.quickTo(b,'x',{duration:.4,ease:'power3'}),y=gsap.quickTo(b,'y',{duration:.4,ease:'power3'});
  b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();x((e.clientX-r.left-r.width/2)*.3);y((e.clientY-r.top-r.height/2)*.3)});
  b.addEventListener('pointerleave',()=>{x(0);y(0)})});

 addEventListener('load',()=>ScrollTrigger.refresh());
};
if(document.readyState==='complete')boot();else addEventListener('load',boot);
})();
