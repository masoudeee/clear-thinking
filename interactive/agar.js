(()=>{
'use strict';
const app=document.querySelector('#agar');
const b=(cmd,txt,cls='action',extra='')=>'<button type="button" class="'+cls+'" data-agar="'+cmd+'" '+extra+'>'+txt+'</button>';
const heading=t=>'<h1 id="agar-heading" tabindex="-1">'+t+'</h1>';
const top=()=>'<div class="top"><span>ایران‌تینکر · پایه‌های منطق</span><a href="./">نقشه‌ی دوره</a></div>';
const screen=(n,body)=>top()+'<div class="progress" role="progressbar" aria-label="پیشرفت درس" aria-valuemin="0" aria-valuemax="7" aria-valuenow="'+n+'">'+[1,2,3,4,5,6,7].map(i=>'<i aria-hidden="true" class="'+(i<=n?'past':'')+'"></i>').join('')+'</div><section class="page">'+body+'</section>';
const svg='<svg class="projector" aria-hidden="true" viewBox="0 0 220 145" fill="none"><path fill="#ffd26430" d="M170 58L14 12v117l156-48z"/><path stroke="#ffd264" stroke-width="2" d="m169 56-153-44m153 69L18 129"/><path fill="#263635" stroke="#f4dc9e" stroke-width="3" d="M142 76h73v40h-73zM131 84l11-6v31l-11-6z"/><circle cx="163" cy="61" r="15" fill="#172527" stroke="#f4dc9e" stroke-width="3"/><circle cx="195" cy="53" r="21" fill="#172527" stroke="#f4dc9e" stroke-width="3"/><path d="M161 67l7-9m22 3 10-13m-36 58h33" stroke="#f4dc9e" stroke-width="2"/><path d="M177 116v16m-23 13 23-13 22 13" stroke="#f4dc9e" stroke-width="3"/></svg>';
const rule='«اگر تا ساعت هشت فایل زیرنویسِ تازه برسه، سانس امشب رو با زیرنویس پخش می‌کنیم.»';
const digits='۰۱۲۳۴۵۶۷۸۹', fa=x=>String(x).replace(/\d/g,d=>digits[d]);
let page=0, arrive=false, show=false, judged=new Set(), answer=null, picked=null, sentence=null, connective=0;
const connectives=[
 {word:'و',text:'فایل رسیده و فیلم با زیرنویس پخش شده.',why:'این جمله وقتی درسته که هر دو بخش درست باشن.'},
 {word:'یا',text:'فایل رسیده یا فیلم با زیرنویس پخش شده.',why:'در این درس «یا» رو به معنی دست‌کم یکی می‌گیریم؛ اگر هر دو درست باشن، باز هم این جمله درسته.'},
 {word:'نه',text:'فایل نرسیده.',why:'«نه» (یا «نـ» در «نرسیده») یک گزاره رو نفی می‌کنه: اگر «فایل رسیده» درست باشه، «فایل نرسیده» نادرسته و برعکس.'},
 {word:'اگر',text:'اگر فایل رسیده باشه، فیلم با زیرنویس پخش می‌شه.',why:'در اینجا قرار نیست بگیم هر دو اتفاق افتاده‌اند؛ داریم می‌گیم در صورتِ رسیدن فایل، چه اتفاقی می‌افته.'}
];
const primer=()=>screen(1,'<p class="kicker">پیش‌درس ۱ از ۳ · از جمله تا شرط</p>'+heading('گزاره یعنی چی؟')+'<p class="lede">در این درس با جمله‌هایی کار داریم که چیزی می‌گن و می‌تونن درست یا نادرست باشن. به چیزی که این جمله بیان می‌کنه «گزاره» می‌گیم. لازم نیست از قبل بدونیم درسته یا نه.</p><p class="action-line">کدوم جمله چیزی رو بیان می‌کنه که بشه درستی‌اش رو سنجید؟</p><div class="primer-choices">'+b('sentence:told','فایل رسید.','select','aria-pressed="'+(sentence==='told')+'"')+b('sentence:asked','فایل رسید؟','select','aria-pressed="'+(sentence==='asked')+'"')+'</div>'+(sentence?'<p class="feedback'+(sentence==='asked'?' no':'')+'" role="status">'+(sentence==='asked'?'این جمله داره می‌پرسه؛ خودش نمی‌گه فایل رسیده یا نه.':'«فایل رسید» یک گزاره است. اگر فایل نرسیده باشه، این گزاره نادرسته؛ هنوز گزاره است.')+'</p>':'')+b('connectives','حالا چند گزاره رو ترکیب کنیم')+b('skip','مرور نمی‌خوام؛ برو به تمرین','action secondary'));
const operators=()=>{const c=connectives[connective];return screen(2,'<p class="kicker">پیش‌درس ۲ از ۳ · منطق گزاره‌ها</p>'+heading('با «و» و «اگر» چی عوض می‌شه؟')+'<p class="lede">منطق گزاره‌ها می‌پرسه درست یا نادرست بودن یک جمله‌ی مرکب چطور به بخش‌هاش بستگی داره و از اون چه نتیجه‌ای می‌شه گرفت. واژه‌هایی مثل «و»، «یا»، «نه» و «اگر» رو <strong>ادات منطقی</strong> می‌گیم.</p><div class="operator-tabs" role="group" aria-label="ادات منطقی">'+connectives.map((o,i)=>b('operator:'+i,o.word,'select','aria-pressed="'+(i===connective)+'"')).join('')+'</div><div class="term operator-example" aria-live="polite"><strong>'+c.text+'</strong><p>'+c.why+'</p></div><p class="lede">با همان دو موضوع، «رسیدن فایل» و «پخش زیرنویس»، جمله‌های متفاوتی می‌سازیم. این درس فقط روی «اگر» تمرکز داره.</p>'+b('conditional','از «اگر» به «آنگاه»')+b('primer','برگشت به گزاره','action secondary'))};
const conditional=()=>screen(3,'<p class="kicker">پیش‌درس ۳ از ۳ · گزاره‌ی شرطی</p>'+heading('«اگر الف، آنگاه ب» یعنی چی؟')+'<p class="lede">یعنی در هر حالتی که «الف» برقرار باشه، «ب» هم باید برقرار باشه. «آنگاه» یعنی «در اون صورت» و در گفت‌وگوی روزمره اغلب گفته نمی‌شه.</p><div class="clause-pair"><p><small>اگر · شرط</small><strong>تا شش برسی</strong></p><p><small>آنگاه · کاری که وعده داده شده</small><strong>بلیتت رو نگه می‌دارم.</strong></p></div><div class="term"><strong>یک نمونه‌ی حل‌شده</strong><p>تا شش رسیدی، اما بلیتت رو نگه نداشتم: به وعده‌ام عمل نکردم. اگر نرسیدی، تعهدی ندادم که بلیتت رو نگه دارم.</p></div><p class="lede"><strong>حالا چه کار می‌کنیم؟</strong> در تابلوی اکران، شرط و نتیجه رو جدا عوض می‌کنیم تا پیدا کنیم چه حالتی نشون می‌ده مدیر به وعده‌اش عمل نکرده.</p>'+b('story','بریم سراغ وعده‌ی مدیر سینما')+b('connectives','برگشت به ادات','action secondary'));
const state=()=>Number(arrive)*2+Number(show);
const cases=[
 'فایل نرسید؛ زیرنویس نمایش داده نشد. وعده فقط برای حالتی بود که فایل برسد.',
 'فایل تازه نرسید، اما می‌شد از یک فایل قبلی استفاده کرد. این حالت وعده را نقض نمی‌کند.',
 'فایل به‌موقع رسید، ولی فیلم بدون زیرنویس پخش شد. شرط برقرار بود و مدیر به وعده‌اش عمل نکرد.',
 'فایل رسید و زیرنویس نمایش داده شد. این همان حالتی است که مدیر وعده داده بود.'
];
const intro=()=>screen(4,'<div class="cinema-hero"><p class="kicker">یک شب · یک سانس · یک وعده</p>'+heading('وعده‌ی مدیر سینما')+'<span class="clock" aria-hidden="true">۲۰:۰۰</span>'+svg+'</div><p class="cinema-ticket">مدیر سالن '+rule+'</p><p class="lede">تو چهار حالت شب اکران رو می‌سازی. ببین در کدوم حالت می‌شه به مدیر گفت: «به وعده‌ات عمل نکردی.»</p>'+b('lab','تابلوی اکران رو باز کن'));
const flip=(which,title,label,on)=>b('flip:'+which,'<span>'+title+'</span><strong><i class="lamp" aria-hidden="true"></i>'+label+'</strong>','cinema-switch','aria-pressed="'+on+'"');
const feedback=()=>answer?'<p class="feedback'+(answer.ok?'':' no')+'" id="if-feedback" role="status"><strong>'+(answer.ok?'درست گفتی. ':'یک بار دیگه نگاه کن. ')+'</strong>'+cases[state()]+'</p>':'';
const lab=()=>screen(5,'<p class="kicker">تمرین · میز اکران</p>'+heading('در کدام حالت مدیر به وعده‌اش عمل نکرده؟')+'<p class="cinema-ticket">'+rule+'</p><div class="switchboard" aria-label="تغییر وضعیت فایل و نمایش">'+flip(0,'فایل تا ساعت هشت',arrive?'رسید':'نرسید',arrive)+flip(1,'نمایش فیلم',show?'با زیرنویس':'بدون زیرنویس',show)+'</div><div class="preview-screen" aria-label="'+(show?'پرده‌ی سینما با زیرنویس':'پرده‌ی سینما بدون زیرنویس')+'"><span class="screen-caption'+(show?'':' absent')+'">'+(show?'«از اولش هم قرار نبود بمونه.»':'بدون زیرنویس')+'</span></div><div class="answer-row">'+b('judge:yes','وعده نقض شد','select')+b('judge:no','وعده نقض نشد','select')+'</div>'+feedback()+'<div class="readiness">'+fa(judged.size)+' از ۴ حالت بررسی شد. با دو دکمه‌ی بالا حالت رو عوض کن.</div><div class="cases" role="group" aria-label="رفتن به هر حالت">'+cases.map((_,i)=>b('case:'+i,'حالت '+fa(i+1)+(judged.has(i)?'<span class="case-symbol">'+(i===2?'نقض':'نقض نیست')+'</span>':''),'case-cell','aria-pressed="'+(state()===i)+'" data-broken="'+(i===2)+'"')).join('')+'</div>'+b('transfer','یک موقعیت تازه','action',judged.size===4?'':'disabled'));
const transfer=()=>screen(6,'<p class="kicker">تمرین تازه · بیرون از اتاق نمایش</p>'+heading('اسمش توی فهرسته')+'<p class="cinema-ticket">مسئول ورودی: «اگر بلیت رزرو کرده باشی، اسمت توی فهرسته.»</p><p class="lede">اسم لیلا توی فهرسته. فقط از این دو جمله می‌شه نتیجه گرفت که حتما بلیت رزرو کرده؟</p><div class="answer-row">'+b('pick:yes','آره، حتما رزرو کرده','select')+b('pick:no','نه، حتما نمی‌شه گفت','select')+'</div>'+(picked?'<p class="feedback'+(picked==='yes'?' no':'')+'" role="status">'+(picked==='yes'?'این شرط نمی‌گه فقط رزروکننده‌ها در فهرستن. شاید اسم لیلا به‌عنوان مهمان اضافه شده.':'درسته. رزرو برای ورود اسم به فهرست کافیه، ولی ممکنه راه دیگه‌ای هم وجود داشته باشه.')+'</p>':'')+(picked==='no'?b('finish','جمع‌بندی'):''));
const finish=()=>screen(7,'<p class="kicker">پایان · جمع‌بندی</p>'+heading('اگر… آنگاه')+'<p class="term"><strong>گزاره‌ی شرطی:</strong> «اگر الف، آنگاه ب». برای نقضش باید حالتی پیدا کنیم که الف اتفاق افتاده، اما ب اتفاق نیفتاده.</p><p class="lede">حواس‌جمع: «اگر الف، آنگاه ب» به‌خودیِ خود نمی‌گه «اگر ب، آنگاه الف». در داستان فهرست، لیلا می‌تونست مهمان باشه.</p>'+'<a class="action" href="titr.html">امتحانش در پرونده‌ی پایانی</a>'+b('again','برگرد به تابلوی اکران','action secondary')+'<a class="action secondary" href="./">نقشه‌ی دوره</a>');
function render(focus='',jump=true){
 app.innerHTML=[primer,operators,conditional,intro,lab,transfer,finish][page]();
 if(jump)window.scrollTo(0,0);else app.querySelector('.page')?.classList.add('still');
 if(focus)app.querySelector(focus)?.focus({preventScroll:jump});
}
function move(n){page=n;render('#agar-heading');}
app.addEventListener('click',e=>{
 const target=e.target.closest('button[data-agar]');if(!target||target.disabled)return;
 const [cmd,arg]=target.dataset.agar.split(':');const i=Number(arg);
 if(cmd==='sentence'&&page===0&&['told','asked'].includes(arg)){sentence=arg;render('[data-agar="sentence:'+arg+'"]',false);}
 else if(cmd==='primer'&&page===1){move(0);}
 else if(cmd==='connectives'&&(page===0||page===2)){move(1);}
 else if(cmd==='operator'&&page===1&&Number.isInteger(i)&&i>=0&&i<connectives.length){connective=i;render('[data-agar="operator:'+i+'"]',false);}
 else if(cmd==='conditional'&&page===1){move(2);}
 else if(cmd==='story'&&page===2){move(3);}
 else if((cmd==='lab'&&page===3)||(cmd==='skip'&&page===0)){move(4);}
 else if(cmd==='flip'&&page===4&&(i===0||i===1)){if(i===0)arrive=!arrive;else show=!show;answer=null;render('[data-agar="flip:'+i+'"]',false);}
 else if(cmd==='case'&&page===4&&Number.isInteger(i)&&i>=0&&i<4){arrive=i>=2;show=i%2===1;answer=null;render('[data-agar="case:'+i+'"]',false);}
 else if(cmd==='judge'&&page===4&&['yes','no'].includes(arg)){const ok=(arg==='yes')===(arrive&&!show);answer={ok};if(ok)judged.add(state());render('[data-agar="judge:'+arg+'"]',false);}
 else if(cmd==='transfer'&&page===4&&judged.size===4){picked=null;move(5);}
 else if(cmd==='pick'&&page===5&&['yes','no'].includes(arg)){picked=arg;render('[data-agar="pick:'+arg+'"]',false);}
 else if(cmd==='finish'&&page===5&&picked==='no'){move(6);}
 else if(cmd==='again'&&page===6){move(4);}
});
render();
})();
