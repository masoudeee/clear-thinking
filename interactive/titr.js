(()=>{
'use strict';
const app=document.querySelector('#titr');
const draftTitle='همه‌ی سانس‌های امشب با زیرنویس پخش شدند.';
const modelTitle='سانس ۲۱ با زیرنویس پخش شد. سانس ۱۹ بدون زیرنویس بود و هنوز گزارشی از وضعیت زیرنویس سانس ۲۳ نداریم.';
const firstChoices=['الان منتشرش می‌کنم','اول گزارش رو بررسی می‌کنم'];
const showtimes=['۱۹:۰۰','۲۱:۰۰','۲۳:۰۰'];
const statuses=['پخش شد · بدون زیرنویس','پخش شد · با زیرنویس','وضعیت زیرنویس گزارش نشده'];
const esc=s=>s.replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[k]));
let page=0, first=null, scope=null, evidence=null, row=null, draft='';
const b=(cmd,txt,cls='action',extra='')=>'<button type="button" class="'+cls+'" data-titr="'+cmd+'" '+extra+'>'+txt+'</button>';
const heading=t=>'<h1 id="titr-heading" tabindex="-1">'+t+'</h1>';
const top=()=>'<div class="top"><span>ایران‌تینکر · پرونده‌ی جمع‌بندی</span><a href="./">نقشه‌ی دوره</a></div>';
const screen=(n,body)=>top()+'<div class="progress" role="progressbar" aria-label="پیشرفت پرونده" aria-valuemin="0" aria-valuemax="6" aria-valuenow="'+n+'" style="grid-template-columns:repeat(6,1fr)">'+[1,2,3,4,5,6].map(i=>'<i aria-hidden="true" class="'+(i<=n?'past':'')+'"></i>').join('')+'</div><section class="page">'+body+'</section>';
const option=(cmd,label,active)=>b(cmd,label,'select','aria-pressed="'+active+'"');
const feedback=(msg,ok)=>'<p class="feedback'+(ok?'':' no')+'" role="status">'+msg+'</p>';
const tip=(content)=>'<details class="evidence-hint"><summary>راهنمای همین تصمیم</summary><p>'+content+'</p></details>';
const sources=()=>'<div class="draft-sources" aria-label="خلاصه‌ی دفتر اکران"><span>۱۹ · بدون زیرنویس</span><span>۲۱ · با زیرنویس</span><span>۲۳ · نامعلوم</span></div>';
const intro=()=>screen(1,'<div class="broadsheet"><p class="dateline">۰۰:۱۰ · میز دبیر کانال سینما · داستان خیالی</p>'+heading('تیتر را بفرستم؟')+'<p class="draft-title">'+draftTitle+'</p></div><p class="editor-lede">تصمیم انتشار این خبر با توست. اول می‌سنجی آیا دو سندی که داریم از تیتر پشتیبانی می‌کنن؛ بعد نسخه‌ی خودت رو می‌نویسی. هنوز سندها رو ندیدی. با همین اطلاعات تیتر رو می‌فرستی یا اول بررسی می‌کنی؟</p><div class="action-list">'+firstChoices.map((t,i)=>b('first:'+i,t,i===1?'action':'action secondary')).join('')+'</div><p class="private-note">این فقط تمرینه؛ چیزی منتشر نمی‌شه.</p>');
const chatCard=()=>'<div class="chat-doc"><small>پیام مدیر سالن · قبل از اکران</small><p>«اگر فایل زیرنویس تا ساعت هشت برسه، سانس ساعت ۲۱ رو با زیرنویس پخش می‌کنیم.»</p></div><div class="receipt"><span>رسید · فایل زیرنویس تحویل شد</span><time datetime="19:42">۱۹:۴۲</time></div>';
const scopePage=()=>screen(2,'<p class="kicker">سند ۱ · چت و رسید</p>'+heading('مدیر برای کدوم سانس وعده داده؟')+'<p class="editor-lede">تیتر درباره‌ی هر سه سانسه. برای اینکه ببینی پیام مدیر چقدر به این تیتر ربط داره، فعلا فقط بخون مدیر برای کدوم سانس وعده داده.</p>'+chatCard()+'<div class="action-list">'+option('scope:0','هر سه سانس امشب',scope===0)+option('scope:1','فقط سانس ساعت ۲۱',scope===1)+'</div>'+(scope===null?'':feedback(scope===1?'درست. فایل به‌موقع رسیده، اما مدیر فقط برای یک سانس وعده داده.':'دوباره پیام رو بخون. مدیر ساعت یک سانس رو گفته، نه کل برنامه‌ی امشب.',scope===1))+tip('در «اگر الف، آنگاه ب»، خودِ جمله می‌گه در صورت وقوع الف، دقیقا چه چیزی باید اتفاق بیفته. در این پیام، به ساعتِ داخل بخش دوم دقت کن.')+(scope===1?b('evidence','حالا چه چیزی واقعا ثبت شده؟'):''));
const evidencePage=()=>screen(3,'<p class="kicker">سند ۱ · وعده یا گزارش؟</p>'+heading('رسید فایل چه چیزی رو ثابت می‌کنه؟')+'<p class="editor-lede">حالا می‌خوایم بفهمیم شرطِ وعده برقرار شده یا نه. ساعت رسید رو با ساعتِ داخل پیام مقایسه کن. این رسید دقیقا تا کجا به ما جواب می‌ده؟</p>'+chatCard()+'<div class="action-list">'+option('ev:0','اینکه فایل تا قبل از هشت تحویل شده',evidence===0)+option('ev:1','اینکه زیرنویس واقعا روی پرده رفته',evidence===1)+'</div>'+(evidence===null?'':feedback(evidence===0?'درسته. وعده‌ی مدیر و رسید دلیل خوبی‌ان که انتظار داشته باشیم فیلم با زیرنویس پخش بشه؛ برای گزارشِ اتفاقی که افتاده، ثبت خودِ سانس رو می‌خوایم.':'رسید مربوط به تحویل فایله. نمی‌گه در سالن واقعا چه اتفاقی افتاده.',evidence===0))+tip('نباید «قرار بود پخش بشه» رو به جای «پخش شد» بنویسیم. هر سند پاسخِ یک سؤال مشخص رو می‌ده.')+(evidence===0?b('log','دفتر اکران رو باز کن'):''));
const logPage=()=>screen(4,'<p class="kicker">سند ۲ · دفتر اکران</p>'+heading('یک ردیف برای رد «همه»')+'<p class="editor-lede">رسید درباره‌ی فایل بود؛ دفتر اکران درباره‌ی چیزیه که در سالن پخش شد. تیتر می‌گه «همه‌ی سانس‌ها زیرنویس داشتن». روی ردیفی بزن که به‌تنهایی نشون می‌ده تیتر درست نیست.</p><div class="log-paper"><p class="log-label">ثبت اجرا · سه سانس امشب</p>'+showtimes.map((t,i)=>b('row:'+i,'<time>'+t+'</time><span class="'+(i===2?'unverified':'')+'">'+statuses[i]+'</span>','log-row','aria-pressed="'+(row===i)+'"')).join('')+'</div>'+(row===null?'':feedback(['سانس ۱۹ یک مورد خلافه. یک سانسِ بدون زیرنویس برای رد «همه» کافیه.','سانس ۲۱ با زیرنویس بوده. این ردیف با تیتر سازگاره، ولی درباره‌ی بقیه چیزی نمی‌گه.','برای سانس ۲۳ گزارش نداریم. ندانستنِ یک چیز با دانستنِ خلافش فرق داره.'][row],row===0))+tip('برای رد «همه» دنبال یک مورد بگرد که قطعا خلاف تیتره. سطرِ نامعلوم، مورد خلاف نیست.')+(row===0?b('write','برو به میز انتشار'):''));
const writePage=()=>screen(5,'<p class="kicker">میز انتشار · کار تو</p>'+heading('حالا گزارش رو دقیق کن')+'<p class="editor-lede">خواننده دفتر اکران رو ندیده. برای اون یک یا دو جمله بنویس: کدوم سانس زیرنویس داشت، کدوم نداشت و درباره‌ی کدوم هنوز خبری نداریم؟ لازم نیست برای مورد نامعلوم حدس بزنی یا تیتر جذاب بسازی.</p>'+sources()+'<form class="draft-form" id="titr-draft"><label for="draft-input">نسخه‌ی تو</label><textarea id="draft-input" name="draft" required maxlength="420" rows="3" placeholder="گزارش کوتاه خودت رو اینجا بنویس…">'+esc(draft)+'</textarea><p class="private-note">این متن جایی ارسال یا منتشر نمی‌شه.</p><button class="action" type="submit">مقایسه با یک نسخه‌ی پیشنهادی</button></form>');
const finish=()=>screen(6,'<p class="kicker">پایان پرونده</p>'+heading('متن تازه رو با سند بسنج')+'<p class="editor-lede">تصمیم اول تو: <strong>'+firstChoices[first]+'</strong></p><p class="compare-note"><small>نسخه‌ی تو</small>'+esc(draft)+'</p><p class="compare-note"><small>یک نسخه‌ی قابل‌دفاع</small>'+modelTitle+'</p><p class="editor-lede">قرار نیست متن‌ها یکسان باشن. هدف اینه که خواننده همون چیزی رو بفهمه که از دفتر اکران می‌دونیم. متن خودت رو با این سه سؤال بسنج:</p><ul class="compare-check"><li>نوشته‌ای کدوم سانس با زیرنویس پخش شد؟</li><li>سانسِ بدون زیرنویس رو هم آورده‌ای؟</li><li>روشنه که درباره‌ی سانس ۲۳ هنوز گزارش نداریم؟</li></ul>'+b('edit','برگشت و اصلاح متن','action secondary')+'<a class="action secondary" href="./">نقشه‌ی دوره</a>');
function render(focus='',jump=true){
 app.innerHTML=[intro,scopePage,evidencePage,logPage,writePage,finish][page]();
 if(jump)window.scrollTo(0,0);else app.querySelector('.page')?.classList.add('still');
 if(focus)app.querySelector(focus)?.focus({preventScroll:jump});
}
function move(n){page=n;render('#titr-heading');}
app.addEventListener('click',e=>{
 const target=e.target.closest('button[data-titr]');if(!target)return;
 const [cmd,arg]=target.dataset.titr.split(':');const i=Number(arg);
 if(cmd==='first'&&page===0&&(i===0||i===1)){first=i;move(1);}
 else if(cmd==='scope'&&page===1&&(i===0||i===1)){scope=i;render('[data-titr="scope:'+i+'"]',false);}
 else if(cmd==='evidence'&&page===1&&scope===1){move(2);}
 else if(cmd==='ev'&&page===2&&(i===0||i===1)){evidence=i;render('[data-titr="ev:'+i+'"]',false);}
 else if(cmd==='log'&&page===2&&evidence===0){move(3);}
 else if(cmd==='row'&&page===3&&Number.isInteger(i)&&i>=0&&i<3){row=i;render('[data-titr="row:'+i+'"]',false);}
 else if(cmd==='write'&&page===3&&row===0){move(4);}
 else if(cmd==='edit'&&page===5){move(4);}
});
app.addEventListener('submit',e=>{
 if(page!==4||e.target.id!=='titr-draft')return;
 e.preventDefault();
 const field=e.target.elements.draft;
 draft=field.value.trim();
 if(!draft){field.setCustomValidity('بر اساس دفتر اکران یک جمله بنویس.');field.reportValidity();return;}
 move(5);
});
app.addEventListener('input',e=>{if(e.target.id==='draft-input')e.target.setCustomValidity('');});
render();
})();
