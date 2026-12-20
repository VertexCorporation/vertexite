'use strict';
const $=id=>document.getElementById(id), icons=window.vertexIcons, reduced=matchMedia('(prefers-reduced-motion: reduce)');
const params=new URLSearchParams(location.search);
let en=params.has('lang')?params.get('lang')==='en':!navigator.language.startsWith('tr');
const t=(a,b)=>en?b:a, text=(id,v)=>$(id).textContent=v;
document.documentElement.lang=t('tr','en');
if(en){
 document.querySelectorAll('[data-en]').forEach(n=>n.textContent=n.dataset.en);
 document.querySelector('meta[name=description]').content='Explore the visual identity of Vertex. Download logos, try typefaces and customize a Cortex mascot.';
 text('specimen','Hello!');text('lang','TR')
}
$('lang').onclick=()=>{const u=new URL(location.href);u.searchParams.set('lang',t('en','tr'));location.href=u};
const link=(id,caption)=>{const a=document.createElement('a');a.href='#'+id;a.textContent=caption;return a};
function toggle(open){$('index').hidden=!open;$('menu').setAttribute('aria-expanded',open)}
$('menu').onclick=()=>toggle($('index').hidden);
$('index').onclick=()=>toggle(false);
document.onkeydown=e=>{if(e.key==='Escape')toggle(false)};
const chapters=[...document.querySelectorAll('.chapter')];
const titles=chapters.map((s,i)=>{
 const h=s.querySelector('h2'),name=h.textContent,number=String(i+1).padStart(2,'0');
 h.insertAdjacentHTML('beforeend','<sup>('+number+')</sup>');
 const a=link(s.id,name);a.insertAdjacentHTML('afterbegin','<small>'+number+'</small>');$('index').append(a);return name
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
// Keep every contour concentric with the artwork in logo.svg.
const echo=$('echo');
for(let i=0;i<44;i++){
 const ring=document.createElementNS('http://www.w3.org/2000/svg','polygon');
 ring.setAttribute('points','112.5,38 200.5,189 24.5,189');
 ring.setAttribute('stroke-width','.36');
 ring.setAttribute('vector-effect','non-scaling-stroke');
 ring.setAttribute('opacity',.78-i*.016);
 ring.setAttribute('transform',`translate(112.5 138.667) rotate(${i*i*.038}) scale(${1.18+i*.053}) translate(-112.5 -138.667)`);
 echo.append(ring)
}
if(!reduced.matches){
 const observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{if(isIntersecting){target.animate([{transform:'translateY(42px)',opacity:0,filter:'blur(7px)'},{transform:'none',opacity:1,filter:'blur(0px)'}],{duration:630,easing:'cubic-bezier(.18,.78,.23,1)'});observer.unobserve(target)}}));
 document.querySelectorAll('.heading,.stage').forEach(el=>observer.observe(el));
 const respond=()=>echo.style.setProperty('--turn',Math.min(36,scrollY*.05)+'deg');
 respond();
 addEventListener('scroll',respond,{passive:true})

}
options('brands',Object.keys(marks),i=>{
 const [name,src]=Object.entries(marks)[i],im=img(src,name);if(name==='Mergen')im.className='photo';
 $('mark').replaceChildren(im);text('markname',name);downloads('files',src,name)
});
$('guides').onclick=()=>$('guides').setAttribute('aria-pressed',$('brand').classList.toggle('grid'));
const fonts=['Anton','Poppins','Ubuntu'],initialText=$('specimen').textContent;
function size(){let n=$('scale').value;$('specimen').style.fontSize=n+'px';text('px',n+' px')}
function fit(){const s=$('specimen');$('scale').value=Math.min(165,Math.floor(s.clientWidth/(s.style.fontFamily==='Anton'?3.4:5)));size()}
options('fonts',fonts,i=>{const s=$('specimen');s.style.fontFamily=fonts[i];s.style.fontWeight=i===1?600:400;fit()});
$('scale').oninput=size;$('reset').onclick=()=>{text('specimen',initialText);fit()};
const palette=[['#FAFAF9','#F1F1EE','#EAEAE6','#E3E3DF','#6B6E76','#1A1B1E'],['#0E1013','#15171B','#1B1E23','#262932','#8A8D96','#EDEEEF']];
let timer;
options('modes',[t('Açık','Light'),t('Koyu','Dark')],i=>{
 const labels=t(['Zemin','Yüzey','İkinci yüzey','Kenarlık','İkincil metin','Metin'],['Background','Surface','Surface 2','Border','Muted text','Text']);
 $('swatches').replaceChildren(...palette[i].map((c,j)=>{
 const b=btn(labels[j],async()=>{try{await navigator.clipboard.writeText(c);text('toast',c+t(' kopyalandı',' copied'));clearTimeout(timer);timer=setTimeout(()=>text('toast',''),1800)}catch{prompt('HEX',c)}});
 b.style.background=c;b.style.color=(i?j>=4:j<4)?'#111':'white';b.insertAdjacentHTML('beforeend','<code>'+c+'</code>');return b
 }))
},1);
const v={b:0,e:0,m:1,g:0,a:0};
function draw(){
 const svg=avatar(v);
 $('face').innerHTML=svg;
 text('bodyname',t(bodies[v.b][0],['Core','Curve','Piko','Sprout','Arch','Ticket','Bolt','Cube','Wave','Crown'][v.b]));
 [...$('shapes').children].forEach((b,i)=>b.setAttribute('aria-pressed',v.b===i));
 downloads('avatarfiles',svg,'Cortex-'+(v.b+1))
}
bodies.forEach((body,i)=>{const b=btn('',()=>{v.b=i;draw()});b.append(img(avatar({...v,b:i}),String(i+1)));$('shapes').append(b)});
for(const [key,label,n] of [['e',t('Gözler','Eyes'),eyes.length],['m',t('Ağız','Mouth'),mouths.length],['g',t('Gözlük','Glasses'),glasses.length]]){
 $('parts').append(btn(label,()=>{if(key==='e'&&v.g===3)v.g=0;v[key]=(v[key]+1)%n;draw()}))
}
$('shuffle').onclick=()=>{for(let [k,n] of Object.entries({b:10,e:eyes.length,m:mouths.length,g:glasses.length}))v[k]=Math.floor(Math.random()*n);draw()};
draw();
$('face').onpointermove=e=>{if(reduced.matches)return;const g=$('face').querySelector('.eyes'),r=$('face').getBoundingClientRect();g.setAttribute('transform','translate('+((e.clientX-r.left)/r.width-.5)*8+' '+((e.clientY-r.top)/r.height-.5)*8+')')};
$('face').onpointerleave=()=>$('face').querySelector('.eyes').removeAttribute('transform');
const styles=[t('Dolgulu','Filled'),t('Çizgisel','Outline')],norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ı','i');
let outline=0,category=0;
options('categories',t(['Tümü','Menü','Gezinme','Araçlar','İşlemler','Ayarlar','Günlük','İletişim','Kişisel','Teknoloji'],['All','Menu','Navigation','Tools','Actions','Settings','Everyday','Communication','Personal','Technology']),i=>{category=i;render()});
function details(i){
 text('name',t(i.tr,i.en));$('version').hidden=!i.off;
 options('version',styles,n=>{const s=n?i.off:i.on;$('big').replaceChildren(img(s));text('path',i.key+'.svg');downloads('downloads',s,i.key+(n?'-outline':''))},outline);
 $('detail').showModal()
}
$('close').onclick=()=>$('detail').close();
function render(){
 const q=norm($('search').value.trim()),items=icons.filter(i=>(!category||category===i.group)&&(!outline||i.off)&&norm(i.tr+' '+i.en+' '+i.key).includes(q));
 $('iconsList').replaceChildren(...items.map(i=>{const b=btn(t(i.tr,i.en),()=>details(i));b.prepend(img(outline?i.off:i.on));return b}));
 $('empty').hidden=items.length>0;text('count',items.length+' / '+icons.length)
}
$('search').placeholder=t('İkon ara','Search icons');$('search').oninput=render;
options('styles',styles,i=>{outline=i;render()});
let motion=0;
function replay(){
 const el=img(marks.Vertex);$('move').replaceChildren(el);el.style.animation='none';
 if(!reduced.matches)el.animate([[{filter:'invert(1) blur(25px)',opacity:0,transform:'translateY(44px)'},{filter:'invert(1) blur(0px)',opacity:1,transform:'none'}],[{transform:'rotate(-28deg) translateY(95%)',opacity:0},{transform:'rotate(5deg) translateY(-5%)',opacity:1},{transform:'none'}],[{transform:'scale(.6)'},{transform:'scale(1.2)'},{transform:'scale(1)'}]][motion],{duration:+$('speed').value,easing:'cubic-bezier(.18,.78,.23,1)'})
}
options('moves',[t('Belirme','Reveal'),t('Kart','Card'),t('Yay','Spring')],i=>{motion=i;replay()});
$('replay').onclick=replay;$('speed').oninput=()=>text('ms',$('speed').value+' ms');$('speed').oninput();
if(!reduced.matches){
 const runOnce=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){replay();runOnce.disconnect()}},{threshold:.4});
 runOnce.observe($('play'))
}
if(reduced.matches){text('replay',t('Hareket azaltıldı','Reduced motion'));$('replay').disabled=true}
if(location.hash){const el=$(location.hash.slice(1));if(el)requestAnimationFrame(()=>el.scrollIntoView())}
