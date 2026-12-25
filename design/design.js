'use strict';
const $=id=>document.getElementById(id), icons=window.vertexIcons, reduced=matchMedia('(prefers-reduced-motion: reduce)');
const params=new URLSearchParams(location.search);
const text=(id,v)=>$(id).textContent=v;
let saved;
try{saved=localStorage.getItem('design-language')}catch{}
const locale=[params.get('lang'),saved,...navigator.languages,'en']
 .map(code=>code?.split('-')[0].toLowerCase()).find(code=>Object.hasOwn(translations,code));
const ui=translations[locale],root=document.documentElement;
root.lang=locale;
root.dir=locale==='ar'?'rtl':'ltr';
const choose=$('choose'),panel=$('panel'),languages=$('languages');
text('current',ui.name);
choose.ariaLabel=ui.language+' · '+ui.name;
function showLanguages(open){
 choose.setAttribute('aria-expanded',open);
 languages.classList.toggle('open',open);
 if(open){
  const active=panel.querySelector('[aria-current]');
  panel.scrollTop=active.offsetTop-panel.clientHeight/2;
  active.focus({preventScroll:true})
 }
}
for(const [code,{name}] of Object.entries(translations)){
 const url=new URL(location.href);
 url.searchParams.set('lang',code);
 const option=document.createElement('a');
 option.href=url.href;
 option.lang=code;
 option.textContent=name;
 if(code===locale)option.setAttribute('aria-current','true');
 option.onclick=()=>{
  try{localStorage.setItem('design-language',code)}catch{}
  url.hash=location.hash;
  option.href=url.href
 };
 panel.append(option)
}
choose.onclick=()=>showLanguages(!languages.classList.contains('open'));
languages.onkeydown=e=>{
 if(e.key==='Escape'){showLanguages(false);choose.focus()}
 if(['ArrowDown','ArrowUp'].includes(e.key)){
  e.preventDefault();
  if(e.target===choose)return showLanguages(true);
  (e.key==='ArrowDown'?e.target.nextElementSibling:e.target.previousElementSibling)?.focus()
 }
};
for(const type of ['pointerdown','focusin'])document.addEventListener(type,e=>{
 if(!languages.contains(e.target))showLanguages(false)
});
const header=document.querySelector('header');
function compact(){header.classList.toggle('scrolled',scrollY>20)}
compact();
addEventListener('scroll',compact,{passive:true});
for(const el of [root,panel]){
 let timer;
 (el===root?document:el).addEventListener('scroll',()=>{
  el.style.setProperty('--thumb','.36');
  clearTimeout(timer);
  timer=setTimeout(()=>el.style.removeProperty('--thumb'),850)
 },{passive:true})
}
text('guides',ui.grid);
text('reset',ui.reset);
text('specimen',ui.hello);
text('shuffle',ui.shuffle+' ↻');
text('replay',ui.replay+' ↻');
text('empty',ui.empty);
document.querySelector('.back').textContent=ui.top+' ↑';
document.querySelector('#type label span').textContent=ui.size;
document.querySelector('meta[name=description]').content='Vertex Design — '+ui.titles.join(' · ');
$('speed').ariaLabel=ui.duration;
$('specimen').ariaLabel=ui.palette[7];
$('close').ariaLabel=ui.close;
$('search').ariaLabel=$('search').placeholder=ui.search;
document.querySelectorAll('.heading').forEach((heading,i)=>{
 heading.querySelector('h2').textContent=ui.titles[i];
 heading.querySelector('p').textContent=ui.descriptions[i].replace('{count}',iconKeys.length.toLocaleString(locale))
});
const ease='cubic-bezier(.18,.78,.23,1)';
function animate(el,frames,duration=400,delay=0,easing=ease){
 if(!reduced.matches)return el.animate(frames,{duration,delay,easing,fill:'backwards'})
}
// Overlay only the outgoing image. Keep a single interactive, current preview.
function swap(id,node){
 const box=$(id),prev=box.firstElementChild;
 box.replaceChildren(node);
 if(!prev||reduced.matches)return;
 prev.setAttribute('aria-hidden','true');
 prev.style.cssText='position:absolute;pointer-events:none';
 box.append(prev);
 animate(prev,[{opacity:1},{opacity:0}],300).onfinish=()=>prev.remove();
 animate(node,[{opacity:0},{opacity:1}],340)
}
function fade(id){
 const box=$(id);
 box.getAnimations().forEach(a=>a.cancel());
 animate(box,[{opacity:.2},{opacity:1}],360)
}
const link=(id,caption)=>{const a=document.createElement('a');a.href='#'+id;a.textContent=caption;return a};
const chapters=[...document.querySelectorAll('.chapter')];
const titles=chapters.map((s,i)=>{
 const h=s.querySelector('h2'),name=h.textContent,number=String(i+1).padStart(2,'0');
 h.insertAdjacentHTML('beforeend','<sup>('+number+')</sup>');
 const a=link(s.id,name);$('index').append(a);return name
});
const img=(src,alt='')=>{const el=new Image();el.alt=alt;el.src=src.startsWith('data:')?src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(src);return el};
function btn(s,f){const b=document.createElement('button');b.textContent=s;b.onclick=f;return b}
function options(id,labels,onchange,initial=0){
 const box=$(id);box.replaceChildren();
 function set(i){[...box.children].forEach((b,j)=>b.setAttribute('aria-pressed',i===j));onchange(i)}
 labels.forEach((s,i)=>box.append(btn(s,()=>set(i))));set(initial)
}
function save(url,name){const a=document.createElement('a');a.download=name;a.href=url;a.click()}
function downloads(id,source,name){
 const box=$(id),photo=source.startsWith('data:image/jpeg');
 box.replaceChildren(btn(photo?'JPG ↓':'SVG ↓',()=>save(img(source).src,name+(photo?'.jpg':'.svg'))),btn('PNG ↓',async()=>{
  const im=img(source);await im.decode();const c=document.createElement('canvas');c.width=c.height=photo?im.naturalWidth:1024;c.getContext('2d').drawImage(im,0,0,c.width,c.height);save(c.toDataURL(),name+'.png')
 }))
}
chapters.forEach((section,i)=>{
 const a=link(section.id,titles[i]);
 a.insertAdjacentHTML('afterbegin','<small>0'+(i+1)+'</small>');
 $('shortcuts').append(a)
});
// The innermost seven contours never rotate. Grow the twist outwards.
let observeTiles;
const echo=$('echo'),rings=[];
const direction=Math.random()<.5?-1:1;
for(let i=0;i<44;i++){
 const ring=document.createElementNS('http://www.w3.org/2000/svg','polygon');
 ring.setAttribute('points','112.5,38 200.5,189 24.5,189');
 ring.setAttribute('stroke-width','.48');
 ring.setAttribute('vector-effect','non-scaling-stroke');
 ring.setAttribute('opacity',.8-i*.017);
 const scale=1.2+i*.054;
 ring.style.scale=scale;
 rings.push(ring);
 echo.append(ring)
}
function twist(angle){
 rings.forEach((ring,i)=>{
  const weight=Math.max(0,(i-6)/37)**2;
  if(weight)ring.style.rotate=direction*weight*angle+'deg'
 })
}
twist(70);
const reveal=[{opacity:0,filter:'blur(18px)',transform:'translateY(44px)'},{opacity:1,filter:'blur(0px)',transform:'none'}];
if(!reduced.matches){
 const hero=document.querySelector('.hero');
 const intro=Math.floor(Math.random()*3);
 const start=['translateY(50%)','translateX(-12%)','scale(.86)'][intro];
 hero.querySelectorAll('h1 span').forEach((el,i)=>animate(el,[{opacity:0,filter:'blur(22px)',transform:start},reveal[1]],950,i*120));
 animate(hero.querySelector('.signal img'),[{opacity:0,filter:'blur(20px)'},{opacity:1,filter:'blur(0px)'}],980);
 rings.forEach((r,i)=>animate(r,[{strokeOpacity:0},{strokeOpacity:1}],720,10*(intro===1?43-i:i)));
 hero.querySelectorAll('a').forEach((el,i)=>animate(el,reveal,700,240+i*45));
 let frame,progress=0;
 function tick(time){
  const y=Math.min(1,Math.max(0,scrollY/hero.offsetHeight));
  progress+=(y-progress)*.095;
  twist(65+19*Math.sin(time*.00043)+progress*80);
  frame=requestAnimationFrame(tick)
 }
 new IntersectionObserver(([entry])=>{
  cancelAnimationFrame(frame);
  if(entry.isIntersecting)frame=requestAnimationFrame(tick)
 }).observe(hero);
 const observer=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting,boundingClientRect} of entries){
   if(!isIntersecting){
    if(boundingClientRect.top>=innerHeight||boundingClientRect.bottom<=0)target.classList.remove('seen');
    continue
   }
   if(target.classList.contains('seen'))continue;
   target.classList.add('seen');
   if(target.matches('.heading')){
    [...target.children].forEach((el,i)=>animate(el,reveal,930,i*110))
   }else{
    observer.unobserve(target);
    animate(target,[{opacity:.12,transform:'translateY(44px) scale(.974)'},{opacity:1,transform:'none'}],830)
   }
  }
 });
 document.querySelectorAll('.heading,.stage,#modes,#swatches,.tools,#categories').forEach(el=>observer.observe(el));
 const tiles=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries)if(isIntersecting){
   animate(target,reveal,570,(Number(target.dataset.order)%6)*24);
   tiles.unobserve(target)
  }
 });
 observeTiles=()=>{
  tiles.disconnect();
  Array.from($('iconsList').children).forEach((tile,i)=>{tile.dataset.order=i;tiles.observe(tile)})
 };
}
options('brands',Object.keys(marks),i=>{
 const [name,src]=Object.entries(marks)[i],im=img(src,name);if(name==='Mergen')im.className='photo';
 swap('mark',im);fade('markname');text('markname',name);downloads('files',src,name)
});
$('guides').onclick=()=>$('guides').setAttribute('aria-pressed',$('brand').classList.toggle('grid'));
const fonts=['Anton','Poppins','Ubuntu'],initialText=$('specimen').textContent;
function size(){let n=$('scale').value;$('specimen').style.fontSize=n+'px';text('px',n+' px')}
function fit(){const s=$('specimen');$('scale').value=Math.min(165,Math.floor(s.clientWidth/(s.style.fontFamily==='Anton'?3.4:5)));size()}
options('fonts',fonts,i=>{const s=$('specimen');fade('specimen');s.style.fontFamily=fonts[i];s.style.fontWeight=i===1?600:400;fit()});
$('scale').oninput=size;$('reset').onclick=()=>{fade('specimen');text('specimen',initialText);fit()};
const palette=[['#FAFAF9','#F1F1EE','#EAEAE6','#E3E3DF','#6B6E76','#1A1B1E'],['#0E1013','#15171B','#1B1E23','#262932','#8A8D96','#EDEEEF']];
let timer;
options('modes',ui.palette.slice(0,2),i=>{
 const labels=ui.palette.slice(2);
 fade('swatches');
 $('swatches').replaceChildren(...palette[i].map((c,j)=>{
 const b=btn(labels[j],async()=>{try{await navigator.clipboard.writeText(c);text('toast',ui.copied+' '+c);clearTimeout(timer);timer=setTimeout(()=>text('toast',''),1800)}catch{prompt('HEX',c)}});
 b.style.background=c;b.style.color=(i?j>=4:j<4)?'#111':'white';b.insertAdjacentHTML('beforeend','<code>'+c+'</code>');return b
 }))
},1);
const v={b:0,e:0,m:1,g:0,a:0};
function draw(){
 const svg=avatar(v);
 const template=document.createElement('template');
 template.innerHTML=svg;
 swap('face',template.content.firstElementChild);
 text('bodyname',ui.shapes[v.b]);fade('bodyname');
 [...$('shapes').children].forEach((b,i)=>b.setAttribute('aria-pressed',v.b===i));
 downloads('avatarfiles',svg,'Cortex-'+(v.b+1))
}
bodies.forEach((body,i)=>{const b=btn('',()=>{v.b=i;draw()});b.append(img(avatar({...v,b:i}),ui.shapes[i]));$('shapes').append(b)});
for(const [key,label,n] of [['e',ui.parts[0],eyes.length],['m',ui.parts[1],mouths.length],['g',ui.parts[2],glasses.length]]){
 $('parts').append(btn(label,()=>{if(key==='e'&&v.g===3)v.g=0;v[key]=(v[key]+1)%n;draw()}))
}
$('shuffle').onclick=()=>{for(let [k,n] of Object.entries({b:10,e:eyes.length,m:mouths.length,g:glasses.length}))v[k]=Math.floor(Math.random()*n);draw()};
draw();
$('face').onpointermove=e=>{if(reduced.matches)return;const g=$('face').querySelector('.eyes'),r=$('face').getBoundingClientRect();g.setAttribute('transform','translate('+((e.clientX-r.left)/r.width-.5)*8+' '+((e.clientY-r.top)/r.height-.5)*8+')')};
$('face').onpointerleave=()=>$('face').querySelector('.eyes').removeAttribute('transform');
// Keep Cortex's processor asset intact and give the AI symbols separate keys.
function symbol(body,filled){
 return '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="'+(filled?'black':'none')+'" stroke="black" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">'+body+'</svg>'
}
function brain(fill){
 const half='<path d="M10.8 5a2.8 2.8 0 0 0-5.55.6Q2 6.6 3.1 10.2Q.4 13.5 3.6 16.3Q3.4 19.5 6.4 20a2.5 2.5 0 0 0 4.4-1.6Z"/>';
 const folds='<path d="M5.25 5.6q0 2 1.7 2.3M3.6 16.3q1.7-2 3.3-1.5M10.8 11q-2 0-2.5 1.1" fill="none" stroke-width="1.5"/>';
 const both=s=>s+'<g transform="translate(24 0) scale(-1 1)">'+s+'</g>';
 return symbol(fill?'<defs><mask id="folds"><rect width="24" height="24" fill="white"/>'+both(folds)+'</mask></defs><g mask="url(#folds)" stroke-width=".55">'+both(half)+'</g>':both(half+folds),fill)
}
function network(fill){
 return symbol('<path fill="none" d="M7 17 11 7M13 7l4 10M8 19h8"/><circle cx="12" cy="5" r="3"/><circle cx="5" cy="19" r="3"/><circle cx="19" cy="19" r="3"/>',fill)
}
function idea(fill){
 if(!fill)return '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" fill-rule="evenodd"><path d="M9 17c0-2-3.2-3.1-3.2-6.6a6.2 6.2 0 1 1 12.4 0C18.2 13.9 15 15 15 17ZM9 17v1.1a3 3 0 0 0 3 3h0a3 3 0 0 0 3-3V17M10 20h4M12 1v1M3.8 3.6l1 1M19.2 4.6l1-1M1 10h1.6M21.4 10H23"/></svg>';
 return symbol('<path d="M9 17c0-2-3.2-3.1-3.2-6.6a6.2 6.2 0 1 1 12.4 0C18.2 13.9 15 15 15 17ZM9 17v1.1a3 3 0 0 0 3 3h0a3 3 0 0 0 3-3V17M10 20h4M12 1v1M3.8 3.6l1 1M19.2 4.6l1-1M1 10h1.6M21.4 10H23"/>',true)
}
for(const [key,tr,en,paint] of [
 ['brain','Zekâ','Intelligence',brain],
 ['neural-network','Sinir ağı','Neural network',network],
 ['reasoning','Akıl yürütme','Reasoning',idea]
])icons.push({key,tr,en,group:9,on:paint(true),off:paint(false)});
const names=new Map(iconKeys.map((k,i)=>[k,ui.icons?.[i]]));
const labelFor=i=>names.get(i.key)||(locale==='tr'?i.tr:i.en);
const aliases={brain:'beyin yapay zeka ai artificial intelligence', 'neural-network':'ai yapay zeka neural ağ',reasoning:'ai yapay zeka ampul bulb lightbulb düşünme fikir logic düşünce'};
const filename=i=>({lock_reset:'reset','neural-network':'network','memory-update':'memoryupdate'}[i.key]||i.key);
const styles=ui.styles,norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ı','i');
let outline=0,category=0;
options('categories',ui.categories,i=>{category=i;render()});
function details(i){
 text('name',labelFor(i));$('version').hidden=!i.off;
 options('version',styles,n=>{const s=n?i.off:i.on;swap('big',img(s));text('path',filename(i)+'.svg');downloads('downloads',s,filename(i))},outline);
 $('detail').showModal()
}
$('close').onclick=()=>$('detail').close();
function render(){
 const q=norm($('search').value.trim()),items=icons.filter(i=>(!category||category===i.group)&&(!outline||i.off)&&norm(i.tr+' '+i.en+' '+i.key+' '+filename(i)+' '+labelFor(i)+' '+(i.aliases||aliases[i.key]||'')).includes(q));
 $('iconsList').replaceChildren(...items.map(i=>{const b=btn(labelFor(i),()=>details(i));b.prepend(img(outline?i.off:i.on));return b}));
 observeTiles?.();
 $('empty').hidden=items.length>0;text('count',items.length+' / '+icons.length)
}
$('search').oninput=render;
options('styles',styles,i=>{outline=i;render()});
let motion=0;
const effects=[
 reveal,
 [25,65,25].map((a,i)=>({transform:'rotate('+a+'deg) scale('+(i===1?1.1:.85)+')'})),
 [{transform:'rotate(0deg)'},{transform:'rotate(360deg)'}],
 [{opacity:.4,transform:'scale(.85)'},{opacity:1,transform:'scale(1.18)',offset:.45},{opacity:.4,transform:'scale(.85)'}],
 [{transform:'none'},{transform:'translateY(-12%)'},{transform:'none'}],
 [{strokeDashoffset:'0'},{strokeDashoffset:'-200'}],
 [{opacity:1},{opacity:.22},{opacity:1}],
 [{backgroundPosition:'160% 0'},{backgroundPosition:'-160% 0'}],
 [{transform:'none'},{transform:'rotate(-2deg) translateY(-2px)'},{transform:'none'}],
 [{transform:'none'},{transform:'translate(8%, -12%)'},{transform:'none'}]
];
// Adapt Vertex's diagram, CTA and news keyframes to the same mark.
function replay(){
 const stage=$('move'),ms=+$('speed').value;
 if(stage.dataset.effect!==String(motion))fade('move');
 stage.innerHTML=marks.Vertex;
 const art=stage.firstElementChild;
 art.removeAttribute('width');art.removeAttribute('height');
 stage.dataset.effect=motion;
 if(reduced.matches)return;
 let target=art;
 if(motion===2||motion===5){
  target=art.querySelector('polygon');
  if(motion===5){
   const trace=target.cloneNode();
   target.style.opacity='.22';
   trace.style.strokeDasharray='55 45';
   art.append(trace);
   target=trace
  }
 }else if(motion===7){
  target=document.createElement('div');
  stage.append(target)
 }else if(motion===9){
  for(let i=1;i<=2;i++){
   const layer=art.cloneNode(true);
   layer.style.opacity=.26/i;
   stage.prepend(layer);
   animate(layer,[{transform:'none'},{transform:'translate('+(-6*i)+'%,'+(9*i)+'%)'},{transform:'none'}],ms,0,'ease-in-out')
  }
 }
 animate(target,effects[motion],ms,0,motion===0?ease:[2,5,7].includes(motion)?'linear':'ease-in-out')
}
options('moves',ui.moves,i=>{motion=i;replay()});
$('replay').onclick=replay;$('speed').oninput=()=>text('ms',$('speed').value+' ms');$('speed').oninput();
if(!reduced.matches){
 const runOnce=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){replay();runOnce.disconnect()}},{threshold:.4});
 runOnce.observe($('play'))
}
if(reduced.matches){text('replay',ui.reduced);$('replay').disabled=true}
// Ease coarse wheel steps only. Leave touch, high-resolution trackpads,
// nested controls, browser zoom and keyboard navigation to the browser.
if(!reduced.matches&&matchMedia('(pointer:fine)').matches){
 let frame=0,goal=0,previous=0;
 function stop(){cancelAnimationFrame(frame);frame=0}
 function glide(now){
  goal=Math.min(goal,root.scrollHeight-innerHeight);
  const remaining=goal-scrollY;
  const factor=1-Math.exp(-Math.min(50,now-previous)/82);
  previous=now;
  if(Math.abs(remaining)<1){
   scrollTo({top:goal,behavior:'instant'});
   frame=0;
   return
  }
  const step=Math.sign(remaining)*Math.max(1,Math.abs(remaining)*factor);
  scrollTo({top:scrollY+step,behavior:'instant'});
  frame=requestAnimationFrame(glide)
 }
 for(const type of ['pointerdown','keydown','touchstart','resize'])addEventListener(type,stop,{passive:true});
 addEventListener('wheel',event=>{
  const {deltaMode,deltaY,target}=event;
  if(!event.cancelable||event.defaultPrevented||event.ctrlKey||event.metaKey||event.shiftKey||
     event.deltaX||!deltaY||target.closest('#panel,input,select,dialog,[contenteditable],#categories')||
     (!deltaMode&&(!Number.isInteger(deltaY)||Math.abs(deltaY)<80))){
   stop();return
  }
  const delta=deltaY*[1,32,innerHeight][deltaMode];
  if(!frame||Math.sign(delta)!==Math.sign(goal-scrollY))goal=scrollY;
  goal=Math.min(Math.max(0,goal+delta),root.scrollHeight-innerHeight);
  if(goal===scrollY){stop();return}
  event.preventDefault();
  if(!frame){previous=performance.now();frame=requestAnimationFrame(glide)}
 },{passive:false})
}

if(location.hash){
 const el=$(location.hash.slice(1));
 if(el)requestAnimationFrame(()=>el.scrollIntoView({behavior:'instant'}))
}
