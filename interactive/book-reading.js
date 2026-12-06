(() => {
 'use strict';
 const bar=document.querySelector('.chapter-bar');
 const position=document.querySelector('.chapter-position');
 const label=document.querySelector('[data-reading-step]');
 const details=document.getElementById('chapter-steps');
 const steps=[...document.querySelectorAll('main article[id^="step-"]')];
 if(!bar||!position||!label||!details||!steps.length) return;
 const fa=new Intl.NumberFormat('fa-IR',{useGrouping:false});
 let pending=false;
 function update(){
  pending=false;
  const edge=bar.getBoundingClientRect().bottom+24;
  let current=null;
  for(const s of steps){if(s.getBoundingClientRect().top>edge) break;current=s;}
  const value=current?'قدم '+fa.format(Number(current.id.slice(5))):'';
  if(label.textContent!==value) label.textContent=value;
  label.hidden=!current;
 }
 function queue(){if(!pending){ pending=true;requestAnimationFrame(update); }}
 position.addEventListener('click',()=>{ details.open=true; });
 addEventListener('scroll',queue,{passive:true});
 addEventListener('resize',queue,{passive:true});
 addEventListener('hashchange',queue);
 addEventListener('pageshow',queue);
 if(document.fonts) document.fonts.ready.then(queue);
 update();
})();
