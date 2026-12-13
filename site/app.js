/**
 * Main application controller.
 * Requires data.js (D) and audio.js (AU) to load before this file.
 * Renders the learning experience and persists progress in localStorage.
 */
const C = [
  [1, 'Donner son avis', 'بیان نظر'],
  [15, "Exprimer l'accord et le désaccord", 'موافقت و مخالفت'],
  [27, 'Structurer son discours', 'ساختاردهی به متن و گفتار'],
  [43, 'La cause et la conséquence', 'علت و نتیجه'],
  [53, 'Opposer, nuancer, concéder', 'تقابل، تعدیل و امتیاز دادن'],
  [65, 'Proposer, conseiller, conclure', 'پیشنهاد، توصیه و نتیجه‌گیری'],
  [81, 'Le travail', 'کار و زندگی حرفه‌ای'],
  [96, "L'éducation et la formation", 'آموزش و تحصیل'],
  [111, "L'environnement", 'محیط زیست'],
  [126, 'La santé et le bien-être', 'سلامت و تندرستی'],
  [141, 'Les technologies', 'فناوری و دنیای دیجیتال'],
  [156, 'Le logement et la ville', 'مسکن و زندگی شهری'],
  [171, 'La société', 'جامعه و زندگی روزمره'],
  [186, 'Les médias', 'رسانه و اطلاع‌رسانی'],
  [201, 'Les voyages et les loisirs', 'سفر و اوقات فراغت'],
  [216, "La consommation et l'argent", 'مصرف و پول'],
  [231, 'Le français familier', 'زبان عامیانه: برای فهمیدن، نه استفاده'],
];
const Q = [
  '6,3,7,11,1,2',
  '23,18,15,16,21,25',
  '28,40,36,42,30,37',
  '43,46,52,47,44,45',
  '61,63,55,54,56,62',
  '71,72,75,73,80,70',
  '84,93,83,92,95,82',
  '100,105,97,108,104,102',
  '111,121,112,119,120,116',
  '127,139,140,130,133,138',
  '155,151,146,141,148,153',
  '159,168,160,158,170,162',
  '177,179,175,173,185,184',
  '189,188,187,199,197,200',
  '205,215,201,203,207,209',
  '223,229,228,226,224,222',
  '243,232,237,233,248,238',
];

const $ = (s) => document.querySelector(s),
  fnum = (n) => n.toLocaleString('fa-IR'),
  mix = (a) =>
    a
      .map((x) => [Math.random(), x])
      .sort((a, b) => a[0] - b[0])
      .map((x) => x[1]);
