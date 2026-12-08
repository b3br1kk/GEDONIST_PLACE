/* Hedonist Place v5 — «Один вечер в доме», бумажная вырезка. Без библиотек. */
(() => {
  const root = document.documentElement;
  const body = document.body;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const saveData = !!(navigator.connection && navigator.connection.saveData);
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };

  /* ---------- Видео первого экрана: вертикальное или горизонтальное по пропорции экрана ---------- */
  const video = $('.hero__video');
  if (video) {
    const k = innerWidth / innerHeight < 0.8 ? 'Tall' : 'Wide';
    video.poster = video.dataset['poster' + k];
    if (reduce || saveData) video.classList.add('is-static');
    else {
      video.src = video.dataset['src' + k];
      video.addEventListener('playing', () => video.classList.add('is-playing'), { once: true });
      video.play().catch(() => video.classList.add('is-static'));
      new IntersectionObserver(([e]) => { e.isIntersecting ? video.play().catch(() => {}) : video.pause(); }).observe(video);
    }
  }

  /* ---------- Проявление: заголовок по словам, цифры часов, бумажные листы ---------- */
  const title = $('.hero__title');
  if (title) {
    const text = title.textContent.trim();
    title.setAttribute('aria-label', text);
    title.innerHTML = text.split(/\s+/).map((w, i) => `<span class="w" style="--i:${i}" aria-hidden="true">${w}</span>`).join(' ');
  }
  $$('.hour__time time').forEach(t => {
    const txt = t.textContent;
    t.setAttribute('aria-label', txt);
    t.innerHTML = [...txt].map((c, i) => `<span class="d" style="--i:${i}" aria-hidden="true">${c}</span>`).join('');
  });
  // лист бумаги под кадром главы — через раз с другой стороны
  $$('.hour:not(.hour--full):not(.hour--scene) .hour__media').forEach((fig, i) => {
    fig.classList.add('has-sheet');
    fig.insertAdjacentHTML('afterbegin', `<span class="sheet${i % 2 ? ' sheet--b' : ''}" aria-hidden="true"></span>`);
  });
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add('is-ready')));

  /* ---------- Свет по часам: цвета перетекают плавно по прокрутке ---------- */
  const PAL = {
    day:    { bg: '#F2EBDF', fg: '#1E211C', fg2: '#4D5148', ac: '#A8301F' },
    dusk:   { bg: '#1C2731', fg: '#F2EBDF', fg2: '#B9C2C6', ac: '#C0714A' },
    steam:  { bg: '#2B1D15', fg: '#F2EBDF', fg2: '#CDB9A6', ac: '#C0714A' },
    night:  { bg: '#101A1B', fg: '#F2EBDF', fg2: '#A9BAB4', ac: '#C0714A' },
    cinema: { bg: '#0E0C0B', fg: '#F2EBDF', fg2: '#B3A99E', ac: '#C0714A' }
  };
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  Object.values(PAL).forEach(p => { for (const k in p) p[k] = rgb(p[k]); });
  const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
  const lum = c => (0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]) / 255;
  const css = c => `rgb(${c[0]} ${c[1]} ${c[2]})`;
  // смешение в OKLab и через тёплые сумерки — без грязно-серой середины
  const lin = v => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
  const gam = v => Math.round(255 * clamp(v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055));
  const toLab = c => { const [r, g, b] = c.map(lin);
    const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b), m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b), s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
    return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s]; };
  const fromLab = ([L, A, B]) => { const l = (L + 0.3963377774 * A + 0.2158037573 * B) ** 3, m = (L - 0.1055613458 * A - 0.0638541728 * B) ** 3, s = (L - 0.0894841775 * A - 1.291485548 * B) ** 3;
    return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s].map(gam); };
  const mixLab = (a, b, t) => { const A = toLab(a), B = toLab(b); return fromLab(A.map((v, i) => v + (B[i] - v) * t)); };
  const DUSK = rgb('#6E4F45'), DUSK_AC = rgb('#F2C9A0');
  const blend = (a, b, t) => {
    if ((lum(a) < 0.4) === (lum(b) < 0.4)) return mixLab(a, b, t);
    return t < 0.5 ? mixLab(a, DUSK, t * 2) : mixLab(DUSK, b, (t - 0.5) * 2);
  };

  const hero = $('.hero');
  const lit = [hero, ...$$('main [data-light]')].filter(Boolean);
  let anchors = [];
  function measure() {
    anchors = lit.map(el => {
      const r = el.getBoundingClientRect();
      const top = r.top + scrollY;
      return { y: top + Math.min(r.height / 2, innerHeight * 0.6), pal: PAL[el.dataset.light || 'day'] };
    });
  }
  let lastKey = '';
  function paint() {
    if (!anchors.length) return;
    const y = scrollY + innerHeight * 0.5;
    let i = 0;
    while (i < anchors.length - 1 && y > anchors[i + 1].y) i++;
    const A = anchors[i], B = anchors[Math.min(i + 1, anchors.length - 1)];
    const t = B === A ? 0 : smooth(0.4, 0.6, (y - A.y) / (B.y - A.y));
    const bg = blend(A.pal.bg, B.pal.bg, t);
    // текст переключается по яркости фона, а не по середине — так он не тонет в сером
    const darkA = lum(A.pal.bg) < 0.4, darkB = lum(B.pal.bg) < 0.4;
    const f = darkA === darkB ? t : (darkA ? smooth(0.3, 0.42, lum(bg)) : 1 - smooth(0.3, 0.42, lum(bg)));
    const fg = mix(A.pal.fg, B.pal.fg, f), fg2 = mix(A.pal.fg2, B.pal.fg2, f);
    // в сумерках акцент светлеет, чтобы цифры часа читались на тёплом фоне
    const glow = darkA === darkB ? 0 : 1 - Math.abs(t - 0.5) * 2;
    const ac = mix(mix(A.pal.ac, B.pal.ac, f), DUSK_AC, glow);
    const dark = 1 - smooth(0.15, 0.6, lum(bg));
    const key = bg + fg;
    if (key === lastKey) return;
    lastKey = key;
    const s = body.style;
    s.setProperty('--bg', css(bg));
    s.setProperty('--fg', css(fg));
    s.setProperty('--fg-2', css(fg2));
    s.setProperty('--accent', css(ac));
    s.setProperty('--line', `rgb(${fg[0]} ${fg[1]} ${fg[2]} / ${0.14 + dark * 0.02})`);
    const a1 = (0.5 + dark * 0.35).toFixed(2), a2 = (0.25 + dark * 0.3).toFixed(2);
    s.setProperty('--shade', `0 36px 72px -44px rgb(0 0 0 / ${a1}), 0 12px 26px -18px rgb(0 0 0 / ${a2})`);
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.content = css(bg);
  }
  root.classList.add('lit');

  /* ---------- Шапка: сжимается, прячется при прокрутке вниз, показывает прогресс вечера ---------- */
  const head = $('#head');
  const evStart = $('#v1600');
  const evEnd = $('#v1000');
  const progress = $('.head__progress');
  let lastY = scrollY;

  /* ---------- 16:00: бумажные шторы расходятся по прокрутке ---------- */
  const scene = $('.scene');
  function sceneTick() {
    if (!scene) return;
    const r = scene.getBoundingClientRect();
    if (r.bottom < -100 || r.top > innerHeight + 100) return;
    const p = clamp((innerHeight - r.top) / (innerHeight + r.height));
    // шаги по 1/28 — движение чуть «покадровое», как у бумажной анимации
    const q = v => Math.round(v * 28) / 28;
    scene.style.setProperty('--p', q(p).toFixed(3));
    scene.style.setProperty('--open-s', q(smooth(0.12, 0.38, p)).toFixed(3));
    scene.style.setProperty('--open-b', q(smooth(0.18, 0.44, p)).toFixed(3));
    scene.style.setProperty('--open', smooth(0.2, 0.44, p).toFixed(3));
  }

  function onScroll() {
    const y = scrollY;
    head.classList.toggle('is-scrolled', y > 10);
    const heroEnd = hero.offsetTop + hero.offsetHeight;
    if (!body.classList.contains('menu-open')) {
      if (y > heroEnd && y > lastY + 6) head.classList.add('is-hidden');
      else if (y < lastY - 6 || y <= heroEnd) head.classList.remove('is-hidden');
    }
    lastY = y;
    const a = evStart.offsetTop - innerHeight * 0.5;
    const b = evEnd.offsetTop + evEnd.offsetHeight - innerHeight * 0.5;
    progress.style.setProperty('--p', clamp((y - a) / (b - a)).toFixed(4));
    head.classList.toggle('is-evening', y > a && y < b + innerHeight * 0.4);
    paint();
    if (!reduce) sceneTick();
  }
  let ticking = false;
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { ticking = false; onScroll(); }); } }, { passive: true });
  const relayout = () => { measure(); lastKey = ''; onScroll(); placePill(); };
  addEventListener('resize', relayout);
  addEventListener('load', relayout);
  measure();
  onScroll();

  /* ---------- Часы в шапке: «таблетка» едет к текущей главе ---------- */
  const hoursNav = $('.hours');
  const pill = $('.hours__pill');
  const hourLinks = $$('.hours a');
  let activeId = null;
  function placePill() {
    const a = hourLinks.find(l => l.dataset.hour === activeId);
    hourLinks.forEach(l => l.classList.toggle('is-active', l === a));
    if (!a || !a.offsetWidth) { hoursNav.classList.remove('has-active'); return; }
    hoursNav.classList.add('has-active');
    pill.style.width = a.offsetWidth + 'px';
    pill.style.transform = `translateX(${a.offsetLeft}px)`;
  }
  const hourIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      body.dataset.light = e.target.dataset.light || 'day';
      activeId = e.target.classList.contains('hour') ? e.target.id : null;
      placePill();
    });
  }, { rootMargin: '-50% 0px -50% 0px' });
  lit.forEach(el => hourIO.observe(el));

  /* ---------- Главы, перемычки, контакты проявляются один раз ---------- */
  const revealIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('is-in');
      revealIO.unobserve(e.target);
    });
  }, { threshold: 0.18, rootMargin: '0px 0px -6% 0px' });
  $$('.hour, .between, .contacts').forEach(el => revealIO.observe(el));

  /* ---------- Видео в главах: грузятся у края экрана, играют только в кадре ---------- */
  const wideScreen = innerWidth / innerHeight >= 0.8 && innerWidth >= 900;
  const loops = $$('.hour__video');
  loops.forEach(v => { if (wideScreen && v.dataset.posterWide) v.poster = v.dataset.posterWide; });
  if (!(reduce || saveData)) {
    const loopIO = new IntersectionObserver(entries => {
      entries.forEach(e => {
        const v = e.target;
        if (e.isIntersecting) {
          if (!v.src) v.src = (wideScreen && v.dataset.srcWide) || v.dataset.src;
          v.play().catch(() => {});
        } else if (v.src) v.pause();
      });
    }, { rootMargin: '200px 0px' });
    loops.forEach(v => loopIO.observe(v));
  }

  /* ---------- Меню на телефоне ---------- */
  const menu = $('#menu');
  const menuBtn = $('.menu-btn');
  if (menu && menuBtn) {
    menu.hidden = false;
    menu.inert = true;
    $$('.menu__hours a, .menu__links a, .menu__cta, .menu__foot', menu).forEach((el, i) => el.style.setProperty('--i', i));
    const toggle = open => {
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.querySelector('.menu-btn__label').textContent = open ? 'Закрыть' : 'Меню';
      menu.classList.toggle('is-open', open);
      body.classList.toggle('menu-open', open);
      menu.inert = !open;
      if (open) head.classList.remove('is-hidden');
    };
    menuBtn.addEventListener('click', () => toggle(menuBtn.getAttribute('aria-expanded') !== 'true'));
    menu.addEventListener('click', e => { if (e.target.closest('a')) toggle(false); });
    addEventListener('keydown', e => { if (e.key === 'Escape' && body.classList.contains('menu-open')) { toggle(false); menuBtn.focus(); } });
    matchMedia('(min-width: 1100px)').addEventListener('change', e => { if (e.matches) toggle(false); });
  }

  /* ---------- Подбор цены и чек заявки ---------- */
  const form = $('#calc');
  if (form) {
    const receipt = $('.receipt', form);
    const printer = $('.printer', form);
    const lines = $('.receipt__lines', form);
    const out = $('output', form);
    const extra = $('.receipt__extra', form);
    const msg = $('.receipt__msg', form);
    const send = $('.receipt__send', form);
    const status = $('.receipt__status', form);
    const date = $('.receipt__date', form);
    const nb = s => s.replace(/ /g, ' ');
    const rub = n => nb(n.toLocaleString('ru-RU').replace(/\s/g, ' ') + ' ₽');
    let text = '', printed = false, prevRows = [];

    date.textContent = 'Заявка от ' + new Date().toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' });

    function feed(full) {
      if (reduce) { receipt.classList.add('is-printed'); return; }
      // бумага выходит рывками: короткий толчок — пауза — толчок
      const stops = full ? [-101, -90, -86, -71, -66, -50, -45, -29, -24, -9, -5, 0] : [-9, -4, -2, 0];
      const frames = stops.map((v, i) => ({ transform: `translateY(${v}%)`, offset: i / (stops.length - 1), easing: i % 2 ? 'steps(1, end)' : 'cubic-bezier(.3, 1.2, .5, 1)' }));
      printer.classList.add('is-busy');
      const anim = receipt.animate(frames, { duration: full ? 1250 : 320, fill: 'forwards' });
      anim.onfinish = () => { receipt.classList.add('is-printed'); anim.cancel(); printer.classList.remove('is-busy'); };
    }

    function update() {
      const we = form.day.value === 'we';
      const g = form.guests.value;
      const banya = form.banya.checked, chan = form.chan.checked;
      const total = (we ? 20000 : 15000) + (banya ? 4000 : 0) + (chan ? 4000 : 0);
      const guests = g === '15' ? 'до 15 гостей' : g === '25' ? '16–25 гостей' : 'больше 25 гостей';
      const rows = [
        [(we ? 'Выходные' : 'Будни') + ', сутки', rub(we ? 20000 : 15000)],
        ['Гостей: ' + (g === '15' ? 'до 15' : g === '25' ? '16–25' : 'больше 25'), g === '25' ? '+500 ₽/ч' : g === '26' ? 'в чате' : '—'],
        banya && ['Баня', rub(4000)],
        chan && ['Чан', rub(4000)]
      ].filter(Boolean);
      lines.innerHTML = rows.map(([a, b]) => {
        const isNew = printed && !prevRows.some(r => r[0] === a && r[1] === b);
        return `<li${isNew ? ' class="is-new"' : ''}><span>${nb(a)}</span><i></i><b>${nb(b)}</b></li>`;
      }).join('');
      prevRows = rows;

      const what = ['сутки', banya && 'баня', chan && 'чан'].filter(Boolean).join(' + ');
      let price = 'По сайту выходит ' + rub(total) + '.';
      extra.hidden = g === '15';
      if (g === '25') {
        extra.textContent = '+ 500 ₽ в час за компанию сверх 15 гостей';
        price = 'По сайту выходит ' + rub(total) + ' и 500 ₽ в час за компанию сверх 15 гостей.';
      } else if (g === '26') {
        extra.textContent = 'Больше 25 гостей — посчитаем вместе в чате';
        price = 'По сайту выходит от ' + rub(total) + ', но нас больше 25 — посчитаем вместе?';
      }
      text = 'Здравствуйте! Хотим к вам: ' + (we ? 'выходные' : 'будни') + ', ' + guests + ', ' + what + '. ' + price + ' Подскажите свободные даты?';
      msg.textContent = text;
      const next = (g === '26' ? 'от ' : '') + rub(total);
      if (out.textContent !== next) {
        out.textContent = next;
        out.classList.remove('is-changing'); void out.offsetWidth; out.classList.add('is-changing');
      }
      status.textContent = '';
    }
    form.addEventListener('change', () => { update(); if (printed) feed(false); });
    form.addEventListener('submit', e => e.preventDefault());
    update();

    // чек печатается один раз, когда блок попадает в кадр
    new IntersectionObserver(([e], io) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      printed = true;
      feed(true);
    }, { threshold: 0.25 }).observe($('.desk__right', form));

    function copy(t) {
      if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(t);
      return new Promise((ok, fail) => {
        const ta = document.createElement('textarea');
        ta.value = t; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy') ? ok() : fail(); } catch (err) { fail(err); }
        ta.remove();
      });
    }
    // ссылка открывает чат сама (обычный переход), копирование идёт параллельно
    send.addEventListener('click', () => {
      copy(text).then(
        () => { status.textContent = 'Текст скопирован — вставьте его в чат.'; },
        () => { status.textContent = 'Скопируйте текст заявки выше и вставьте в чат.'; }
      );
    });
  }

  /* ---------- Карта: Яндекс Карты со своей бумажной темой ---------- */
  const mapEl = $('#map');
  if (mapEl) {
    const lat = +mapEl.dataset.lat, lng = +mapEl.dataset.lng;
    const key = mapEl.dataset.apikey || window.YMAPS_KEY || '';
    const pinHTML = '<div class="map__pin"><span>Hedonist Place</span><svg viewBox="0 0 46 58" aria-hidden="true"><path d="M23 57S3 34 3 21a20 20 0 0 1 40 0c0 13-20 36-20 36z" fill="#A8301F"/><path d="M23 14.6c-1.5-2-4.8-1.3-4.8 1.4 0 2.6 4.8 5.8 4.8 5.8s4.8-3.2 4.8-5.8c0-2.7-3.3-3.4-4.8-1.4z" fill="#F2EBDF"/></svg></div>';
    // тема карты из палитры дома: бумага, шалфей, вода цвета зимнего неба
    const theme = [
      { elements: 'geometry', stylers: [{ saturation: -0.35 }] },
      { tags: { any: ['landscape', 'land'] }, elements: 'geometry', stylers: [{ color: '#EEE6D6' }] },
      { tags: { any: ['water'] }, elements: 'geometry', stylers: [{ color: '#B9C8C4' }] },
      { tags: { any: ['park', 'vegetation', 'national_park'] }, elements: 'geometry', stylers: [{ color: '#D3DBC6' }] },
      { tags: { any: ['road'] }, elements: 'geometry', stylers: [{ color: '#FBF8F1' }] },
      { tags: { any: ['road'] }, elements: 'geometry.outline', stylers: [{ color: '#D9CDB8' }] },
      { tags: { any: ['building'] }, elements: 'geometry', stylers: [{ color: '#E2D6C2' }] },
      { tags: { any: ['poi', 'transit'] }, elements: 'label', stylers: [{ visibility: 'off' }] },
      { elements: 'label.text.fill', stylers: [{ color: '#4D5148' }] },
      { elements: 'label.text.outline', stylers: [{ color: '#F2EBDF' }] }
    ];
    const iframe = () => {
      mapEl.innerHTML = `<iframe title="Карта: Hedonist Place в Сингапае" loading="lazy" src="https://yandex.ru/map-widget/v1/?ll=${lng}%2C${lat}&z=12&pt=${lng},${lat},pm2rdl&l=map"></iframe>`;
    };
    const v3 = () => new Promise((ok, fail) => {
      const s = document.createElement('script');
      s.src = `https://api-maps.yandex.ru/v3/?apikey=${encodeURIComponent(key)}&lang=ru_RU`;
      s.onload = ok; s.onerror = fail;
      document.head.appendChild(s);
    }).then(() => window.ymaps3.ready).then(() => {
      const { YMap, YMapDefaultSchemeLayer, YMapDefaultFeaturesLayer, YMapMarker } = window.ymaps3;
      mapEl.innerHTML = '';
      const map = new YMap(mapEl, { location: { center: [lng, lat], zoom: 12 }, behaviors: ['drag', 'pinchZoom', 'dblClick'] });
      map.addChild(new YMapDefaultSchemeLayer({ customization: theme }));
      map.addChild(new YMapDefaultFeaturesLayer());
      const pin = document.createElement('div');
      pin.innerHTML = pinHTML;
      map.addChild(new YMapMarker({ coordinates: [lng, lat] }, pin.firstElementChild));
    });
    new IntersectionObserver(([e], io) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      if (key) v3().catch(iframe); else iframe();
    }, { rootMargin: '400px 0px' }).observe(mapEl);
  }
})();
