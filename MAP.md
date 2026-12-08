# MAP — карта кода (генерируется scripts/project_map.py, руками не править)

Сначала читай эту карту, затем открывай только нужный диапазон строк файла.

## app.js — 195 строк

| Строка | Тип | Имя / триггер |
|---|---|---|
| 7 | fn | $ |
| 8 | fn | $$ |
| 10 | banner | Видео первого экрана: вертикальное или горизонталь |
| 25 | banner | Проявление: заголовок по словам, шапка ---------- |
| 34 | banner | Шапка: сжимается, прячется при прокрутке вниз, пок |
| 42 | fn | onScroll |
| 61 | banner | Часы в шапке: «таблетка» едет к текущей главе ---- |
| 66 | fn | placePill |
| 76 | banner | Свет по часам: фон страницы берёт цвет главы у сер |
| 88 | banner | Главы, перемычки и адрес проявляются один раз ---- |
| 98 | banner | Видео в главах: грузятся у края экрана, играют тол |
| 115 | banner | Меню на телефоне ---------- |
| 122 | fn | toggle |
| 136 | banner | Подбор цены ---------- |
| 144 | fn | rub |
| 147 | fn | update |
| 176 | fn | copy |

## index.html — 318 строк

| Строки | Блок | id | Класс |
|---|---|---|---|
| 27–50 | header | head | head |
| 34–41 | nav |  | hours |
| 42–45 | nav |  | head__links |
| 54–60 | nav |  | menu__hours |
| 61–64 | nav |  | menu__links |
| 70–88 | section | top | hero |
| 93–109 | section | v1600 | hour |
| 114–133 | section | v1900 | hour |
| 138–153 | section | v2200 | hour |
| 158–179 | section | v2330 | hour |
| 184–206 | section | v1000 | hour |
| 209–259 | section | ceny | price |
| 262–283 | section | adres | where |
| 287–313 | footer |  | foot |

Ассеты: app.js?v=11, assets/img/10-stol-utro-854.webp?v=1, assets/img/10-utro-1440.webp?v=1, assets/img/16-zal-noch-1440.webp?v=1, assets/img/23-kino-zriteli-1440.webp?v=1, assets/img/dom-noch-1440.webp?v=1, assets/img/hero-tyul-1280.webp, assets/video/19-banya-1080.mp4?v=1, assets/video/22-chan-864.mp4?v=1, styles.css?v=11, vendor/fonts/GolosText-wght.ttf, vendor/fonts/Prata-Regular.ttf

## styles.css — 530 строк

Разделы по комментариям: 84 Кнопки; 104 Шапка: прозрачная наверху, при прокрутке — матовая панель; 201 Первый экран: видео в рамке, не на весь экран

| Строки | Блок (префикс селектора) | Правил |
|---|---|---|
| 3, 4 | @font-face | 2 |
| 6–455 | :root | 2 |
| 52–524 | * | 2 |
| 53–523 | html | 2 |
| 54–63 | body | 1 |
| 81–82 | skip | 2 |
| 85–97 | btn | 6 |
| 98–101 | link-arrow | 2 |
| 99–100 | arr | 2 |
| 102 | @keyframes | 1 |
| 108–461 | head | 17 |
| 115–457 | demo | 3 |
| 133–460 | brand | 9 |
| 142–451 | hours | 9 |
| 169–452 | menu-btn | 8 |
| 178–194 | menu | 11 |
| 204–519 | hero | 20 |
| 474–505 | hour | 29 |
| 507–510 | price | 3 |
| 511–515 | where | 5 |

Мелкие блоки (1 правило): 26