let S = { fav: [], ok: [], slow: false };
try {
  Object.assign(S, JSON.parse(localStorage.getItem('fr250')));
} catch (e) {}
const save = () => {
  try {
    localStorage.setItem('fr250', JSON.stringify(S));
  } catch (e) {}
};
const range = (i) => D.filter((e) => e.n >= C[i][0] && (!C[i + 1] || e.n < C[i + 1][0]));
const P = new Audio();
let ctx, playing;
const quiet = () => {
  playing && playing.classList.remove('playing');
};
P.onended = P.onpause = () => quiet();
function toast(t) {
  const d = document.createElement('div');
  d.className = 'c toast';
  d.textContent = t;
  document.body.append(d);
  setTimeout(() => d.remove(), 2500);
}
function play(k, el) {
  const b = AU[k];
  if (!b) return toast('برای این کلمه صدایی نیست.');
  quiet();
  playing = el && el.classList.contains('say') ? el : null;
  P.src = 'data:audio/mpeg;base64,' + b;
  P.defaultPlaybackRate = P.playbackRate = S.slow ? 0.75 : 1;
  P.play()
    .then(() => playing && playing.classList.add('playing'))
    .catch((e) => {
      if (e.name != 'AbortError') web(b);
    });
}
function web(b) {
  ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
  ctx.resume();
  ctx.decodeAudioData(
    Uint8Array.from(atob(b), (c) => c.charCodeAt(0)).buffer,
    (d) => {
      const s = ctx.createBufferSource();
      s.buffer = d;
      s.playbackRate.value = S.slow ? 0.8 : 1;
      s.connect(ctx.destination);
      s.start();
    },
    () => toast('پخش صدا در این مرورگر ممکن نشد.'),
  );
}
const key = (w) =>
  w
    .replace('(e)', '')
    .toLowerCase()
    .replace(/’/g, "'")
    .replace(/[^a-zà-ÿœ'-]/g, '');
const words = (t) =>
  t
    .split(' ')
    .map((w) => (/[A-Za-zÀ-ÿ]/.test(w) ? `<span class="w">${w}</span>` : w))
    .join(' ');
const inline = (t) => t.replace(/[A-Za-zÀ-ÿœ][A-Za-zÀ-ÿœ'’ -]*/g, (m) => `<bdi>${words(m)}</bdi>`);
const btn = (k) =>
  `<button class="say" data-say="${k}" aria-label="پخش تلفظ"><svg viewBox="0 0 24 24"><path d="M11 5L6 9H3v6h3l5 4zM15.5 9a4 4 0 010 6M18.5 6.5a8 8 0 010 11"/></svg></button>`;
const card = (
  e,
) => `<article class="c"><div class="row"><span class="tag">${fnum(e.n)}</span><span class="tag">${{ courant: 'معیار', soutenu: 'رسمی', familier: 'عامیانه' }[e.r]} · <bdi>${e.r}</bdi></span><bdi class="tag">${e.x.join(' ')}</bdi></div>
<div class="row ltr">${btn('f' + e.n)}<div class="fr big">${words(e.fr)}</div></div><div><b>${e.fa}</b></div><div class="ex"><div class="row ltr">${btn('e' + e.n)}<div class="fr" style="font-size:18px">${words(e.ex)}</div></div><div>${e.exfa}</div></div>
${e.note ? `<div class="note">${inline(e.note)}</div>` : ''}${e.eq ? `<div>معادل معیار: <bdi class="fr">${words(e.eq)}</bdi></div>` : ''}<div class="row grow"><button data-t="fav" data-n="${e.n}" class="${S.fav.includes(e.n) ? 'on' : ''}">ذخیره</button><button data-t="ok" data-n="${e.n}" class="${S.ok.includes(e.n) ? 'on' : ''}">یاد گرفتم</button></div></article>`;
const views = {
  home() {
    const n = S.ok.length;
    return (
      `<section class="c hero"><svg class="ring" viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="34"/><circle class="v" cx="40" cy="40" r="34" style="--o:${214 - (214 * n) / 250}"/></svg><div><b>${fnum(n)} از ۲۵۰ عبارت</b><div class="mut">روی هر کلمه‌ی فرانسوی بزنید تا بشنوید</div></div></section><button class="primary wide" data-next>ادامه‌ی یادگیری</button>` +
      C.map((c, i) => {
        const r = range(i),
          k = r.filter((e) => S.ok.includes(e.n)).length,
          h = { 0: 'بیان نظر و استدلال', 6: 'موضوع‌های پرتکرار امتحان', 16: 'فرانسه‌ی عامیانه' }[i];
        return (
          (h ? `<div class="mut" style="margin-top:18px">${h}</div>` : '') +
          `<button class="ch" data-ch="${i}"><span class="num">${fnum(i + 1)}</span><div><div class="fr">${c[1]}</div><div class="mut">${c[2]} (${fnum(k)}/${fnum(r.length)})</div><div class="bar"><i style="transform:scaleX(${k / r.length})"></i></div></div></button>`
        );
      }).join('')
    );
  },
  chap(i) {
    return (
      `<button class="primary wide" data-quiz="${i}">تمرین این درس</button>` +
      range(i).map(card).join('')
    );
  },
  search() {
    setTimeout(find);
    return `<input id="q" placeholder="جستجو به فرانسوی یا فارسی"><div class="row" style="margin-top:8px"><select id="f"><option value="">همه (فهرست الفبایی)</option><option value="fav">ذخیره‌شده‌ها</option><option value="courant">معیار</option><option value="soutenu">رسمی</option><option value="familier">عامیانه</option><option>CE</option><option>CO</option><option>EE</option><option>EO</option></select></div><div id="res"></div>`;
  },
  cards() {
    return `<h1>فلش‌کارت</h1><select id="deck"><option value="new">یادنگرفته‌ها</option><option value="all">همه</option><option value="fav">ذخیره‌شده‌ها</option>${C.map((c, i) => `<option value="${i}">${c[2]}</option>`).join('')}</select><div class="row" style="margin-top:8px"><button data-start class="on">شروع مرور</button><button data-quiz="-1">آزمون تصادفی ۱۰ سؤالی</button></div>`;
  },
  help() {
    return `<h1>راهنما</h1><div class="c">بخش اول عبارت‌هایی برای بیان نظر و استدلال است، بخش دوم عبارت‌های موضوع‌های پرتکرار امتحان، و بخش سوم عبارت‌های عامیانه که فقط باید آن‌ها را بفهمید.</div><div class="c"><b>سطح زبان</b><p><bdi>courant</bdi>: زبان معیار، قابل استفاده در همه‌ی بخش‌ها.<br><bdi>soutenu</bdi>: رسمی و ادبی‌تر؛ نوشتار شما را به B2 نزدیک‌تر می‌کند.<br><bdi>familier</bdi>: عامیانه؛ فقط برای فهمیدن.</p><b>بخش‌های امتحان</b><p>CE: درک مطلب نوشتاری<br>CO: درک شنیداری<br>EE: نگارش<br>EO: گفتار</p></div><div class="c">تهیه و تنظیم: نیلوفر آقابابایی (Niloufar Academy)<p><b>مجموعه‌ی «سیر تا پیاز»</b>: همه‌ی دوره‌ها از تلفظ و پایه تا آستانه‌ی B2، به‌علاوه‌ی گرامر و مکالمه، با آزمون بعد از هر ویدیو.</p><a href="https://www.niloufar.academy" target="_blank" rel="noopener">niloufar.academy</a></div>`;
  },
};
const TABS = [
  [
    'home',
    'درس‌ها',
    'M4 5h6a2 2 0 012 2v13a2 2 0 00-2-2H4zM20 5h-6a2 2 0 00-2 2v13a2 2 0 012-2h6z',
  ],
  ['search', 'جستجو', 'M11 4a7 7 0 100 14 7 7 0 000-14zM16 16l4 4'],
  ['cards', 'مرور', 'M4 8h12v12H4zM8 4h12v12'],
  ['help', 'راهنما', 'M12 3a9 9 0 100 18 9 9 0 000-18zM12 11v6M12 7v.5'],
];
let cur = 'home';
function move(x) {
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  $('#m').animate(
    [
      { opacity: 0, transform: `translateX(${still ? 0 : x}px)` },
      { opacity: 1, transform: 'none' },
    ],
    { duration: x ? 280 : 150, easing: 'cubic-bezier(.32,.72,0,1)' },
  );
}
function go(v, a, x = 0) {
  cur = v;
  const m = $('#m');
  m.className = v == 'home' && !x ? 'stag' : '';
  m.innerHTML = views[v](a);
  m.scrollTop = 0;
  move(x);
  $('#h').textContent = v == 'chap' ? C[a][2] : TABS.find((t) => t[0] == v)[1];
  $('#back').hidden = v != 'chap';
  const tab = v == 'chap' ? 'home' : v;
  $('#n').innerHTML = TABS.map(
    (t) =>
      `<button data-go="${t[0]}" class="${t[0] == tab ? 'cur' : ''}"><span><svg viewBox="0 0 24 24"><path d="${t[2]}"/></svg></span>${t[1]}</button>`,
  ).join('');
}
function find() {
  const q = $('#q').value.trim().toLowerCase(),
    f = $('#f').value,
    norm = (s) =>
      s
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f\u200c]/g, '');
  let r = D.filter(
    (e) =>
      (!q || norm(e.fr + e.ex + e.fa + e.exfa).includes(norm(q))) &&
      (!f || (f == 'fav' ? S.fav.includes(e.n) : e.r == f || e.x.includes(f))),
  );
  if (!q && !f) {
    $('#res').innerHTML = [...r]
      .sort((a, b) => a.fr.localeCompare(b.fr, 'fr'))
      .map((e) => `<button class="ch fr" data-one="${e.n}">${e.fr}</button>`)
      .join('');
  } else
    $('#res').innerHTML =
      r.slice(0, 40).map(card).join('') || '<p>چیزی پیدا نشد؛ عبارت دیگری بنویسید.</p>';
}
let deck = [],
  quiz;
function flash() {
  const e = deck[0],
    m = $('#m');
  m.className = '';
  if (!e) {
    m.innerHTML =
      '<div class="c">مرور تمام شد.</div><button class="primary wide" data-go="cards">دسته‌ی دیگر</button>';
    return;
  }
  m.innerHTML = `<div class="mut">${fnum(deck.length)} کارت مانده. به راست بکشید: بلد بودم. به چپ: دوباره.</div><div id="sw"><div class="flip" id="fc"><div class="c face"><div class="fr big">${words(e.fr)}</div>${btn('f' + e.n)}<span class="mut">برای دیدن معنی بزنید</span></div><div class="c face back"><b>${e.fa}</b><div class="fr">${words(e.ex)}</div>${btn('e' + e.n)}<div>${e.exfa}</div></div></div></div><div class="row grow"><button data-ans="0">دوباره</button><button data-flip>معنی</button><button data-ans="1" class="primary">بلد بودم</button></div>`;
  const el = $('#sw');
  el.animate(
    [
      { opacity: 0, transform: 'scale(.95)' },
      { opacity: 1, transform: 'none' },
    ],
    { duration: 200, easing: 'ease-out' },
  );
  let x0 = null,
    t0,
    dx;
  el.onpointerdown = (v) => {
    if (v.target.closest('.w,button')) return;
    x0 = v.clientX;
    t0 = Date.now();
    dx = 0;
    el.setPointerCapture(v.pointerId);
    el.style.transition = 'none';
  };
  el.onpointermove = (v) => {
    if (x0 == null) return;
    dx = v.clientX - x0;
    el.style.transform = `translateX(${dx}px) rotate(${dx / 24}deg)`;
  };
  el.onpointerup = el.onpointercancel = (v) => {
    if (x0 == null) return;
    x0 = null;
    el.style.transition = '';
    const a = Math.abs(dx);
    if (a > 110 || (a > 30 && a / (Date.now() - t0) > 0.5)) answer(dx > 0);
    else {
      el.style.transform = '';
      if (a < 6 && v.type == 'pointerup') $('#fc').classList.toggle('on');
    }
  };
}
function answer(ok) {
  const el = $('#sw');
  if (!el || el.dataset.busy) return;
  el.dataset.busy = 1;
  el.style.transform = `translateX(${ok ? 110 : -110}%) rotate(${ok ? 10 : -10}deg)`;
  el.style.opacity = 0;
  setTimeout(() => {
    if (!el.isConnected) return;
    const e = deck.shift();
    if (ok) {
      if (!S.ok.includes(e.n)) S.ok.push(e.n);
      save();
    } else deck.push(e);
    flash();
  }, 200);
}
function ask() {
  const z = quiz,
    e = z.q[z.i],
    m = $('#m');
  m.className = '';
  if (!e) {
    m.innerHTML = `<div class="c stag"><h2>نتیجه: ${fnum(z.s)} از ${fnum(z.q.length)}</h2></div><button class="primary wide" data-go="home">بازگشت به درس‌ها</button>`;
    move(0);
    return;
  }
  const o = z.pool || [e, ...mix(D.filter((x) => x.fa != e.fa)).slice(0, 3)];
  z.done = false;
  m.innerHTML =
    `<div class="bar"><i style="transform:scaleX(${z.i / z.q.length})"></i></div><div class="c row ltr">${btn('f' + e.n)}<div class="fr big">${words(e.fr)}</div></div>` +
    mix(o)
      .map((x) => `<button class="opt" data-opt="${x.n}">${x.fa}</button>`)
      .join('');
  move(-24);
}
document.onclick = (v) => {
  const t = v.target.closest('.w,button');
  if (!t) return;
  const d = t.dataset;
  if (t.matches('.w')) {
    play('w_' + key(t.textContent), t);
    t.classList.add('hit');
    setTimeout(() => t.classList.remove('hit'), 700);
  } else if (d.say) play(d.say, t);
  else if ('back' in d) go('home', 0, 24);
  else if (d.go) go(d.go);
  else if (d.ch) go('chap', +d.ch, -32);
  else if ('next' in d) {
    const i = C.findIndex((c, i) => range(i).some((e) => !S.ok.includes(e.n)));
    go('chap', i < 0 ? 0 : i, -32);
  } else if (d.t) {
    const a = S[d.t],
      n = +d.n,
      i = a.indexOf(n);
    i < 0 ? a.push(n) : a.splice(i, 1);
    t.classList.toggle('on');
    save();
  } else if ('slow' in d) {
    S.slow = !S.slow;
    t.classList.toggle('on', S.slow);
    save();
  } else if (d.one) {
    $('#res').innerHTML =
      '<button class="wide" data-go="search">بازگشت به فهرست</button>' + card(D[d.one - 1]);
  } else if ('start' in d) {
    const k = $('#deck').value;
    deck = mix(
      k == 'all'
        ? D
        : k == 'new'
          ? D.filter((e) => !S.ok.includes(e.n))
          : k == 'fav'
            ? D.filter((e) => S.fav.includes(e.n))
            : range(+k),
    );
    flash();
  } else if ('flip' in d) $('#fc').classList.toggle('on');
  else if (d.ans) answer(d.ans == '1');
  else if (d.quiz) {
    const i = +d.quiz,
      p = i < 0 ? null : Q[i].split(',').map((n) => D[n - 1]);
    quiz = { q: mix(p || D).slice(0, p ? 6 : 10), pool: p, i: 0, s: 0 };
    ask();
    $('#m').scrollTop = 0;
  } else if (d.opt && !quiz.done) {
    quiz.done = true;
    const e = quiz.q[quiz.i],
      ok = +d.opt == e.n;
    if (ok) quiz.s++;
    else t.classList.add('no');
    $(`[data-opt="${e.n}"]`).classList.add('ok');
    setTimeout(() => {
      if (!t.isConnected) return;
      quiz.i++;
      ask();
    }, 1100);
  }
};
document.oninput = (e) => {
  if (e.target.id == 'q' || e.target.id == 'f') find();
};

const HU = [228, 265, 295, 335, 10, 28, 42, 145, 165, 182, 198, 214, 250, 285, 325, 18, 48];
const hue = (n) => HU[C.findIndex((c, i) => n >= c[0] && (!C[i + 1] || n < C[i + 1][0]))];
S = Object.assign({ box: {}, goal: 10, time: '19:00', streak: 0, day: 0, count: 0, theme: '' }, S);
const PWA = !!document.querySelector('link[rel=manifest]'),
  today = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
const theme = () => {
  if (S.theme) {
    const r = document.documentElement;
    r.dataset.theme = S.theme;
    r.style.colorScheme = S.theme;
  }
};
theme();
const due = () => D.filter((e) => S.box[e.n] && S.box[e.n][1] <= today());
const daily = () => [
  ...due(),
  ...D.filter((e) => !S.box[e.n] && !S.ok.includes(e.n)).slice(0, S.goal),
];
const done = () => (S.day == today() ? S.count : 0);
function confetti() {
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  for (let i = 0; i < 44; i++) {
    const b = document.createElement('i');
    b.className = 'bit';
    b.style.background = `hsl(${i * 47} 85% 60%)`;
    document.body.append(b);
    const x = (Math.random() - 0.5) * 360,
      y = -80 - Math.random() * 220;
    b.animate(
      [
        { transform: 'none' },
        { transform: `translate(${x}px,${y}px) rotate(${x * 2}deg)`, opacity: 1, offset: 0.4 },
        { transform: `translate(${x * 1.3}px,${y + 420}px) rotate(${x * 4}deg)`, opacity: 0 },
      ],
      { duration: 1400, easing: 'cubic-bezier(.23,1,.32,1)' },
    ).onfinish = () => b.remove();
  }
}
function learn(n, ok) {
  const b = ok ? Math.min((S.box[n]?.[0] || 0) + 1, 5) : 0;
  S.box[n] = [b, today() + [0, 1, 3, 7, 14, 30][b]];
  if (ok && !S.ok.includes(n)) S.ok.push(n);
  if (S.day != today()) {
    S.streak = S.day == today() - 1 ? S.streak + 1 : 1;
    S.day = today();
    S.count = 0;
  }
  if (++S.count == S.goal) {
    confetti();
    toast('آفرین! هدف امروز کامل شد.');
  }
  save();
}
answer = function (ok) {
  const el = $('#sw');
  if (!el || el.dataset.busy) return;
  el.dataset.busy = 1;
  el.style.transform = `translateX(${ok ? 110 : -110}%) rotate(${ok ? 10 : -10}deg)`;
  el.style.opacity = 0;
  setTimeout(() => {
    if (!el.isConnected) return;
    const e = deck.shift();
    learn(e.n, ok);
    if (!ok) deck.push(e);
    flash();
  }, 200);
};
views.home = () => {
  const n = S.ok.length,
    d = D[today() % 250],
    st = S.day >= today() - 1 ? S.streak : 0;
  return (
    `<section class="c hero"><svg class="ring" viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="34"/><circle class="v" cx="40" cy="40" r="34" style="--o:${214 - 214 * Math.min(1, done() / S.goal)}"/></svg><div><b>امروز ${fnum(done())} از ${fnum(S.goal)}</b><div class="mut">${fnum(st)} روز پیاپی، ${fnum(n)} از ۲۵۰ یادگرفته</div></div></section><button class="primary wide" data-next>ادامه‌ی یادگیری</button><div class="grid"><button class="g1" data-today>مرور امروز<br>${fnum(daily().length)} کارت</button><button class="g2" data-listen>آزمون شنیداری</button></div><section class="c tint" style="--h:${hue(d.n)}"><div class="mut">عبارت امروز</div><div class="row ltr">${btn('f' + d.n)}<div class="fr big">${words(d.fr)}</div></div><div>${d.fa}</div></section>` +
    C.map((c, i) => {
      const r = range(i),
        k = r.filter((e) => S.ok.includes(e.n)).length,
        h = { 0: 'بیان نظر و استدلال', 6: 'موضوع‌های پرتکرار امتحان', 16: 'فرانسه‌ی عامیانه' }[i];
      return (
        (h ? `<div class="mut">${h}</div>` : '') +
        `<button class="ch tint" style="--h:${HU[i]}" data-ch="${i}"><span class="num">${fnum(i + 1)}</span><div><div class="fr">${c[1]}</div><div class="mut">${c[2]} (${fnum(k)}/${fnum(r.length)})</div><div class="bar"><i style="transform:scaleX(${k / r.length})"></i></div></div></button>`
      );
    }).join('')
  );
};
views.chap = (i) =>
  `<div class="grid"><button class="g2" data-all="${i}">پخش پشت‌سرهم</button><button class="g1" data-quiz="${i}">تمرین این درس</button></div>` +
  range(i).map(card).join('');
views.cards = () =>
  `<section class="c hero"><div><b>مرور هوشمند</b><div class="mut">کارت‌های سخت زودتر برمی‌گردند.</div></div></section><select id="deck" aria-label="دسته"><option value="today">مرور امروز (${fnum(daily().length)})</option><option value="new">یادنگرفته‌ها</option><option value="all">همه</option><option value="fav">ذخیره‌شده‌ها</option>${C.map((c, i) => `<option value="${i}">${c[2]}</option>`).join('')}</select><button class="primary wide" data-start>شروع مرور</button><div class="grid"><button class="g1" data-quiz="-1">آزمون تصادفی</button><button class="g2" data-listen>آزمون شنیداری</button></div>`;

[
  ['Donner son avis', 'بیان نظر'],
  ["Exprimer l'accord et le désaccord", 'بیان موافقت و مخالفت'],
  ['Structurer son discours', 'ساختاردهی به متن و گفتار'],
  ['Exprimer la cause et la conséquence', 'بیان علت و نتیجه'],
  ['Opposer, nuancer, concéder', 'تقابل، تعدیل و امتیاز دادن'],
  ['Proposer, conseiller, conclure', 'پیشنهاد، توصیه و نتیجه‌گیری'],
  ['Le travail et la vie professionnelle', 'کار و زندگی حرفه‌ای'],
  ["L'éducation et la formation", 'تحصیل و آموزش'],
  ["L'environnement et l'écologie", 'محیط زیست'],
  ['La santé et le bien-être', 'سلامت و تندرستی'],
  ['Les technologies et le numérique', 'فناوری و دنیای دیجیتال'],
  ['Le logement et la vie en ville', 'مسکن و زندگی شهری'],
  ['La société et la vie quotidienne', 'جامعه و زندگی روزمره'],
  ["Les médias et l'information", 'رسانه و اطلاع‌رسانی'],
  ['Les voyages et les loisirs', 'سفر و اوقات فراغت'],
  ['La consommation et l’argent', 'پول و مصرف'],
  ['À comprendre, pas à utiliser', 'زبان عامیانه: برای فهمیدن، نه برای استفاده'],
].forEach((t, i) => {
  C[i][1] = t[0];
  C[i][2] = t[1];
});
const PARTS = [
  ['Argumenter et organiser ses idées', 'بیان نظر و استدلال'],
  ["Les grands thèmes de l'examen", 'موضوع‌های پرتکرار امتحان'],
  ['Le français familier', 'زبان عامیانه'],
];
const fl = (t) => `<div class="fr">${t}</div>`;
const BOOK = `<section class="c">${fl('250 expressions essentielles du français')}<div class="mut">Collection Niloufar Academy · Préparation TCF & TEF · Objectif B2<br>Sens · Exemples · Registres · Exercices corrigés</div><p><b>۲۵۰ اصطلاح و عبارت ضروری برای رسیدن به سطح B2</b></p><div>Rédigé et préparé par <bdi>Niloufar Aghababaei</bdi></div></section>
<section class="c"><b>این کتاب چگونه استفاده می‌شود</b><p>این کتاب ۲۵۰ عبارت و اصطلاحی را جمع کرده که برای رسیدن به سطح B2 در آزمون‌های TCF و TEF به آن‌ها نیاز دارید. بخش اول عبارت‌هایی است که در نوشتن و صحبت کردن به شما کمک می‌کند نظرتان را بیان کنید و استدلال بیاورید. بخش دوم عبارت‌های پرکاربرد موضوع‌هایی است که در امتحان زیاد تکرار می‌شوند. بخش سوم چند عبارت عامیانه است که فقط باید آن‌ها را بفهمید، نه اینکه در امتحان از آن‌ها استفاده کنید.</p><p>هر عبارت ترجمه‌ی فارسی، یک جمله‌ی مثال و ترجمه‌ی آن را دارد. آخر هر فصل یک تمرین کوتاه هست و پاسخ‌ها در انتهای کتاب آمده است.</p></section>
<section class="c"><b>سطح زبان (<bdi>Registre</bdi>)</b><p><bdi>courant</bdi>: زبان معیار؛ در همه‌ی بخش‌های امتحان، نوشتاری و گفتاری، قابل استفاده است.</p><p><bdi>soutenu</bdi>: زبان رسمی و ادبی‌تر؛ متن نوشتاری شما را قوی‌تر و به سطح B2 نزدیک‌تر می‌کند.</p><p><bdi>familier</bdi>: زبان عامیانه؛ فقط برای فهمیدن فایل‌های صوتی. در نوشتن و صحبت رسمی استفاده نکنید.</p><b>بخش‌های امتحان</b><p>CE: <bdi>Compréhension écrite</bdi>، درک مطلب نوشتاری<br>CO: <bdi>Compréhension orale</bdi>، درک شنیداری<br>EE: <bdi>Expression écrite</bdi>، نگارش<br>EO: <bdi>Expression orale</bdi>، گفتار</p><p>برچسب‌های کنار هر عبارت نشان می‌دهد که آن عبارت بیشتر در کدام بخش‌های امتحان به کارتان می‌آید.</p><b><bdi>ATTENTION</bdi>، اشتباه‌های رایج</b><p>در کادرهای قرمز، نکته‌هایی آمده که فارسی‌زبان‌ها معمولاً در آن‌ها اشتباه می‌کنند: حرف اضافه‌ی غلط، زمان فعل اشتباه یا ترجمه‌ی کلمه‌به‌کلمه.</p></section>
<section class="c"><b>مقدمه‌ی بخش زبان عامیانه</b><p>این عبارت‌ها را در امتحان ننویسید و در صحبت رسمی هم استفاده نکنید. اما در فایل‌های صوتی TCF و TEF، مخصوصاً در گفت‌وگوهای بین دوستان، ممکن است آن‌ها را بشنوید. زیر هر عبارت، معادل معیار آن آمده که می‌توانید در امتحان از آن استفاده کنید.</p></section>
<section class="c"><b>مجموعه‌ی «سیر تا پیاز»، مسیر رسیدن به B2</b><p>این کتاب یه قدم کوچیک بود. اگه می‌خوای فرانسه رو از صفر و با یه برنامه‌ی منظم یاد بگیری و به سطح B2 عمومی برسی، «سیر تا پیاز» برای توئه: همه‌ی دوره‌های <bdi>Academy Niloufar</bdi> کنار هم، به ترتیب درست و با قیمتی کمتر از خرید جداجدا.</p><p>قدم اول، تلفظ و پایه: <bdi>Bonjour la France !</bdi><br><bdi>A1 → A2 → B1</bdi> → تا آستانه‌ی B2<br>به‌علاوه‌ی دوره‌ی گرامر و دوره‌ی مکالمه</p><p>● بعد از هر ویدیو یه آزمون تعاملی برای مرور همون درس<br>● آخر هر دوره یه آزمون جامع که ببینی واقعاً چقدر یاد گرفتی<br>● همه‌چیز به ترتیب، پس دیگه نمی‌مونی که «حالا چی بخونم؟»</p><a href="https://www.niloufar.academy" target="_blank" rel="noopener">مشاهده‌ی مجموعه‌ی سیر تا پیاز، niloufar.academy</a></section>`;
const about = () => BOOK;
function cal() {
  const d = new Date(),
    p = (x) => String(x).padStart(2, '0'),
    t = S.time.replace(':', '');
  return {
    s: `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}T${t}00`,
    title: 'مرور فرانسه (۱۰ دقیقه)',
  };
}
views.help = () => {
  const c = cal(),
    opt = (v, l, cur) => `<option value="${v}"${v == cur ? ' selected' : ''}>${l}</option>`;
  return (
    `<section class="c"><b>یادآوری روزانه</b><input type="time" id="time" value="${S.time}" aria-label="ساعت یادآوری"><a id="gcal" target="_blank" rel="noopener" href="https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(c.title)}&dates=${c.s}/${c.s.slice(0, -2)}59&recur=RRULE%3AFREQ%3DDAILY">افزودن به Google Calendar</a>${PWA ? '<button class="wide" data-ics>فایل تقویم (iPhone و سایر)</button><button class="wide" data-notify>اعلان وقتی اپ باز است</button>' : ''}</section><section class="c"><b>هدف روزانه</b><select id="goal">${[5, 10, 20, 30].map((v) => opt(v, fnum(v) + ' عبارت', S.goal)).join('')}</select><b>ظاهر</b><select id="theme">${opt('', 'خودکار', S.theme) + opt('light', 'روشن', S.theme) + opt('dark', 'تیره', S.theme)}</select><button class="wide" data-reset>پاک کردن پیشرفت</button></section>` +
    about().replace('<h1>راهنما</h1>', '') +
    `<section class="c"><b>طراحی و توسعه‌ی اپ: <bdi>Mohsen Ahanj</bdi></b><div><a href="https://github.com/mohsenahanj" target="_blank" rel="noopener">GitHub: github.com/mohsenahanj</a></div></section>`
  );
};
TABS[3][1] = 'بیشتر';
let queue = [];
P.onended = () => {
  quiet();
  if (queue.length)
    setTimeout(() => {
      if (queue.length) play(queue.shift());
    }, 700);
};
const _go = go;
go = function (v, a, x) {
  queue = [];
  P.pause();
  _go(v, a, x);
  const m = $('#m');
  m.classList.toggle('tint', v == 'chap');
  if (v == 'chap') m.style.setProperty('--h', HU[a]);
};
const tint = (n) => {
  $('#m').classList.add('tint');
  $('#m').style.setProperty('--h', hue(n));
};
const _flash = flash;
flash = function () {
  _flash();
  if (deck[0]) tint(deck[0].n);
};
const _ask = ask;
ask = function () {
  _ask();
  const e = quiz.q[quiz.i];
  if (!e) {
    if (quiz.s >= quiz.q.length * 0.8) confetti();
    return;
  }
  tint(e.n);
  if (quiz.listen) {
    const q = $('#m .c');
    q.innerHTML = btn('f' + e.n) + '<span>گوش دهید و معنی را انتخاب کنید</span>';
    play('f' + e.n, q.firstChild);
  }
};
const _find = find;
find = function () {
  _find();
  document.querySelectorAll('[data-one]').forEach((b) => {
    b.classList.add('tint');
    b.style.setProperty('--h', hue(+b.dataset.one));
  });
};
const _click = document.onclick;
document.onclick = (v) => {
  const t = v.target.closest('.w,button');
  if (!t) return;
  const d = t.dataset;
  if ('today' in d) {
    deck = daily();
    go('cards');
    flash();
  } else if ('listen' in d) {
    go('cards');
    quiz = { q: mix(D).slice(0, 10), i: 0, s: 0, listen: true };
    ask();
  } else if ('start' in d && $('#deck').value == 'today') {
    deck = daily();
    flash();
  } else if (d.all) {
    if (queue.length) {
      queue = [];
      P.pause();
      t.textContent = 'پخش پشت‌سرهم';
    } else {
      queue = range(+d.all).flatMap((e) => ['f' + e.n, 'e' + e.n]);
      t.textContent = 'توقف پخش';
      play(queue.shift());
    }
  } else if ('reset' in d) {
    if (!t.dataset.sure) {
      t.dataset.sure = 1;
      t.textContent = 'مطمئنید؟ دوباره بزنید';
    } else {
      Object.assign(S, { fav: [], ok: [], box: {}, streak: 0, day: 0, count: 0 });
      save();
      go('home');
    }
  } else if ('ics' in d) {
    const c = cal(),
      a = document.createElement('a');
    a.href = URL.createObjectURL(
      new Blob(
        [
          [
            'BEGIN:VCALENDAR',
            'VERSION:2.0',
            'PRODID:fr250',
            'BEGIN:VEVENT',
            'UID:fr250-daily',
            'DTSTAMP:' + c.s,
            'DTSTART:' + c.s,
            'DURATION:PT10M',
            'RRULE:FREQ=DAILY',
            'SUMMARY:' + c.title,
            'BEGIN:VALARM',
            'TRIGGER:PT0M',
            'ACTION:DISPLAY',
            'DESCRIPTION:' + c.title,
            'END:VALARM',
            'END:VEVENT',
            'END:VCALENDAR',
          ].join('\r\n'),
        ],
        { type: 'text/calendar' },
      ),
    );
    a.download = 'french-reminder.ics';
    a.click();
  } else if ('notify' in d) {
    window.Notification
      ? Notification.requestPermission().then((p) =>
          toast(p == 'granted' ? 'اعلان فعال شد.' : 'اجازه‌ی اعلان داده نشد.'),
        )
      : toast('این مرورگر اعلان ندارد.');
  } else {
    if (d.say || t.matches('.w')) queue = [];
    _click(v);
    if (d.t == 'ok' && t.classList.contains('on')) learn(+d.n, true);
  }
};
document.addEventListener('change', (e) => {
  const i = e.target.id;
  if (i == 'time' || i == 'goal' || i == 'theme') {
    S[i] = i == 'goal' ? +e.target.value : e.target.value;
    save();
    if (i == 'theme' && !S.theme) {
      delete document.documentElement.dataset.theme;
      document.documentElement.style.colorScheme = '';
    }
    theme();
    go('help');
  }
});
if (PWA)
  setInterval(() => {
    const n = new Date();
    if (
      window.Notification &&
      Notification.permission == 'granted' &&
      S.notified != today() &&
      n.toTimeString().slice(0, 5) == S.time
    ) {
      S.notified = today();
      save();
      navigator.serviceWorker.ready.then((r) => r.showNotification('وقت مرور فرانسه است'));
    }
  }, 30000);

const ico = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
let part = 0,
  filt = '';
const q = (a, h, p, l) =>
  `<button class="tint" style="--h:${h}" ${a}><span>${ico(p)}</span>${l}</button>`;
const tiles = () =>
  `<div class="mut" style="grid-column:1/-1;text-align:center"><bdi>${PARTS[part][0]}</bdi><br>${PARTS[part][1]}</div>` +
  C.map((c, i) => [c, i])
    .filter(([, i]) => part == (i < 6 ? 0 : i < 16 ? 1 : 2))
    .map(([c, i]) => {
      const r = range(i),
        k = r.filter((e) => S.ok.includes(e.n)).length;
      return `<button class="tile tint" style="--h:${HU[i]}" data-ch="${i}"><span class="idx">${fnum(i + 1)}</span><b>${c[2]}</b><small><span>${fnum(k)} از ${fnum(r.length)}</span></small><span class="bar"><i style="transform:scaleX(${k / r.length})"></i></span></button>`;
    })
    .join('');
const item = (e) =>
  `<div class="item tint" style="--h:${hue(e.n)}">${btn('f' + e.n)}<button class="op" data-open="${e.n}"><span class="fr">${e.fr}</span><span>${e.fa}</span></button>${S.fav.includes(e.n) ? `<button class="star" data-unfav="${e.n}" aria-label="حذف از ذخیره‌ها">${ico(STAR)}</button>` : ''}${S.ok.includes(e.n) ? `<span class="chk">${ico(CHECK)}</span>` : ''}</div>`;
views.home = () => {
  const d = D[today() % 250],
    n = daily().length;
  return `<div class="stats"><span>${ico('M12 3c1 4 6 5 6 11a6 6 0 01-12 0c0-3 2-4 3-6 1 2 2 2 2 2 1-2 1-4 1-7z')}${fnum(S.day >= today() - 1 ? S.streak : 0)} روز</span><span>${ico('M5 13l4 4L19 7')}${fnum(S.ok.length)} از ۲۵۰</span></div>
<section class="today"><div>تمرین امروز</div><h2>${fnum(n)} کارت، حدود ${fnum(Math.ceil(n / 3))} دقیقه</h2><span class="bar"><i style="transform:scaleX(${Math.min(1, done() / S.goal)})"></i></span><button class="chunk" data-today>شروع کنیم</button></section>
<div class="quick">${q('data-listen', 265, 'M4 14v-2a8 8 0 0116 0v2M4 14h3v6H4zM17 14h3v6h-3z', 'شنیداری')}${q('data-quiz="-1"', 22, 'M9 9a3 3 0 115 2c-1 1-2 1-2 3M12 18v.5', 'آزمون')}${q('data-deck="new"', 160, 'M4 8h12v12H4zM8 4h12v12', 'فلش‌کارت')}${q('data-saved', 42, STAR, 'ذخیره‌ها' + (S.fav.length ? ' (' + fnum(S.fav.length) + ')' : ''))}</div>
<div class="seg">${['استدلال', 'موضوع‌ها', 'عامیانه'].map((l, i) => `<button data-part="${i}" class="${i == part ? 'sel' : ''}">${l}</button>`).join('')}</div><div class="tiles" id="tiles">${tiles()}</div>
<section class="c tint" style="--h:${hue(d.n)}"><div class="mut">عبارت امروز</div><div class="row ltr">${btn('f' + d.n)}<button class="op fr big" data-open="${d.n}">${d.fr}</button></div><div>${d.fa}</div></section>`;
};
views.chap = (i) =>
  `<section class="banner"><div class="fr">${C[i][1]}</div><div class="mut">${fnum(range(i).length)} عبارت. برای مثال و نکته، روی عبارت بزنید.</div><div class="row" style="margin-top:12px"><button data-deck="${i}">فلش‌کارت</button><button data-quiz="${i}">تمرین</button><button data-all="${i}">پخش پشت‌سرهم</button></div></section>` +
  range(i).map(item).join('');
views.search = () => {
  filt = '';
  setTimeout(find);
  return `<input id="q" type="search" placeholder="جستجو به فرانسوی یا فارسی" enterkeyhint="search"><div class="chips">${[
    ['', 'همه'],
    ['fav', 'ذخیره‌ها'],
    ['courant', 'معیار'],
    ['soutenu', 'رسمی'],
    ['familier', 'عامیانه'],
    ['CE', 'CE'],
    ['CO', 'CO'],
    ['EE', 'EE'],
    ['EO', 'EO'],
  ]
    .map(([v, l]) => `<button data-f="${v}" class="${v ? '' : 'on'}">${l}</button>`)
    .join('')}</div><div id="res"></div>`;
};
find = function () {
  const box = $('#q');
  if (!box) return;
  const norm = (x) =>
      x
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f\u200c]/g, ''),
    t = norm(box.value.trim());
  const r = D.filter(
    (e) =>
      (!t || norm(e.fr + ' ' + e.ex + ' ' + e.fa + ' ' + e.exfa).includes(t)) &&
      (!filt || (filt == 'fav' ? S.fav.includes(e.n) : e.r == filt || e.x.includes(filt))),
  );
  if (!t && !filt) r.sort((a, b) => a.fr.localeCompare(b.fr, 'fr'));
  $('#res').innerHTML =
    r.map(item).join('') ||
    (filt == 'fav'
      ? '<p class="mut">هنوز چیزی ذخیره نکرده‌اید. در صفحه‌ی هر عبارت «ذخیره» را بزنید.</p>'
      : '') ||
    '<p class="mut">چیزی پیدا نشد. عبارت دیگری بنویسید یا فیلتر را بردارید.</p>';
};
views.cards = () =>
  `<section class="today"><div>مرور هوشمند</div><h2>${fnum(daily().length)} کارت آماده است</h2><button class="chunk" data-today>شروع مرور</button></section><div class="quick">${q('data-deck="new"', 160, 'M12 5v14M5 12h14', 'تازه‌ها')}${q('data-deck="fav"', 42, 'M6 4h12v16l-6-4-6 4z', 'ذخیره‌ها')}${q('data-deck="all"', 214, 'M4 8h12v12H4zM8 4h12v12', 'همه')}${q('data-listen', 265, 'M4 14v-2a8 8 0 0116 0v2M4 14h3v6H4zM17 14h3v6h-3z', 'شنیداری')}</div><button class="wide" data-quiz="-1">آزمون تصادفی ۱۰ سؤالی</button>`;
