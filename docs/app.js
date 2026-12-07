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
})();
