'use strict';
const stage=document.getElementById('stage');
const names=['سارا','کیان','نازنین'];
const comments=['بعدِ دو فصل، این شد پایانش؟','من هنوز باورم نمی‌شه آخرش اون‌طوری شد.','از نیمه‌ی قسمت آخر دیگه نگاش نکردم.'];
const sources=['همان گروه · ساعت ۲۲:۰۸','همان گروه · ساعت ۲۲:۱۱','همان گروه · ساعت ۲۲:۱۴'];
const opts=['همه‌ی بیننده‌ها از پایان سریال بدشان آمد.','سه نفر از گروه ما از پایان سریال ناراضی بودند.','هیچ‌کس از پایان سریال خوشش نیامد.'];
const word='۰۱۲۳۴۵۶۷۸۹';
const fa=n=>String(n).replace(/\d/g,d=>word[d]);
let page=0, seen=new Set(), wrong=-1, done=false;
try{done=localStorage.getItem('iranthinker-pulse-badge')==='yes';}catch{}
const art=(mode='bold')=>'<svg class="art" aria-hidden="true" focusable="false" viewBox="0 0 190 190" fill="none" xmlns="http://www.w3.org/2000/svg"><g stroke="#251534" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M22 188q7-41 47-49l54 1q43 12 51 48" fill="#6d43d2"/><path d="M66 144q14 11 33 12 17-3 31-15l-18 29-19-11-18 13z" fill="#b9f383"/><path d="M79 119l-3 27q18 17 42 0l-2-29z" fill="#ffb38f"/><g class="char-face"><path d="M57 83q-17-13-19 6-1 16 19 18m70-25q20-10 18 10-1 13-16 17" fill="#f3a681"/><path d="M50 54q2-36 45-36 43 2 41 43l-4 44q-8 30-38 34-28-3-39-29z" fill="#ffd0a6"/><path d="M47 88Q33 74 40 48l-8-7 14-7-2-12 17 5 5-12 20 5q16-10 35 0l12 10 18 1-8 12q14 15 0 45l-10 6-6-33-14 3 2-17-19 14-4-10-28 15-3 24z" fill="#2b214c"/><path d="M56 48q8-11 20-12m12 6q19-8 35-8" stroke="#7662b8"/><path d="M65 '+(mode==='shy'?'84':'77')+'l15 '+(mode==='shy'?'-6':'4')+'m25 '+(mode==='shy'?'-4':'-1')+' 15 '+(mode==='shy'?'6':'-5')+'" stroke="#2b214c"/>'+(mode==='shy'?'<path d="M69 94q7-6 14 0m21 0q7-6 14 0M87 112q9 5 16 0"/><path d="M57 104l10-3m50 3 10 3" stroke="#eb7e8d"/>':'<path d="M67 93q8-8 17 0m20 0q9-8 17 0"/><path d="M85 109q14 6 24-1-3 13-13 12-8-1-11-11" fill="#a44f76"/><path d="M59 102l8-2m53 3 8 2" stroke="#eb7e8d"/>')+'</g><g class="char-phone"><path d="M116 176q8-30 28-29l30 8 1 32" fill="#ffb38f"/><rect x="131" y="106" width="38" height="65" rx="8" transform="rotate(13 150 138)" fill="#cbfb83"/><path d="M145 118h1m8 2h1m-15 35 13 3" stroke="#392943"/></g></g><path d="M20 60v-13m-7 7h15m138 24v-17m-8 8h17" stroke="'+(mode==='shy'?'#7736be':'#fff7ca')+'" stroke-width="4" stroke-linecap="round"/></svg>';
const action=(a,t,cls='action',extra='')=>'<button type="button" class="'+cls+'" data-action="'+a+'" '+extra+'>'+t+'</button>';
const headline=t=>'<h1 id="pulse-heading" tabindex="-1">'+t+'</h1>';
const frame=(body,step)=>'<div class="top"><span>ایران‌تینکر · تفکر نقادانه</span>'+(step?action('map','نقشه','quiet'):'<a class="quiet" href="./">دوره‌ی اصلی</a>')+'</div>'+(step?'<div class="progress" role="progressbar" aria-label="پیشرفت این درس" aria-valuemin="0" aria-valuemax="4" aria-valuenow="'+step+'">'+[1,2,3,4].map(i=>'<i aria-hidden="true" class="'+(i===step?'now':i<step?'done':'')+'"></i>').join('')+'</div>':'')+'<section class="panel enter">'+body+'</section>';
const map=()=>frame('<div class="scene map-cover"><div class="map-copy"><p class="kicker">نمونه‌ی متحرک · یک دقیقه</p>'+headline('یک ادعا،<br>سه کامنت')+'</div>'+art()+'</div><p class="sub">از چت گروه شروع می‌کنیم. ببین مانی از کجا می‌داند «همه» چی فکر می‌کنند.</p><div class="map-route">'+action('start','<span class="node-icon" aria-hidden="true">▶</span><span class="label">همه گفتن؟!<small>'+(done?'نشان گرفتی · دوباره بازی کن':'شروع داستان · چت سریال‌بازها')+'</small></span>','map-node')+'<a class="map-node old" href="./"><span class="node-icon" aria-hidden="true">✦</span><span class="label">نقشه‌ی دوره‌ی اصلی<small>۹ قدم · نسخه‌ی قبلی</small></span></a></div>',0);
const opening=()=>frame('<p class="kicker">صحنه‌ی ۱ · خودِ ادعا</p>'+headline('مانی خبر دارد!')+'<div class="scene poster"><div class="lines" aria-hidden="true"></div><div class="speech"><small>مانی · چت سریال‌بازها</small>«همه از پایان سریال متنفرن!»</div>'+art()+'</div><p class="sub">لیلا: «همه؟ از کجا فهمیدی؟»</p>'+action('chat','چت رو باز کن'),1);
const chat=()=>frame('<p class="kicker">صحنه‌ی ۲ · پشتِ ادعا</p>'+headline('«همه» از کجا اومد؟')+'<p class="sub">روی هر سه کامنت بزن تا ببینی مانی به چی تکیه کرده.</p><div class="sample"><div class="sample-head"><span>گروه سریال‌بازها</span><span aria-live="polite">'+fa(seen.size)+' از ۳ دیده شد</span></div><div class="comments">'+comments.map((c,i)=>action('comment:'+i,'<span class="avatar" aria-hidden="true">'+names[i].slice(0,1)+'</span><span>'+names[i]+': «'+c+'»'+(seen.has(i)?'<small class="mark">'+sources[i]+'</small>':'')+'</span>','comment','aria-pressed="'+seen.has(i)+'"')).join('')+'</div></div>'+action('rewrite','حالا ادعای مانی رو دقیق‌تر بنویس','action',seen.size<3?'disabled':''),2);
const rewrite=()=>frame('<p class="kicker">صحنه‌ی ۳ · بازنویسی</p>'+headline('مانی چی می‌تونه بگه؟')+'<p class="question-card">هر سه کامنت منفی‌ان، ولی هر سه از یک گروه اومدن. کدوم جمله دقیقا به اندازه‌ی همین شواهده؟</p><div class="options">'+opts.map((t,i)=>action('pick:'+i,t,'option')).join('')+'</div>'+(wrong>=0?'<p class="result" id="pulse-retry" tabindex="-1">این جمله هنوز درباره‌ی همه‌ی بیننده‌ها حکم می‌ده. شواهد مانی فقط از سه نفر توی گروهشه.</p>':''),3);
const finish=()=>frame('<p class="kicker">پایان · نتیجه عوض شد</p>'+headline('همه شد… سه نفر!')+'<div class="scene finish"><span aria-hidden="true" class="confetti">✦</span><p class="speech">مانی: «خب… سه نفر از گروه خودمون.»</p>'+art('shy')+'</div><div class="badge mark"><b aria-hidden="true">✷</b> نشان «به اندازه‌ی شاهد»</div><p class="sub">مشکل این نبود که کامنت‌ها واقعی نبودن. از نظر سه نفر نمی‌شه درباره‌ی همه حکم داد.</p><div class="end-actions">'+action('start','دوباره بازی کن')+action('map','برگشت به نقشه','action secondary')+'</div>',4);
function render(focus='',scroll=true){
 stage.innerHTML=[map,opening,chat,rewrite,finish][page]();
 if(scroll)window.scrollTo(0,0);
 if(focus)stage.querySelector(focus)?.focus({preventScroll:scroll});
}
stage.addEventListener('click',e=>{
 const b=e.target.closest('button[data-action]');if(!b||b.disabled)return;
 const [cmd,arg]=b.dataset.action.split(':');const i=Number(arg);
 if(cmd==='map'){page=0;render('#pulse-heading');}
 else if(cmd==='start'){page=1;seen.clear();wrong=-1;render('#pulse-heading');}
 else if(cmd==='chat'&&page===1){page=2;render('#pulse-heading');}
 else if(cmd==='comment'&&page===2&&Number.isInteger(i)&&i>=0&&i<comments.length&&!seen.has(i)){seen.add(i);render('[data-action="comment:'+i+'"]',false);}
 else if(cmd==='rewrite'&&page===2&&seen.size===3){page=3;render('#pulse-heading');}
 else if(cmd==='pick'&&page===3&&Number.isInteger(i)&&i>=0&&i<opts.length){if(i===1){done=true;try{localStorage.setItem('iranthinker-pulse-badge','yes');}catch{}page=4;render('#pulse-heading');}else{wrong=i;render('#pulse-retry',false);}}
});
render();