let cur_n = 0;
function sheet(n) {
  push();
  cur_n = n;
  const el = $('#sheet');
  el.className = 'tint open';
  el.style.setProperty('--h', hue(n));
  $('#shade').classList.add('open');
  $('#sb').innerHTML =
    card(D[n - 1]) +
    `<div class="row grow"><button data-step="-1" ${n == 1 ? 'disabled' : ''}>قبلی</button><button class="primary" data-step="1" ${n == 250 ? 'disabled' : ''}>بعدی</button></div>`;
  el.scrollTop = 0;
}
function shut() {
  $('#sheet').classList.remove('open');
  $('#shade').classList.remove('open');
  $('#sheet').style.transform = '';
}
const focus = (title) => {
  shut();
  document.body.classList.remove('home');
  document.body.classList.add('focus');
  push();
  $('#back').hidden = false;
  $('#h').textContent = title;
};
const _go2 = go;
go = function (v, a, x) {
  shut();
  document.body.classList.remove('focus');
  _go2(v, a, x);
  if (v == 'home') $('#h').innerHTML = '<bdi dir="ltr">Bonjour !</bdi>';
};
const _flash2 = flash;
flash = function () {
  _flash2();
  if (deck[0]) focus('مرور');
};
const _ask2 = ask;
ask = function () {
  _ask2();
  if (quiz.q[quiz.i]) focus('آزمون');
};
const _click2 = document.onclick;
document.onclick = (v) => {
  if (v.target.id == 'shade') return shut();
  const t = v.target.closest('.w,button');
  if (!t) return;
  const d = t.dataset;
  if (d.open) sheet(+d.open);
  else if (d.step) {
    queue = [];
    P.pause();
    sheet(cur_n + +d.step);
  } else if (d.part) {
    part = +d.part;
    t.parentNode.querySelectorAll('button').forEach((b) => b.classList.toggle('sel', b == t));
    $('#tiles').innerHTML = tiles();
  } else if ('f' in d) {
    filt = d.f;
    t.parentNode.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b == t));
    find();
  } else if (d.deck) {
    const k = d.deck;
    deck = mix(
      k == 'all'
        ? D
        : k == 'new'
          ? D.filter((e) => !S.ok.includes(e.n)).slice(0, S.goal)
          : k == 'fav'
            ? D.filter((e) => S.fav.includes(e.n))
            : range(+k),
    );
    if (!deck.length)
      return toast(k == 'fav' ? 'هنوز عبارتی ذخیره نکرده‌اید.' : 'کارت تازه‌ای نمانده.');
    go('cards');
    flash();
  } else _click2(v);
};
let y0 = null;
const g = $('.grab');
g.onpointerdown = (e) => {
  if (e.target.closest('button')) return;
  y0 = e.clientY;
  g.setPointerCapture(e.pointerId);
  $('#sheet').style.transition = 'none';
};
g.onpointermove = (e) => {
  if (y0 != null) $('#sheet').style.transform = `translateY(${Math.max(0, e.clientY - y0)}px)`;
};
g.onpointerup = g.onpointercancel = (e) => {
  if (y0 == null) return;
  const dy = e.clientY - y0;
  y0 = null;
  $('#sheet').style.transition = '';
  dy > 80 ? shut() : ($('#sheet').style.transform = '');
};
document.addEventListener('keydown', (e) => e.key == 'Escape' && shut());
const HERO = 'asset/app-hero.jpg',
  AVA = 'asset/app-author.jpg',
  BR = {
    github:
      'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12',
    instagram:
      'M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077',
    telegram:
      'M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z',
  };
