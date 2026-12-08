/* Место гедониста v4 — «Один вечер в доме». Без библиотек. */
(() => {
  const root = document.documentElement;
  const body = document.body;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const saveData = !!(navigator.connection && navigator.connection.saveData);
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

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
      // петля не крутится, пока первый экран вне вида
      new IntersectionObserver(([e]) => { e.isIntersecting ? video.play().catch(() => {}) : video.pause(); }).observe(video);
    }
  }

  /* ---------- Проявление: заголовок по словам, шапка ---------- */
  const title = $('.hero__title');
  if (title) {
    const text = title.textContent.trim();
    title.setAttribute('aria-label', text);
    title.innerHTML = text.split(/\s+/).map((w, i) => `<span class="w" style="--i:${i}" aria-hidden="true">${w}</span>`).join(' ');
  }
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add('is-ready')));

  /* ---------- Шапка: сжимается, прячется при прокрутке вниз, показывает прогресс вечера ---------- */
  const head = $('#head');
  const hero = $('.hero');
  const evStart = $('#v1600');
  const evEnd = $('#v1000');
  const progress = $('.head__progress');
  let lastY = scrollY, ticking = false;

  function onScroll() {
    ticking = false;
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
    const p = Math.min(1, Math.max(0, (y - a) / (b - a)));
    progress.style.setProperty('--p', p.toFixed(4));
    head.classList.toggle('is-evening', y > a && y < b + innerHeight * 0.4);
  }
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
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
  addEventListener('resize', placePill);

  /* ---------- Свет по часам: фон страницы берёт цвет главы у середины экрана ---------- */
  const lit = [hero, ...$$('main [data-light]')];
  const lightIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      body.dataset.light = e.target.dataset.light || 'day';
      activeId = e.target.classList.contains('hour') ? e.target.id : null;
      placePill();
    });
  }, { rootMargin: '-50% 0px -50% 0px' });
  lit.forEach(el => el && lightIO.observe(el));

  /* ---------- Главы, перемычки и адрес проявляются один раз ---------- */
  const revealIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('is-in');
      revealIO.unobserve(e.target);
    });
  }, { threshold: 0.18, rootMargin: '0px 0px -6% 0px' });
  $$('.hour, .between, .where').forEach(el => revealIO.observe(el));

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

  /* ---------- Подбор цены ---------- */
  const form = $('#calc');
  if (form) {
    const out = $('output', form);
    const extra = $('.calc__extra', form);
    const msg = $('.calc__msg', form);
    const send = $('.calc__send', form);
    const status = $('.calc__status', form);
    const rub = n => n.toLocaleString('ru-RU').replace(/\s/g, ' ') + ' ₽';
    let text = '';

    function update() {
      const we = form.day.value === 'we';
      const g = form.guests.value;
      const banya = form.banya.checked, chan = form.chan.checked;
      const total = (we ? 20000 : 15000) + (banya ? 4000 : 0) + (chan ? 4000 : 0);
      const guests = g === '15' ? 'до 15 гостей' : g === '25' ? '16–25 гостей' : 'больше 25 гостей';
      const what = ['сутки', banya && 'баня', chan && 'чан'].filter(Boolean).join(' + ');
      let price = 'По сайту выходит ' + rub(total) + '.';
      extra.hidden = g === '15';
      if (g === '25') {
        extra.textContent = 'и 500 ₽ в час за всю компанию сверх 15 гостей';
        price = 'По сайту выходит ' + rub(total) + ' и 500 ₽ в час за компанию сверх 15 гостей.';
      } else if (g === '26') {
        extra.textContent = 'Больше 25 гостей\u00a0— посчитаем вместе в чате.';
        price = 'По сайту выходит от ' + rub(total) + ', но нас больше 25\u00a0— посчитаем вместе?';
      }
      text = 'Здравствуйте! Хотим к вам: ' + (we ? 'выходные' : 'будни') + ', ' + guests + ', ' + what + '. ' + price + ' Подскажите свободные даты?';
      msg.textContent = text;
      const next = (g === '26' ? 'от ' : '') + rub(total);
      if (out.textContent !== next) {
        out.classList.add('is-changing');
        setTimeout(() => { out.textContent = next; out.classList.remove('is-changing'); }, reduce ? 0 : 180);
      }
      status.textContent = '';
    }
    form.addEventListener('change', update);
    form.addEventListener('submit', e => e.preventDefault());
    update();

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
        () => { status.textContent = 'Текст скопирован\u00a0— вставьте его в чат.'; },
        () => { status.textContent = 'Скопируйте текст заявки выше и вставьте в чат.'; }
      );
    });
  }
})();
