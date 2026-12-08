/* Место гедониста v4 — «Один вечер в доме». Без библиотек. */
(() => {
  const root = document.documentElement;
  const body = document.body;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const saveData = navigator.connection && navigator.connection.saveData;

  /* ---------- Видео первого экрана ---------- */
  const video = document.querySelector('.hero__video');
  function pickVideo() {
    const tall = innerWidth / innerHeight < 0.8;
    const k = tall ? 'Tall' : 'Wide';
    video.poster = video.dataset['poster' + k];
    if (reduce || saveData) { video.classList.add('is-static'); return; }
    video.src = video.dataset['src' + k];
    video.addEventListener('playing', () => video.classList.add('is-playing'), { once: true });
    video.play().catch(() => video.classList.add('is-static'));
  }
  if (video) {
    pickVideo();
    // петля не крутится, пока первый экран вне вида
    new IntersectionObserver(([e]) => {
      if (!video.src) return;
      if (e.isIntersecting) video.play().catch(() => {}); else video.pause();
    }).observe(video);
  }

  /* ---------- Проявление первого экрана ---------- */
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add('is-ready')));

  /* ---------- Свет по часам: фон страницы берёт цвет главы у середины экрана ---------- */
  const lit = [document.querySelector('.hero'), ...document.querySelectorAll('[data-light]:not(body)')];
  const lightOf = el => el.dataset.light || 'day';
  const lightIO = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) body.dataset.light = lightOf(e.target); });
  }, { rootMargin: '-50% 0px -50% 0px' });
  lit.forEach(el => el && lightIO.observe(el));

  /* ---------- Глава проявляется один раз ---------- */
  const hourIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('is-in');
      hourIO.unobserve(e.target);
    });
  }, { threshold: 0.22 });
  document.querySelectorAll('.hour').forEach(el => hourIO.observe(el));
  /* ---------- Видео в главах: грузится у края экрана, играет только в кадре ---------- */
  const loops = document.querySelectorAll('.hour__video');
  // широкая версия кадра — для горизонтального экрана, если она есть
  const wideScreen = innerWidth / innerHeight >= 0.8 && innerWidth >= 900;
  const pickSrc = v => (wideScreen && v.dataset.srcWide) || v.dataset.src;
  loops.forEach(v => { if (wideScreen && v.dataset.posterWide) v.poster = v.dataset.posterWide; });
  if (!(reduce || saveData)) {
    const loopIO = new IntersectionObserver(entries => {
      entries.forEach(e => {
        const v = e.target;
        if (e.isIntersecting) {
          if (!v.src) v.src = pickSrc(v);
          v.play().catch(() => {});
        } else if (v.src) v.pause();
      });
    }, { rootMargin: '200px 0px' });
    loops.forEach(v => loopIO.observe(v));
  }

  /* ---------- Подбор цены ---------- */
  const form = document.getElementById('calc');
  if (form) {
    const out = form.querySelector('output');
    const extra = form.querySelector('.calc__extra');
    const msg = form.querySelector('.calc__msg');
    const send = form.querySelector('.calc__send');
    const status = form.querySelector('.calc__status');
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
        extra.textContent = 'Больше 25 гостей — посчитаем вместе в чате.';
        price = 'По сайту выходит от ' + rub(total) + ', но нас больше 25 — посчитаем вместе?';
      }
      text = 'Здравствуйте! Хотим к вам: ' + (we ? 'выходные' : 'будни') + ', ' + guests + ', ' + what + '. ' + price + ' Подскажите свободные даты?';
      msg.textContent = text;
      const next = (g === '26' ? 'от ' : '') + rub(total);
      if (out.textContent !== next) {
        out.classList.add('is-changing');
        setTimeout(() => { out.textContent = next; out.classList.remove('is-changing'); }, reduce ? 0 : 160);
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
        () => { status.textContent = 'Текст скопирован — вставьте его в чат.'; },
        () => { status.textContent = 'Скопируйте текст заявки выше и вставьте в чат.'; }
      );
    });
  }
})();