const _home = views.home;
views.home = () =>
  `<section class="hero2"><img src="${HERO}" alt="Paris et la tour Eiffel au coucher du soleil"><button data-slow class="icon ${S.slow ? 'on' : ''}" aria-label="تلفظ آهسته">${ico('M4 17a8 8 0 1116 0zM12 17l-4-4')}</button><h2 lang="fr"><b>250</b>expressions essentielles<em>du français</em></h2></section>` +
  _home();
const link = (u, l, p, brand) =>
  `<a href="${u}" target="_blank" rel="noopener">${brand ? `<svg viewBox="0 0 24 24" style="fill:currentColor;stroke:none" aria-hidden="true"><path d="${BR[p]}"/></svg>` : ico(p)}<span>${l}</span></a>`;
let opened = '';
document.addEventListener(
  'toggle',
  (e) => {
    const k = e.target.dataset.k;
    if (e.target.open) opened = k;
    else if (opened == k) opened = '';
  },
  true,
);
const acc = (k, h, p, t, body) =>
  `<details class="acc tint" style="--h:${h}" data-k="${k}"${opened == k ? ' open' : ''}><summary><span>${ico(p)}</span>${t}</summary><div>${body}</div></details>`;
const oldHelp = views.help;
views.help = () => {
  const x = document.createElement('div');
  x.innerHTML = oldHelp();
  const sec = [...x.querySelectorAll('section')];
  const find_ = (t) => sec.find((e) => e.querySelector(t));
  const rem = find_('#time'),
    set = find_('#goal');
  rem.querySelector('b').remove();
  const book = document.createElement('div');
  book.innerHTML = BOOK;
  const T = [
    ['درباره‌ی کتاب', 214, 'M5 4h14v16H5zM9 8h6'],
    ['چگونه از کتاب استفاده کنیم', 160, 'M12 3a9 9 0 100 18 9 9 0 000-18zM12 11v6M12 7v.5'],
    ['سطح زبان و بخش‌های امتحان', 42, 'M4 20V10M10 20V4M16 20v-7M22 20H2'],
    ['مقدمه‌ی زبان عامیانه', 335, 'M4 5h16v11H9l-5 4z'],
    ['مجموعه‌ی «سیر تا پیاز»', 22, 'M3 9l9-5 9 5-9 5zM7 12v5c3 2 7 2 10 0v-5'],
  ];
  return (
    `<section class="pro author"><img src="${AVA}" alt="Niloufar Academy"><h3>Niloufar Aghababaei</h3><p>نویسنده و تهیه‌کننده‌ی کتاب. آموزش فرانسه از تلفظ و پایه تا آستانه‌ی B2 در <bdi>Niloufar Academy</bdi>.</p><div class="links">${link('https://www.instagram.com/french.with.niloufar/?hl=fa', 'اینستاگرام', 'instagram', 1)}${link('https://t.me/quotidiendeniloufar', 'تلگرام', 'telegram', 1)}${link('https://www.niloufar.academy', 'وب‌سایت', 'M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18')}</div></section>
<section class="pro dev"><div class="mono"><img src="asset/app-developer.jpg" alt="Mohsen Ahanj"></div><div><h3>Mohsen Ahanj</h3><p>طراحی و توسعه‌ی اپ</p></div><div class="links">${link('https://github.com/mohsenahanj', 'GitHub', 'github', 1)}${link('https://www.instagram.com/mohsen.ahanj', 'اینستاگرام', 'instagram', 1)}</div></section>` +
    acc(
      'rem',
      28,
      'M6 9a6 6 0 0112 0c0 6 2 7 2 7H4s2-1 2-7M10 20h4',
      'یادآوری روزانه',
      rem.innerHTML,
    ) +
    acc('set', 265, 'M4 7h10M18 7h2M4 17h2M10 17h10M14 4v6M6 14v6', 'تنظیمات', set.innerHTML) +
    [...book.children]
      .map((e, i) => {
        if (i) e.querySelector('b')?.remove();
        return acc('b' + i, T[i][1], T[i][2], T[i][0], e.innerHTML);
      })
      .join('')
  );
};
const _go3 = go;
go = function (v, a, x) {
  _go3(v, a, x);
  document.body.classList.toggle('home', v == 'home');
  const tab = v == 'chap' ? 'home' : v,
    d = $('#dock');
  d.querySelectorAll('button').forEach((b, i) => {
    const on = b.dataset.go == tab;
    b.classList.toggle('sel', on);
    if (on) d.style.setProperty('--i', i);
  });
};
let at = ['home'],
  origin = ['home'];
