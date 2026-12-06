(() => {
 'use strict';
 document.querySelectorAll('.practice[data-pick]').forEach((item, index) => {
  const list=item.querySelector('ol.choices');
  const key=item.querySelector('.practice-key');
  if(!list||!key)return;
  const questionId=list.getAttribute('aria-labelledby');
  const options=Array.from(list.querySelectorAll(':scope > li'));
  if(!questionId||!options.length||options.filter(x=>x.hasAttribute('data-correct')).length!==1)return;
  const fieldset=document.createElement('fieldset');
  fieldset.className='choice-group';
  const legend=document.createElement('legend');
  legend.className='visually-hidden';
  legend.textContent='گزینه‌های تمرین';
  fieldset.append(legend);
  fieldset.setAttribute('aria-describedby',questionId);
  list.before(fieldset);
  fieldset.append(list);
  list.classList.add('choices-ready');
  list.removeAttribute('aria-labelledby');
  options.forEach((option,i)=>{
   const label=document.createElement('label');
   const input=document.createElement('input');
   const copy=document.createElement('span');
   input.type='radio';
   input.name='season-pick-'+index;
   input.value=String(i);
   copy.append(...Array.from(option.childNodes));
   label.append(input,copy);
   option.append(label);
  });
  const button=document.createElement('button');
  button.type='button';
  button.className='check-choice';
  button.textContent='بررسی جواب';
  const result=document.createElement('p');
  result.className='choice-result';
  result.setAttribute('role','status');
  result.setAttribute('aria-atomic','true');
  fieldset.append(button,result);
  function respond(label,copy,state){
   result.dataset.state=state;
   const prefix=document.createElement('strong');
   prefix.textContent=label;
   result.replaceChildren(prefix,document.createTextNode(copy));
  }
  button.addEventListener('click',()=>{
   const selected=list.querySelector('input:checked');
   if(!selected){
    respond('یک گزینه انتخاب کن.','', 'prompt');
    return;
   }
   const option=options[Number(selected.value)];
   const ok=option.hasAttribute('data-correct');
   respond(ok?'درست است. ':'دوباره امتحان کن. ',option.dataset.feedback,ok?'correct':'retry');
  });
  list.addEventListener('change',()=>{
   result.replaceChildren();
   delete result.dataset.state;
  });
 });
})();
