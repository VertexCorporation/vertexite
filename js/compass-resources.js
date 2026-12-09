/* Native modal lifecycle; same entry/exit timing as Vertex panels. */
(function(){'use strict';
 const trigger=document.getElementById('compassResourcesButton');
 const panel=document.getElementById('compassResourcesDialog');
 if(!trigger||!panel)return;
 const closeButton=document.getElementById('compassResourcesClose');
 let closing=false,timer=0;
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
 function open(){if(panel.open)return;closing=false;panel.showModal();document.documentElement.classList.add('compass-resources-open');trigger.setAttribute('aria-expanded','true');void panel.offsetWidth;panel.classList.add('is-visible');}
 function close(){if(!panel.open||closing)return;closing=true;panel.classList.remove('is-visible');if(reduced.matches){panel.close();return;}timer=window.setTimeout(()=>{if(panel.open)panel.close();},200);}
 trigger.addEventListener('click',open);
 closeButton.addEventListener('click',close);
 panel.addEventListener('cancel',e=>{e.preventDefault();close();});
 panel.addEventListener('click',e=>{if(e.target===panel){const r=panel.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close();}});
 panel.addEventListener('close',()=>{clearTimeout(timer);closing=false;panel.classList.remove('is-visible');document.documentElement.classList.remove('compass-resources-open');trigger.setAttribute('aria-expanded','false');trigger.focus({preventScroll:true});});
})();