function push() {
  try {
    if (!history.state) history.pushState(1, '');
  } catch (e) {}
}
const isOpen = (c) => document.body.classList.contains(c),
  inner = () => $('#sheet').classList.contains('open') || isOpen('focus') || at[0] == 'chap';
function step() {
  if ($('#sheet').classList.contains('open')) return shut();
  if (isOpen('focus')) return go(origin[0], origin[1], 24);
  if (at[0] == 'chap') go('home', 0, 24);
}
const _go4 = go;
go = function (v, a, x) {
  at = [v, a];
  _go4(v, a, x);
  if (v == 'chap') push();
};
const _click4 = document.onclick;
document.onclick = (v) => {
  const t = v.target.closest('button');
  if (!isOpen('focus')) origin = at;
  if (t && 'back' in t.dataset) return step();
  if (t && 'x' in t.dataset) return shut();
  _click4(v);
};
addEventListener('popstate', () => {
  step();
  if (inner()) push();
});
const STAR = 'M12 4l2.5 5 5.5.8-4 3.9 1 5.5-5-2.7-5 2.7 1-5.5-4-3.9 5.5-.8z',
  CHECK = 'M5 13l4 4L19 7';
let list = [];
const near = (k) => list[list.indexOf(cur_n) + k];
const paint = () =>
  document.querySelectorAll('#sb [data-t]').forEach((b) => {
    const k = b.dataset.t,
      on = S[k].includes(+b.dataset.n);
    b.classList.toggle('on', on);
    b.setAttribute('aria-pressed', on);
    b.innerHTML =
      ico(k == 'fav' ? STAR : CHECK) + ' ' + (k == 'ok' ? 'یاد گرفتم' : on ? 'ذخیره شد' : 'ذخیره');
  });
