/* Install guide (Add to Home Screen) and feedback form */
const MAIL = 'mohsenahanj7@gmail.com',
  UA = navigator.userAgent;
const IOS = /iPhone|iPad|iPod/.test(UA) || (/Macintosh/.test(UA) && navigator.maxTouchPoints > 1),
  ANDROID = /Android/.test(UA);
const IN_APP = /Instagram|FBAN|FBAV|FB_IAB|Telegram|Line\/|; wv\)/.test(UA),
  SAMSUNG_NET = /SamsungBrowser/.test(UA);
const STANDALONE =
  matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
let samsungPhone = /SAMSUNG|SM-[A-Z]\d/i.test(UA),
  installEvent = null;
if (navigator.userAgentData)
  navigator.userAgentData
    .getHighEntropyValues(['model'])
    .then((v) => {
      if (/^SM-/.test(v.model)) samsungPhone = true;
    })
    .catch(() => {});

function guide() {
  if (IN_APP)
    return [
      'اول در مرورگر باز کنید',
      [
        'از منوی همین صفحه، «Open in browser» را بزنید.',
        'در آیفون Safari و در اندروید Chrome یا Samsung Internet را انتخاب کنید.',
      ],
    ];
  if (IOS)
    return [
      'نصب روی آیفون',
      [
        'در Safari دکمه‌ی <b>⋯</b> و بعد <b>Share</b> را بزنید. در iOS قدیمی‌تر، دکمه‌ی Share پایین صفحه است.',
        'گزینه‌ی <b>Add to Home Screen</b> یا <b>Sur l’écran d’accueil</b> را انتخاب کنید.',
        'اگر <b>Open as Web App</b> دیدید روشن بماند و <b>Add</b> را بزنید.',
      ],
    ];
  if (SAMSUNG_NET)
    return [
      'نصب روی سامسونگ',
      [
        'منوی <b>☰</b> پایین مرورگر را بزنید.',
        '<b>Add page to</b> (یا Ajouter la page à) را انتخاب کنید.',
        '<b>Home screen</b> (Écran d’accueil) را بزنید.',
      ],
    ];
  return [
    samsungPhone ? 'نصب روی سامسونگ' : 'نصب روی اندروید',
    [
      'در Chrome منوی <b>⋮</b> بالای صفحه را بزنید.',
      '<b>Add to Home screen</b> (Ajouter à l’écran d’accueil) را انتخاب کنید.',
      '<b>Install</b> را تأیید کنید.',
    ],
  ];
}
function closeGuide() {
  const g = $('#ig');
  g && g.remove();
}
function showGuide() {
  closeGuide();
  const [title, steps] = guide(),
    g = document.createElement('div');
  g.id = 'ig';
  g.setAttribute('role', 'dialog');
  g.innerHTML = `<div class="ig-card"><img src="icon-192.png" alt=""><h2>${title}</h2><p class="mut">اپ را مثل یک برنامه‌ی واقعی، تمام‌صفحه و آفلاین داشته باشید.</p><ol>${steps.map((s) => `<li><span>${s}</span></li>`).join('')}</ol>${installEvent ? '<button class="primary wide" data-ig="install">نصب با یک لمس</button>' : ''}<button class="${installEvent ? '' : 'primary '}wide" data-ig="done">انجام دادم، دیگر نشان نده</button><button class="wide" data-ig="later">بعداً</button></div>`;
  document.body.append(g);
}
const markInstalled = () => {
  S.installed = true;
  save();
  closeGuide();
};
addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  installEvent = e;
  if ($('#ig')) showGuide();
});
addEventListener('appinstalled', markInstalled);
if (STANDALONE) markInstalled();
else if (PWA && (IOS || ANDROID) && !S.installed && !(S.installLater > Date.now()))
  setTimeout(showGuide, 2600);

function feedbackForm() {
  return `<input type="text" id="fb-name" placeholder="نام (اختیاری)" autocomplete="name"><input type="email" id="fb-mail" placeholder="ایمیل شما برای پاسخ (اختیاری)" autocomplete="email" dir="ltr"><select id="fb-type" aria-label="نوع پیام"><option>مشکل</option><option>پیشنهاد</option></select><textarea id="fb-text" rows="5" placeholder="مشکل یا پیشنهادتان را بنویسید"></textarea><input id="fb-honey" tabindex="-1" autocomplete="off" aria-hidden="true" class="honey"><button class="primary wide" data-fb="send">ارسال</button><button class="wide" data-fb="mail">ارسال با ایمیل خودم</button><p class="mut">مستقیم: <a href="mailto:${MAIL}">${MAIL}</a></p>`;
}
function message() {
  const v = (id) => $(id).value.trim();
  return { type: v('#fb-type'), name: v('#fb-name'), email: v('#fb-mail'), message: v('#fb-text') };
}
function byMail(m) {
  const a = document.createElement('a');
  a.href = `mailto:${MAIL}?subject=${encodeURIComponent('Français 250: ' + m.type)}&body=${encodeURIComponent(m.message + '\n\n' + m.name + ' ' + m.email)}`;
  a.target = '_blank';
  a.click();
}
async function send(button) {
  const m = message();
  if (!m.message) return toast('اول متن پیام را بنویسید.');
  if ($('#fb-honey').value) return;
  button.disabled = true;
  button.textContent = 'در حال ارسال…';
  try {
    const r = await fetch('https://formsubmit.co/ajax/' + MAIL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ ...m, _subject: 'Français 250: ' + m.type, _template: 'table' }),
    });
    const j = await r.json();
    if (String(j.success) !== 'true') throw 0;
    $('#fb-text').value = '';
    toast('پیام شما ارسال شد. ممنون!');
  } catch (e) {
    toast('ارسال مستقیم نشد؛ ایمیل شما باز می‌شود.');
    byMail(m);
  }
  button.disabled = false;
  button.textContent = 'ارسال';
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-ig],[data-fb]');
  if (!b) return;
  const { ig, fb } = b.dataset;
  if (ig == 'done') markInstalled();
  else if (ig == 'later') {
    S.installLater = Date.now() + 3 * 864e5;
    save();
    closeGuide();
  } else if (ig == 'install') {
    installEvent.prompt();
    installEvent.userChoice.then((c) => {
      if (c.outcome == 'accepted') markInstalled();
    });
    installEvent = null;
  } else if (ig == 'show') showGuide();
  else if (fb == 'send') send(b);
  else if (fb == 'mail') {
    const m = message();
    m.message ? byMail(m) : toast('اول متن پیام را بنویسید.');
  }
});
const helpPage = views.help;
views.help = () =>
  helpPage().replace(
    '<details',
    acc('fb', 335, 'M4 5h16v11H9l-5 4zM8 9h8M8 12h5', 'مشکل یا پیشنهاد', feedbackForm()) +
      (PWA
        ? acc(
            'ins',
            160,
            'M12 4v10M8 10l4 4 4-4M5 20h14',
            'نصب روی گوشی',
            '<button class="primary wide" data-ig="show">نمایش راهنمای نصب</button>',
          )
        : '') +
      '<details',
  );
