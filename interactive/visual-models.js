(() => {
  const scope = document.querySelector('#scope-model');
  const lab = document.querySelector('#if-to-therefore');
  if (!scope || !lab) return;

  const select = (buttons, active) => {
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b === active)));
  };
  const show = selector => document.querySelectorAll(selector).forEach(el => { el.hidden = false; });
  const put = (id, value) => { document.getElementById(id).textContent = value; };
  const status = (id, value, state) => {
    put(id, value);
    document.getElementById(id).dataset.state = state;
  };

  const domains = {
    all: ['همه‌ی اجراها رایگان‌اند.', 'ادعا نادرست است. اجرای پولی شنبه داخل دامنه است؛ همین یک مورد برای رد ادعا کافی است.', 'counter'],
    fri: ['همه‌ی اجراهای جمعه رایگان‌اند.', 'هنوز معلوم نیست. اجرای پولی شنبه بیرون دامنه است و قیمت یکی از اجراهای جمعه را نمی‌دانیم.', 'unknown'],
    sat: ['همه‌ی اجراهای شنبه رایگان‌اند.', 'ادعا نادرست است. یک اجرا در همین دامنه بلیت پولی دارد، حتی اگر اجرای دیگر رایگان باشد.', 'counter']
  };
  const scopeButtons = [...scope.querySelectorAll('[data-scope]')];
  scopeButtons.forEach(b => b.addEventListener('click', () => {
    const key = b.dataset.scope;
    const [claim, explanation, state] = domains[key];
    select(scopeButtons, b);
    scope.querySelectorAll('[data-day]').forEach(box => {
      const included = key === 'all' || box.dataset.day === key;
      box.classList.toggle('in-scope', included);
      box.querySelector('.scope-label').textContent = included ? 'داخل دامنه' : 'بیرون دامنه';
    });
    put('scope-claim', claim);
    status('scope-result', explanation, state);
  }));

  const toggles = [...lab.querySelectorAll('[data-bit]')];
  const opButtons = [...lab.querySelectorAll('[data-operator]')];
  const bits = [true, false];
  const operations = {
    and: ['فایل تا هشت رسید و فیلم با زیرنویس پخش شد.', (p,q) => p && q, 'برای «و»، هر دو گزاره باید درست باشند.'],
    or: ['فایل تا هشت رسید یا فیلم با زیرنویس پخش شد.', (p,q) => p || q, 'برای «یا» در منطق، درست بودن دست‌کم یکی کافی است. درست بودن هر دو هم مانع نیست.'],
    not: ['این‌طور نیست که فایل تا هشت رسیده باشد و فیلم با زیرنویس پخش شده باشد.', (p,q) => !(p && q), 'نفی به کلِ ترکیبِ «و» مربوط است. درست نبودن یکی کافی است؛ لازم نیست هر دو نادرست باشند.'],
    if: ['اگر فایل تا هشت برسد، فیلم با زیرنویس پخش می‌شود.', (p,q) => !p || q, 'در این مدل منطقی، فقط رسیدنِ به‌موقع همراه با پخشِ بدون زیرنویس، جمله‌ی شرطی را نادرست می‌کند.']
  };
  let operation = 'and';
  function drawCompound() {
    toggles.forEach((b, i) => {
      b.setAttribute('aria-pressed', String(bits[i]));
      b.textContent = bits[i] ? '✓ درست' : '× نادرست';
    });
    const [statement, test, why] = operations[operation];
    const trueInScene = test(...bits);
    put('composite-title', statement);
    put('composite-result', (trueInScene ? '✓ درست است: ' : '× نادرست است: ') + why);
    document.getElementById('composite').dataset.state = trueInScene ? 'yes' : 'no';
  }
  opButtons.forEach(b => b.addEventListener('click', () => {
    operation = b.dataset.operator;
    select(opButtons, b);
    drawCompound();
  }));
  toggles.forEach((b, i) => b.addEventListener('click', () => {
    bits[i] = !bits[i];
    drawCompound();
  }));
  drawCompound();

  const scenes = [
    { p:true, q:true, time:'۱۹:۴۵', caption:'فایل به‌موقع رسید؛ فیلم با زیرنویس پخش شد.' },
    { p:true, q:false, time:'۱۹:۴۵', caption:'فایل به‌موقع رسید؛ فیلم بدون زیرنویس پخش شد.' },
    { p:false, q:true, time:'۲۰:۱۰', caption:'فایل دیر رسید؛ از نسخه‌ی پشتیبان استفاده شد و فیلم با زیرنویس پخش شد.' },
    { p:false, q:false, time:'۲۰:۱۰', caption:'فایل دیر رسید؛ فیلم بدون زیرنویس پخش شد.' }
  ];
  const renderArt = ({time,q}) => `<span class="comic-art" aria-hidden="true"><svg viewBox="0 0 220 92" fill="none">
   <path d="M0 83L220 11M0 91L220 40M19 92L220 60" stroke="currentColor" opacity=".24" stroke-width="1.5"/>
   <rect x="17" y="13" width="130" height="60" rx="4" fill="#121e37" stroke="#f4e3b2" stroke-width="3"/>
   <path d="M21 65L70 22L112 23L142 49V68H21Z" fill="#6866a8"/><path d="M29 56L64 32L83 50L99 38L132 60" stroke="#d1c2f2" stroke-width="3"/>
   ${q?'<rect x="52" y="56" width="60" height="10" rx="1" fill="#191f22"/><path d="M57 60h50m-43 3h34" stroke="#fff1ca" stroke-width="1.3"/>':''}
   <path d="M23 77h118" stroke="#f4e3b2" stroke-width="3"/><rect x="157" y="10" width="55" height="24" rx="3" fill="#202c43" stroke="#f4e3b2" stroke-width="2"/>
   <text x="184.5" y="27" text-anchor="middle" fill="#fff1ca" font-size="13" font-weight="bold">${time}</text>
   <path d="M167 74v-8a17 17 0 0134 0v8M183 47a7 7 0 100 14 7 7 0 000-14Z" fill="#242036" stroke="#cfb9f1" stroke-width="2"/>
   </svg></span>`;
  const frameGrid = document.getElementById('logic-frames');
  const sceneButtons = scenes.map((scene, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'comic-frame';
    b.setAttribute('aria-pressed','false');
    b.innerHTML = renderArt(scene) + '<span class="frame-caption"></span>';
    b.querySelector('.frame-caption').textContent = scene.caption;
    b.addEventListener('click', () => examine(i));
    frameGrid.append(b);
    return b;
  });
  const directions = [...lab.querySelectorAll('[data-direction]')];
  let direction = 'reverse';
  function examine(i) {
    const {p,q} = scenes[i];
    const first = !p || q;
    const second = direction === 'reverse' ? q : p;
    const conclusion = direction === 'reverse' ? p : q;
    select(sceneButtons, sceneButtons[i]);
    if (first && second && !conclusion) {
      status('frame-result','پیداش کردی. فیلم با نسخه‌ی پشتیبان زیرنویس دارد، پس وعده‌ی مدیر نقض نشده و مقدمه‌ی دوم هم درست است. اما فایل دیر رسیده: نتیجه درست نیست. همین یک قاب برای رد استدلال کافی است.','counter');
    } else if (!first) {
      status('frame-result','فایل به‌موقع رسیده، اما فیلم زیرنویس نداشته. در این قاب خودِ وعده‌ی مدیر نقض شده. می‌توانی قابی پیدا کنی که با وعده‌ی مدیر هم سازگار باشد؟','question');
    } else if (!second) {
      status('frame-result',direction==='reverse'
        ? 'در این قاب فیلم زیرنویس ندارد، پس مقدمه‌ی دوم درست نیست. و اگر فیلم با نسخه‌ی پشتیبان زیرنویس داشته باشد، زمان تحویل چه می‌تواند باشد؟'
        : 'در این قاب فایل دیر رسیده. اگر مقدمه‌ی دوم می‌گوید فایل به‌موقع رسید، آیا این قاب اصلا با هر دو مقدمه جور است؟','question');
    } else {
      status('frame-result','هر دو مقدمه برقرارند، اما نتیجه هم درست است. این قاب نشان می‌دهد نتیجه ممکن است درست باشد، نه اینکه حتما درست است. می‌توانی نتیجه را نادرست کنی، بی‌آنکه یکی از مقدمات نادرست شود؟','question');
    }
  }
  directions.forEach(b => b.addEventListener('click', () => {
    if (b.dataset.direction === direction) return;
    direction = b.dataset.direction;
    select(directions, b);
    select(sceneButtons, null);
    put('second-premise', direction === 'reverse' ? 'فیلم با زیرنویس پخش شد.' : 'فایل تا هشت رسید.');
    put('candidate-conclusion', direction === 'reverse' ? 'فایل تا هشت رسید.' : 'فیلم با زیرنویس پخش شد.');
    status('frame-result','مقدمه‌ی دوم و نتیجه جابه‌جا شدند. دوباره قاب‌ها را با همین استدلال بسنج.','unknown');
  }));
  document.getElementById('no-counterexample').addEventListener('click', () => {
    select(sceneButtons, null);
    if (direction === 'forward') {
      status('frame-result','درست است. اگر وعده برقرار باشد و فایل هم به‌موقع رسیده باشد، فیلم باید با زیرنویس پخش شده باشد. قابی که این نتیجه در آن نادرست است، دست‌کم یکی از مقدمات را هم نقض می‌کند.','yes');
    } else {
      status('frame-result','با یک سؤال دیگر امتحانش کن: آیا ممکن است فیلم با زیرنویس پخش شده باشد، اما زیرنویس از فایلی که امروز تحویل داده‌اند نیامده باشد؟','question');
    }
  });
  show('.model-js,.model-controls,.atomic-toggle');
})();