const _toast = toast;
toast = function (t) {
  document.querySelectorAll('.toast').forEach((x) => x.remove());
  _toast(t);
};
const _sheet = sheet;
sheet = function (n) {
  const was = $('#sheet').classList.contains('open');
  _sheet(n);
  $('#sb [data-step="-1"]').disabled = !near(-1);
  $('#sb [data-step="1"]').disabled = !near(1);
  paint();
  if (was)
    $('#sb').animate(
      [
        { opacity: 0, transform: 'translateX(-28px)' },
        { opacity: 1, transform: 'none' },
      ],
      { duration: 240, easing: 'ease-out' },
    );
};
function redraw() {
  if ($('#res')) find();
  else
    document
      .querySelectorAll('#m .item')
      .forEach((el) => (el.outerHTML = item(D[el.querySelector('[data-open]').dataset.open - 1])));
}
const _click6 = document.onclick;
document.onclick = (v) => {
  const t = v.target.closest('.w,button');
  if (!t) return _click6(v);
  const d = t.dataset;
  if (d.open) {
    const l = [...document.querySelectorAll('#m .item [data-open]')].map((b) => +b.dataset.open);
    list = t.closest('.item') ? l : D.map((e) => e.n);
    return _click6(v);
  }
  if (d.step) {
    queue = [];
    P.pause();
    const n = near(+d.step);
    if (n) sheet(n);
    return;
  }
  if (d.unfav) {
    S.fav = S.fav.filter((x) => x != d.unfav);
    save();
    toast('از ذخیره‌ها حذف شد');
    return redraw();
  }
  if ('saved' in d) {
    go('search');
    filt = 'fav';
    $('#h').textContent = 'ذخیره‌ها';
    document
      .querySelectorAll('[data-f]')
      .forEach((b) => b.classList.toggle('on', b.dataset.f == 'fav'));
    return;
  }
  _click6(v);
  if (d.t) {
    const n = +d.n,
      on = S[d.t].includes(n);
    if (d.t == 'fav') toast(on ? 'به ذخیره‌ها اضافه شد' : 'از ذخیره‌ها حذف شد');
    else if (!on) {
      delete S.box[n];
      save();
    }
    paint();
    redraw();
    t.animate(
      [{ transform: 'scale(1)' }, { transform: 'scale(1.07)' }, { transform: 'scale(1)' }],
      250,
    );
    if (d.t == 'ok' && on)
      setTimeout(() => {
        if (cur_n != n || !$('#sheet').classList.contains('open')) return;
        const m = near(1);
        m ? sheet(m) : toast('این آخرین عبارت این فهرست بود.');
      }, 650);
  }
};
const hide = () => $('#splash').classList.add('out');
$('#splash').onclick = hide;
setTimeout(hide, Math.max(600, 1800 - performance.now()));
$('#slow').classList.toggle('on', S.slow);
go('home');
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
