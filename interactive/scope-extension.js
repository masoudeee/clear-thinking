(() => {
 'use strict';
 const grid=document.getElementById('scope-grid-game');
 const tickets=document.getElementById('scope-ticket-game');
 if(!grid||!tickets) return;
 function report(id, text, state){
  const node=document.getElementById(id);
  node.textContent=text;
  node.dataset.state=state;
 }
 const cells=[...grid.querySelectorAll('[data-cell]')];
 const picked=new Set();
 cells.forEach(cell=>cell.addEventListener('click',()=>{
  const key=cell.dataset.cell;
  if(picked.has(key))picked.delete(key);else picked.add(key);
  cell.setAttribute('aria-pressed',String(picked.has(key)));
  report('scope-cells-result',picked.size?'حالا دامنه‌ای را که انتخاب کردی بررسی کن.':'هنوز دامنه‌ای انتخاب نکرده‌ای.','unknown');
 }));
 document.getElementById('scope-check-cells').addEventListener('click',()=>{
  const found=picked.has('fm');
  const extraFriday=picked.has('fs');
  const extraSaturday=picked.has('sm')||picked.has('ss');
  let why='',state='question';
  if(!picked.size)why='حداقل یک خانه را انتخاب کن. شرطِ روز و محل را با هم بخوان.';
  else if(found&&picked.size===1){why='درست است. فقط خانه‌ای را می‌خواهیم که هم در ردیف جمعه است، هم در ستون تالار اصلی. هر دو اجرای آن خانه داخل دامنه‌اند.';state='yes';}
  else{
   const clues=[];
   if(extraFriday)clues.push('تالار کوچک را حتی در روز جمعه حساب نکن.');
   if(extraSaturday)clues.push('اجرای شنبه را حتی اگر در تالار اصلی باشد، حساب نکن.');
   if(!found)clues.push('خانه‌ی مشترکِ جمعه و تالار اصلی هنوز انتخاب نشده.');
   why=clues.join(' ');
  }
  report('scope-cells-result',why,state);
 });
 const buttons=[...tickets.querySelectorAll('[data-ticket]')];
 const no=document.getElementById('scope-ticket-none');
 const reveal=document.getElementById('scope-ticket-reveal');
 let verified=false;
 const selected=(b)=>buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
 function evaluate(b){
  selected(b);
  const responses={
   'main-free':['این بلیت داخل دامنه است، اما رایگان است. پس ادعا را رد نمی‌کند.','question'],
   'main-late':verified?['درست است. این اجرا هم جمعه است، هم در تالار اصلی و بلیت پولی دارد. همین یک مورد «همه رایگان‌اند» را رد می‌کند، با اینکه اجرای ساعت ۱۸ رایگان است.','yes']:['این اجرا داخل دامنه است، اما قیمتش نامعلوم است. باید اول بدانیم پولی است یا رایگان.','question'],
   small:['بلیت پولی است، اما تالار کوچک بیرون دامنه است. ادعا فقط درباره‌ی تالار اصلی است.','question'],
   sat:['بلیت پولی است، اما شنبه بیرون دامنه است. ادعا فقط درباره‌ی جمعه است.','question']
  };
  report('scope-tickets-result',...responses[b.dataset.ticket]);
 }
 buttons.forEach(b=>b.addEventListener('click',()=>evaluate(b)));
 no.addEventListener('click',()=>{
  selected(null);
  if(verified){report('scope-tickets-result','حالا قیمت بلیت ۲۰:۰۰ را می‌دانیم. جای این بلیت را در دامنه دوباره بررسی کن.','question');return;}
  reveal.hidden=false;
  report('scope-tickets-result','درست است. بلیت‌های پولیِ معلوم بیرون دامنه‌اند. یک بلیتِ داخل دامنه هست که هنوز قیمتش را نمی‌دانیم.','yes');
 });
 reveal.addEventListener('click',()=>{
  verified=true;
  const price=document.getElementById('scope-ticket-price');
  price.textContent='۲۰:۰۰ · بلیت پولی';
  price.closest('button').classList.add('new-price');
  report('scope-tickets-result','اطلاعات تازه: اجرای ساعت ۲۰:۰۰ جمعه در تالار اصلی پولی است. حالا بلیتی را انتخاب کن که ادعا را رد می‌کند.','unknown');
  price.closest('button').focus();
  reveal.hidden=true;
 });
 grid.hidden=tickets.hidden=false;
})();
