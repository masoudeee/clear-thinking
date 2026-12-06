'use strict';
const app = document.querySelector('#app');
const numbers = '۰۱۲۳۴۵۶۷۸۹';
const fa = x => String(x).replace(/[0-9]/g, i => numbers[i]);
const base = 'https://history.state.gov/historicaldocuments/frus1943CairoTehran/';
const labels = ['حدس اول','سندها','بازنگری','جمع‌بندی'];
const first = [
  'ایران در شکل‌گیری اعلامیه نقشی نداشت.',
  'ایران در تصمیم‌گیری هم‌پای سه دولت بود.',
  'از روی امضاها به‌تنهایی نمی‌شود فهمید ایران چه نقشی داشت.'
];
const last = [
  'نه، ایران فقط بعد از تصمیم سه دولت در جریان قرار گرفت.',
  'ایران درخواستش را مطرح کرد، اما این سندها نشان نمی‌دهند که به اندازه‌ی سه دولت در تصمیم نهایی اختیار داشت.',
  'ایران درخواستش را مطرح کرد، پس به اندازه‌ی سه دولت در تصمیم نهایی اختیار داشت.'
];
const docs = [
  {title:'اعلامیه‌ی سه دولت', cue:'چه کسی پای متن نهایی را امضا کرد؟', meta:'سند عمومی · ۱ دسامبر ۱۹۴۳', url:base+'d419', body:'آمریکا، بریتانیا و شوروی در متن نهایی از حفظ استقلال، حاکمیت و تمامیت ارضی ایران سخن گفتند. زیر متن، نام چرچیل، استالین و روزولت آمده است. نماینده‌ای از ایران در فهرست امضاکنندگان نیست.', prompt:'این متن به پرسشِ «چه کسی امضا کرد؟» جواب می‌دهد. برای اینکه بفهمی چه کسی درخواست را مطرح کرد، باید سراغ نوع دیگری از سند بروی.'},
  {title:'گزارش لوئیس دریفوس', cue:'پیش از امضا چه چیزی از طرف ایران مطرح شد؟', meta:'گزارش محرمانه‌ی نماینده‌ی آمریکا · ۹ دسامبر ۱۹۴۳', url:base+'d515', body:'دریفوس می‌نویسد علی سهیلی، نخست‌وزیر ایران، خواسته بود کنفرانس درباره‌ی ایران اعلامیه‌ای صادر کند. سهیلی سه موضوع را طرح کرده بود: به‌رسمیت‌شناختن کمک ایران در جنگ، تأیید تعهدها درباره‌ی استقلال و تمامیت ارضی، و توجه به نیازهای اقتصادی ایران پس از جنگ. دریفوس همچنین می‌گوید یک پیش‌نویس به وزیر خارجه‌ی ایران داده شد و او متن نهایی را پس از مشورت با نخست‌وزیر پذیرفت.', prompt:'خواستنِ صدور یک متن و پذیرفتن نسخه‌ی نهایی دو کار متفاوت‌اند. این گزارش برای هر دو شاهد دارد، اما آیا برای اختیار برابر بر کلمات متن هم شاهد دارد؟'},
  {title:'یادداشت جان جرنگن', cue:'متنی که به امضا رسید چگونه شکل گرفت؟', meta:'یادداشت داخلی یکی از اعضای هیئت آمریکا · ۳ دسامبر ۱۹۴۳', url:base+'d420', body:'جرنگن هم درخواست سهیلی را ثبت می‌کند. او می‌گوید خودش با نظر ژنرال هرلی پیش‌نویسی کوتاه‌تر تهیه کرد که مبنای اعلامیه شد. به روایت او، متن پس از اصلاح و طرح نزد طرف‌های بریتانیایی و شوروی به امضای رهبران سه کشور رسید و بعد متن امضاشده را به وزارت خارجه‌ی ایران نشان دادند.', prompt:'این روایت نقش پیشنهاددهنده را از نقش تهیه‌کننده‌ی پیش‌نویس و امضاکنندگان جدا می‌کند. یادداشت و گزارش قبلی هر دو از هیئت آمریکا آمده‌اند؛ یکی را تأیید مستقل دیگری حساب نکن.'}
];
const feedback = [
  ['«فقط بعد از تصمیم» با گزارش‌ها جور درنمی‌آید.', 'هر دو گزارش، طرح درخواست سهیلی را پیش از امضای اعلامیه ثبت کرده‌اند. اینکه ایران متن امضاشده را بعدا پذیرفت، آن نقش قبلی را حذف نمی‌کند.'],
  ['فرقِ دخالت با اختیار برابر را نگه داشتی.', 'درخواست سهیلی در گزارش‌ها ثبت شده و بخش‌هایی از خواسته‌هایش در متن دیده می‌شود. از این هم‌پوشانی نمی‌شود فهمید اگر ایران درخواست نمی‌کرد چه می‌شد، یا در چانه‌زنی نهایی چقدر قدرت داشت.'],
  ['این نتیجه یک گام بیشتر از سندها برمی‌دارد.', 'درخواست ایران در گزارش‌ها هست؛ اما طرح درخواست، به‌خودی‌خود، نشانه‌ی اختیار برابر در نوشتن یا تصویب متن نیست. برای ادعای دوم دنبال شاهدِ جداگانه بگرد.']
];
const next = [
  ['تمرین بعدی: ترتیب اتفاق‌ها', 'در همین پرونده، یک خط زمانی کوتاه بکش: درخواست، تهیه‌ی پیش‌نویس، امضا و پذیرش. کدام کار پیش از کدام انجام شد و هر ادعا را از کدام سند می‌دانی؟'],
  ['تمرین بعدی: استقلال منابع', 'اگر دو گزارش از یک هیئت دیپلماتیک باشند، برای سنجیدن برداشت آن هیئت سراغ چه صدای دیگری می‌روی؟ مثلا گزارش ایرانیِ همان روز یا یادداشت مذاکره‌کننده‌ی یکی از دو طرف دیگر چه چیز متفاوتی می‌تواند به پرونده اضافه کند؟'],
  ['تمرین بعدی: ادعا و شاهد', 'برای ادعای «اختیار برابر» یک شاهد لازم نام ببر: مثلا صورت‌جلسه‌ای که روشن کند نماینده‌ی ایران حق تغییر یا رد متن را داشته. آیا سندی که خواندی چنین چیزی نشان می‌دهد؟']
];
const demoFirst=['دقیقا دو نفر در اتاق‌اند.','دست‌کم دو نفر در اتاق‌اند.'];
const demoLast=['دقیقا سه نفر در اتاق‌اند.','دست‌کم سه نفر در اتاق‌اند.'];
const fresh = () => ({page:'welcome',demoStart:null,demoEnd:null,initial:null,answer:null,seen:[],doc:null});
let s=fresh();
const button=(label,action,style='secondary')=>'<button type="button" class="'+style+'" data-act="'+action+'">'+label+'</button>';
const card=(title, sub, act, mark='')=>'<button type="button" class="card" data-act="'+act+'"><span><span class="card-main">'+title+'</span>'+(sub?'<small>'+sub+'</small>':'')+'</span>'+(mark?'<span class="pill">'+mark+'</span>':'')+'</button>';
const steps=i=>'<nav class="steps" aria-label="مسیر پرونده">'+labels.map((x,j)=>'<span class="step '+(j===i?'now':j<i?'done':'')+'"'+(j===i?' aria-current="step"':'')+'>'+x+'</span>').join('')+'</nav>';
const title=(t,p='')=>'<h2 id="heading" tabindex="-1">'+t+'</h2>'+(p?'<p class="intro">'+p+'</p>':'');
const section=(i,body)=>'<div class="section">'+steps(i)+body+'</div>';
const link=(d,label='متن اصلی سند')=>'<a href="'+d.url+'" target="_blank" rel="noopener noreferrer">'+label+'</a>';
const scene = wide => {
  const people = [0,1,2].map((i)=>'<g transform="translate('+(55+73*i)+' 0)" fill="'+(['#4a6755','#778a59','#675749'][i])+'"><circle cx="0" cy="48" r="13"/><path d="M-23 96v-9a23 23 0 0 1 46 0v9Z"/></g>').join('');
  return '<figure class="demo-frame"><svg viewBox="'+(wide?'0 0 256 112':'25 0 134 112')+'" role="img" aria-label="'+(wide?'در قاب بازتر، سه نفر دیده می‌شوند.':'در قاب اول، دو نفر دیده می‌شوند.')+'"><rect width="256" height="112" fill="#e1e8c9"/><path d="M0 96h256" stroke="#69816a" opacity=".55"/><rect x="10" y="12" height="15" width="236" rx="4" fill="#cbd5b1"/>'+people+'</svg><figcaption>'+(wide?'قاب بازتر · تصویر آموزشی':'قاب اول · تصویر آموزشی')+'</figcaption></figure>';
};
const practice = (n,body) => '<section class="section"><p class="eyebrow">راهنمای شروع · '+fa(n)+' از ۳</p>'+body+'</section>';
const views={
 welcome:()=>'<section class="section welcome"><p class="eyebrow">راهنمای شروع · کمتر از یک دقیقه</p><h1 id="heading" tabindex="-1">اینجا چه کار می‌کنی؟</h1><p class="intro">یک ماجرا را از چند زاویه می‌بینی و خودت می‌سنجی کدام برداشت با شواهد جور درمی‌آید. لازم نیست موضوع را از قبل بشناسی.</p><ol class="guide"><li><b>یک برداشت اولیه انتخاب کن.</b><span>قرار نیست از همان اول مطمئن باشی.</span></li><li><b>اطلاعات تازه را ببین.</b><span>در پرونده‌ها، تو انتخاب می‌کنی اول کدام سند را بخوانی.</span></li><li><b>دوباره جواب بده.</b><span>می‌توانی نظرت را عوض کنی یا با دلیل نگهش داری.</span></li></ol><div class="controls">'+button('با یک مثال امتحان کن','demo-start','primary')+button('مستقیم برو به پرونده','case-cover')+'</div></section>',
 'demo-start':()=>practice(1,title('اول، یک برداشت انتخاب کن','از این تصویر درباره‌ی تعداد آدم‌های اتاق چه می‌شود گفت؟')+scene(false)+'<div class="list">'+demoFirst.map((x,i)=>card(x,'','demo-first:'+i)).join('')+'</div><div class="controls">'+button('بازگشت به راهنما','home')+'</div>'),
 'demo-reveal':()=>practice(2,title('حالا قاب بازتر شده','یک نفر دیگر در تصویر پیداست. با این اطلاعات کدام جمله را انتخاب می‌کنی؟')+scene(true)+'<p class="note"><strong>جواب اولت:</strong> '+demoFirst[s.demoStart]+'</p><div class="list">'+demoLast.map((x,i)=>card(x,'','demo-last:'+i)).join('')+'</div><div class="controls">'+button('برگشت به قاب اول','demo-start')+'</div>'),
 'demo-done':()=>practice(3,title('تفاوتِ «دقیقا» و «دست‌کم»')+'<div class="compare"><div><small>قاب اول</small>'+demoFirst[s.demoStart]+'</div><div><small>قاب بازتر</small>'+demoLast[s.demoEnd]+'</div></div><div class="feedback"><h3>'+(s.demoEnd===1?'جوابت به اندازه‌ی چیزی است که می‌بینی.':'«دقیقا سه نفر» بیشتر از چیزی است که تصویر نشان می‌دهد.')+'</h3><p>سه نفر را می‌بینیم، اما بیرونِ قاب را نه. مدرک تازه به ما اجازه داد تعدادِ قابل‌مشاهده را از دو به سه برسانیم، نه اینکه تعداد کل را قطعی اعلام کنیم.</p></div><p class="note">در پرونده‌ی بعد هم همین کار را می‌کنی: اول یک جواب موقت می‌دهی، بعد با خواندن دو سند دوباره سراغ آن می‌روی.</p><div class="controls">'+button('برو به پرونده‌ی تهران','case-cover','primary')+button('تمرین از اول','demo-start')+'</div>'),
 cover:()=>'<div class="hero"><div><p class="eyebrow">پرونده‌ی اول · تهران، ۱۹۴۳</p><h1 id="heading" tabindex="-1">سه امضا.<br>نقش ایران چه بود؟</h1><p class="intro">در سال ۱۹۴۳، رهبران آمریکا، بریتانیا و شوروی در تهران اعلامیه‌ای درباره‌ی ایران امضا کردند. هیچ مقام ایرانی آن را امضا نکرد. آیا این یعنی دولت ایران در تهیه‌ی آن نقشی نداشت؟</p>'+button('شروع پرونده','start','primary')+'<p class="time">حدود ۴ دقیقه · '+button('راهنمای شروع','home','quiet')+'</p></div><div class="cover" aria-hidden="true"><div class="cover-meta"><span>پرونده‌ی تهران</span><b>۱ دسامبر ۱۹۴۳</b></div><div class="cover-title">اعلامیه درباره‌ی ایران</div><div class="signs"><span>وینستون چرچیل</span><span>یوزف استالین</span><span>فرانکلین روزولت</span></div><span class="cover-badge">سه امضا</span></div></div>',
 initial:()=>section(0,title('از این سه امضا چه می‌فهمی؟','هنوز سندها را ندیده‌ای. برداشتی را انتخاب کن که الان معقول‌تر به نظرت می‌رسد.')+'<div class="list">'+first.map((x,i)=>card(x,'','first:'+i)).join('')+'</div><div class="controls">'+button('برگشت به معرفی پرونده','case-cover')+'</div>'),
 archive:()=>section(1,title('حالا سندها را بخوان','هر کارت یک سند و خلاصه‌ی فارسی آن را باز می‌کند. دو سند را به هر ترتیبی که دوست داری بخوان؛ بعد دوباره به سؤال اول برمی‌گردی.')+'<div class="list">'+docs.map((d,i)=>card(d.title,d.cue,'doc:'+i,s.seen.includes(i)?'خوانده‌ای':'بخوان')).join('')+'</div><p class="note"><strong>حدس اول تو:</strong> '+first[s.initial]+'</p><div class="controls">'+(s.seen.length>=2?button('دوباره به سؤال جواب بده','revise','primary'):'<span class="tag">'+fa(s.seen.length)+' از ۲ سند برای بازنگری دیده‌ای</span>')+'</div>'),
 doc:()=>{const d=docs[s.doc];return section(1,title(d.title)+'<article class="sheet"><span class="doc-meta">'+d.meta+' · خلاصه‌ی فارسی</span><p>'+d.body+'</p>'+link(d)+'</article><p class="note">'+d.prompt+'</p><div class="controls">'+button(s.seen.length<2?'انتخاب سند بعدی':'بازگشت به سندها','archive',s.seen.length<2?'primary':'secondary')+(s.seen.length>=2?button('دوباره به سؤال جواب بده','revise','primary'):'')+'</div>')},
 revise:()=>section(2,title('بعد از خواندن سندها چه می‌گویی؟','کدام جمله بهتر نشان می‌دهد دولت ایران پیش از امضا چه نقشی داشت؟')+'<p class="note"><strong>حدس اول تو:</strong> '+first[s.initial]+'</p><div class="list">'+last.map((x,i)=>card(x,'','last:'+i)).join('')+'</div><div class="controls">'+button('دوباره سندها را ببین','archive')+'</div>'),
 result:()=>section(3,title('جوابت قبل و بعد از سندها')+'<div class="compare"><div><small>پیش از سندها</small>'+first[s.initial]+'</div><div><small>پس از سندها</small>'+last[s.answer]+'</div></div><div class="feedback"><h3>'+feedback[s.answer][0]+'</h3><p>'+feedback[s.answer][1]+'</p></div><div class="note"><strong>'+next[s.answer][0]+'</strong><br>'+next[s.answer][1]+'</div><details><summary>اسناد این پرونده</summary><ul>'+docs.map(d=>'<li>'+link(d,d.title)+'</li>').join('')+'</ul></details><div class="controls">'+button('پرونده را دوباره شروع کن','reset','primary')+button('بازگشت به سندها','archive')+'</div>')
};
function render(focus=true){
  app.innerHTML=views[s.page]();
  if(focus){window.scrollTo(0,0);document.querySelector('#heading')?.focus({preventScroll:true});}
}
function act(value){
  const [action, raw] = value.split(':'); const n=Number(raw);
  if(action==='home'){s=fresh();}
  else if(action==='case-cover'||action==='reset'){s=fresh();s.page='cover';}
  else if(action==='demo-start'){s.demoStart=null;s.demoEnd=null;s.page='demo-start';}
  else if(action==='demo-first'&&s.page==='demo-start'&&[0,1].includes(n)){s.demoStart=n;s.page='demo-reveal';}
  else if(action==='demo-last'&&s.page==='demo-reveal'&&[0,1].includes(n)){s.demoEnd=n;s.page='demo-done';}
  else if(action==='start'){s.page='initial';}
  else if(action==='first'&&s.page==='initial'&&Number.isInteger(n)&&n>=0&&n<first.length){s.initial=n;s.page='archive';}
  else if(action==='archive'&&s.initial!==null){s.page='archive';}
  else if(action==='doc'&&s.page==='archive'&&Number.isInteger(n)&&n>=0&&n<docs.length){s.doc=n;if(!s.seen.includes(n))s.seen.push(n);s.page='doc';}
  else if(action==='revise'&&s.seen.length>=2){s.page='revise';}
  else if(action==='last'&&s.page==='revise'&&Number.isInteger(n)&&n>=0&&n<last.length){s.answer=n;s.page='result';}
  else{return;}
  render();
}
app.addEventListener('click',e=>{const el=e.target.closest('button[data-act]');if(el&&app.contains(el))act(el.dataset.act);});
render(false);
