(()=>{
'use strict';
const app=document.querySelector('#hame');
const people=['سارا','کیان','نازنین','لیلا','نوید'];
const initial=[true,true,true,false,false];
const lines=['«بعدِ دو فصل، این شد پایانش؟»','«آخرش اصلا بهم نچسبید.»','«از نیمه‌ی قسمت آخر دیگه نگاش نکردم.»'];
const words=['همه','بعضی','هیچ‌کس'];
const farsi='۰۱۲۳۴۵۶۷۸۹';
const fa=x=>String(x).replace(/\d/g,d=>farsi[d]);
let page=0, votes=initial.slice(), picked=null, checked=null, solved=false, lastCount=null;
const b=(cmd,txt,cls='action',extra='')=>'<button type="button" class="'+cls+'" data-q="'+cmd+'" '+extra+'>'+txt+'</button>';
const heading=t=>'<h1 id="hame-heading" tabindex="-1">'+t+'</h1>';
const top=()=>'<div class="top"><span>ایران‌تینکر · تفکر نقادانه</span><a href="./">نقشه‌ی دوره</a></div>';
const screen=(n,body)=>top()+'<div class="progress" role="progressbar" aria-label="پیشرفت درس" aria-valuemin="0" aria-valuemax="4" aria-valuenow="'+n+'">'+[1,2,3,4].map(i=>'<i aria-hidden="true" class="'+(i<=n?'past':'')+'"></i>').join('')+'</div><section class="page">'+body+'</section>';
const cover=()=>top()+'<figure class="poster"><h1 class="visually-hidden">همه؟</h1><img src="hame-poster.webp" width="941" height="1672" fetchpriority="high" alt="پوستر همه؟؛ سه کامنت از صفحه‌ی یک گوشی بیرون آمده‌اند.">'+b('start','کامنت‌ها رو ببین','poster-cta')+'</figure>';
const chat=()=>screen(1,'<p class="kicker">۱ · ادعا</p>'+heading('«همه» یعنی کیا؟')+'<p class="story-ticket">مانی: «همه‌ی بچه‌های گروه از پایان سریال بدشون اومده.»</p><p class="lede">مانی برای پشتیبانی از ادعاش سه کامنت از گروه پنج‌نفره نشون می‌ده.</p><ul class="strips">'+lines.map((l,i)=>'<li data-strip="'+i+'"><span>'+people[i]+'</span>'+l+'</li>').join('')+'</ul>'+b('model','نظر هر پنج نفر رو ببین'));
const count=()=>votes.filter(Boolean).length;
const claims=n=>[n===5,n>0,n===0];
const dotsA=[[69,53],[97,36],[97,69],[124,31],[124,77]];
const dotsB=[[174,31],[196,40],[168,60],[192,72],[212,57]];
const venn=(outcome=votes)=>{
 const marks=outcome.map((x,i)=>{const [cx,cy]=(x?dotsB:dotsA)[i];return '<g data-point="'+i+'"><circle cx="'+cx+'" cy="'+cy+'" r="7" fill="'+(x?'#ff8b6a':'#eee0bd')+'" stroke="#172029" stroke-width="1.5"/><text x="'+cx+'" y="'+(cy+2.6)+'" font-size="7.5" fill="#121721" text-anchor="middle" font-weight="800">'+fa(i+1)+'</text></g>';}).join('');
 return '<figure class="venn"><svg aria-hidden="true" viewBox="0 0 340 108" preserveAspectRatio="xMidYMid meet"><ellipse cx="145" cy="54" rx="112" ry="49" fill="#f3d7ab18" stroke="#f3d7ab" stroke-width="2"/><ellipse cx="234" cy="54" rx="95" ry="49" fill="#ff6b4525" stroke="#ff6b45" stroke-width="2"/>'+marks+'</svg><div class="legend"><span><i aria-hidden="true"></i>اعضای گروه</span><span><i aria-hidden="true"></i>آن‌هایی که خوششان نیامد</span></div><figcaption aria-live="polite">'+fa(outcome.filter(Boolean).length)+' نفر از ۵ نفر در بخش مشترک‌اند.</figcaption></figure>';
};
const explain=(i,n)=>{
 const truth=claims(n)[i];
 const reason=[
  n===5?'هر پنج نفر داخل بخش مشترک‌اند.':fa(5-n)+' نفر از اعضای گروه داخل بخش مشترک نیستند. حتی یک مورد خلاف کافی است تا «همه» رد شود.',
  n>0?'«بعضی» یعنی دست‌کم یک نفر. اینجا '+fa(n)+' نفر در بخش مشترک‌اند.':'کسی در بخش مشترک نیست؛ برای درستیِ «بعضی» دست‌کم یک نفر لازم است.',
  n===0?'هیچ‌یک از پنج نفر داخل بخش مشترک نیست.':fa(n)+' نفر در بخش مشترک‌اند. حتی یک نفر کافی است تا «هیچ‌کس» رد شود.'
 ][i];
 return '<p id="response" class="feedback'+(truth?'':' no')+'" role="status"><strong>این گزاره در مدل '+(truth?'درست است.':'نادرست است.')+'</strong> '+reason+'</p>';
};
const changeStrip=()=>{
 const n=count();
 if(lastCount===null)return '<div class="change-strip"><span>وضعیت فعلی</span><strong>'+fa(n)+' از ۵ نفر ناراضی</strong></div>';
 const verdict=lastCount===5&&n<5?'مورد نقض پیدا شد':n===5?'حالا «همه» درسته':n===0?'حالا «هیچ‌کس» درسته':'نقشه عوض شد';
 return '<div class="change-strip changed" role="status"><span>'+fa(lastCount)+' از ۵ / '+fa(n)+' از ۵</span><strong>'+verdict+'</strong></div>';
};
const model=()=>screen(2,'<p class="kicker">۲ · آزمایشگاه</p>'+heading('یک نفر می‌تونه «همه» رو به هم بزنه؟')+'<p class="lede">روی اسم یک نفر بزن تا رأیش عوض بشه. چشم‌ات به نقطه‌ی اون نفر باشه.</p>'+venn()+changeStrip()+'<div class="vote-row" role="group" aria-label="تغییر رأی اعضا">'+people.map((p,i)=>b('vote:'+i,fa(i+1)+' '+p+'<span>'+(votes[i]?'خوشش نیامد':'خوشش آمد')+'</span>','vote','aria-pressed="'+votes[i]+'"')).join('')+'</div><div class="simulation-tools">'+b('all','هر پنج نفر رو ناراضی کن','quick-action')+(count()===5?'<span>حالا رأی فقط یک نفر رو عوض کن.</span>':'')+'</div><p class="action-line">درباره‌ی ناراضی‌ها کدوم گزاره درسته؟</p><div class="quant-row" role="group" aria-label="سور گزاره">'+words.map((w,i)=>b('word:'+i,w,'select','aria-pressed="'+(picked===i)+'"')).join('')+'</div>'+(picked===null?'':explain(picked,count()))+b('challenge','حالا یک حالت دیگر'));
const challenge=()=>screen(3,'<p class="kicker">۳ · یک تغییر کوچک</p>'+heading('اگر هر پنج نفر ناراضی باشن؟')+'<p class="lede">حالا هر پنج نقطه توی بخش مشترک‌اند. جمله‌ی «بعضی از اعضای گروه از پایان خوششان نیامد» هنوز درسته؟</p>'+venn([true,true,true,true,true])+'<div class="challenge-controls">'+b('check:yes','آره، درسته','select','aria-pressed="'+(checked==='yes')+'"')+b('check:no','نه، نادرسته','select','aria-pressed="'+(checked==='no')+'"')+'</div>'+(checked==='no'?'<p class="feedback no" role="status">در گفت‌وگوی روزمره شاید «بعضی» رو در برابر «همه» به کار ببریم. توی منطق فقط می‌پرسیم آیا دست‌کم یک مورد هست یا نه.</p>':'')+(solved?'<p class="feedback" role="status">درسته. اگر هر پنج نفر ناراضی باشن، دست‌کم یک نفر هم قطعا ناراضیه.</p>'+b('finish','اسمش در منطق چیه؟'):''));
const finish=()=>screen(4,'<p class="kicker">۴ · اسم این کار</p>'+heading('سورِ گزاره')+'<p class="term">«همه»، «بعضی» و «هیچ‌کس» دامنه‌ی ادعا رو روشن می‌کنن. در منطق به این‌جور واژه‌ها <strong>سور</strong> می‌گیم.</p><p class="lede">قبل از اینکه دنبال اسم یک مغالطه بگردی، همین مدل رو امتحان کن: ادعا درباره‌ی چه کسانیه و چند مورد برای رد یا تأییدش لازمه؟</p><details><summary>صورت دقیق‌تر</summary><p>«همه‌ی الف‌ها ب هستند»: هیچ الفی خارج از ب نیست.</p><p>«بعضی از الف‌ها ب هستند»: دست‌کم یک الف داخل ب است، حتی اگر همه داخل ب باشند.</p><p>«هیچ الفی ب نیست»: بخش مشترک الف و ب خالی است.</p></details>'+'<a class="action" href="agar.html">درس بعدی: وعده‌ی مدیر سینما</a>'+b('model','برگرد به مدل','action secondary')+'<a class="action secondary" href="./">نقشه‌ی دوره</a>');
const point=i=>app.querySelector('.venn [data-point="'+i+'"]');
const middle=r=>({x:r.left+r.width/2,y:r.top+r.height/2});
function animateToPoint(from,index,ticket=''){
 const to=point(index);
 if(!to||!from||window.matchMedia('(prefers-reduced-motion: reduce)').matches||!Element.prototype.animate)return;
 const box=to.getBoundingClientRect();
 const a=middle(from),b=middle(box);
 if(a.y<0||b.y>innerHeight||b.y<0)return;
 const ghost=document.createElement('span');
 ghost.className=ticket?'motion-ghost paper-ghost':'motion-ghost dot-ghost';
 ghost.textContent=ticket||fa(index+1);
 ghost.setAttribute('aria-hidden','true');
 Object.assign(ghost.style,{left:a.x+'px',top:a.y+'px'});
 document.body.append(ghost);
 to.style.visibility='hidden';
 const dx=b.x-a.x,dy=b.y-a.y;
 const flight=ghost.animate([
  {transform:'translate(-50%,-50%) scale(1)',opacity:1},
  {transform:'translate(calc(-50% + '+(dx*.67)+'px),calc(-50% + '+(dy*.66-10)+'px)) scale('+(ticket ? .64 : 1.15)+')',opacity:1,offset:.58},
  {transform:'translate(calc(-50% + '+dx+'px),calc(-50% + '+dy+'px)) scale('+(ticket ? .16 : .68)+')',opacity:ticket ? .12 : .8}
 ],{duration:ticket?520:385,delay:ticket?index*65:0,easing:'cubic-bezier(.27,.73,.32,1)'});
 flight.finished.catch(()=>{}).finally(()=>{ghost.remove();to.style.visibility='';});
}
function render(focus='',jump=true){
 app.innerHTML=[cover,chat,model,challenge,finish][page]();
 if(jump)window.scrollTo(0,0);
 else app.querySelector('.page')?.classList.add('still');
 if(focus)app.querySelector(focus)?.focus({preventScroll:jump});
}
function move(n){page=n;render('#hame-heading');}
app.addEventListener('click',e=>{
 const target=e.target.closest('button[data-q]');if(!target)return;
 const [cmd,arg]=target.dataset.q.split(':');const i=Number(arg);
 if(cmd==='start'&&page===0){move(1);}
 else if(cmd==='model'&&(page===1||page===4)){
  const tickets=page===1?[...app.querySelectorAll('[data-strip]')].map(e=>({r:e.getBoundingClientRect(),t:e.textContent})):null;
  move(2);
  tickets?.forEach((a,i)=>animateToPoint(a.r,i,a.t));
 }
 else if(cmd==='vote'&&page===2&&Number.isInteger(i)&&i>=0&&i<5){
  const before=point(i)?.getBoundingClientRect();lastCount=count();votes[i]=!votes[i];render('[data-q="vote:'+i+'"]',false);animateToPoint(before,i);
 }
 else if(cmd==='all'&&page===2){
  if(count()===5)return;
  const before=votes.map((x,j)=>x?null:point(j)?.getBoundingClientRect());
  lastCount=count();votes=people.map(()=>true);render('[data-q="all"]',false);before.forEach((rect,j)=>animateToPoint(rect,j));
 }
 else if(cmd==='word'&&page===2&&Number.isInteger(i)&&i>=0&&i<3){picked=i;render('[data-q="word:'+i+'"]',false);}
 else if(cmd==='challenge'&&page===2){checked=null;solved=false;move(3);}
 else if(cmd==='check'&&page===3&&['yes','no'].includes(arg)){checked=arg;solved=arg==='yes';render('[data-q="check:'+arg+'"]',false);}
 else if(cmd==='finish'&&page===3&&solved){move(4);}
});
render();

})();
