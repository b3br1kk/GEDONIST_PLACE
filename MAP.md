# MAP — карта кода (генерируется scripts/project_map.py, руками не править)

Сначала читай эту карту, затем открывай только нужный диапазон строк файла.

## app.js — 373 строк

| Строка | Тип | Имя / триггер |
|---|---|---|
| 7 | fn | $ |
| 8 | fn | $$ |
| 9 | fn | clamp |
| 10 | fn | smooth |
| 12 | banner | Видео первого экрана: вертикальное или горизонталь |
| 26 | banner | Проявление: заголовок по словам, цифры часов, бума |
| 45 | banner | Свет по часам: цвета перетекают плавно по прокрутк |
| 46 | const | PAL |
| 53 | fn | rgb |
| 55 | fn | mix |
| 56 | fn | lum |
| 57 | fn | css |
| 59 | fn | lin |
| 60 | fn | gam |
| 61 | fn | toLab |
| 64 | fn | fromLab |
| 66 | fn | mixLab |
| 67 | const | DUSK |
| 68 | fn | blend |
| 76 | fn | measure |
| 84 | fn | paint |
| 116 | banner | Шапка: сжимается, прячется при прокрутке вниз, пок |
| 123 | banner | 16:00: бумажные шторы расходятся по прокрутке ---- |
| 125 | fn | sceneTick |
| 131 | fn | q |
| 138 | fn | onScroll |
| 156 | fn | relayout |
| 162 | banner | Часы в шапке: «таблетка» едет к текущей главе ---- |
| 167 | fn | placePill |
| 185 | banner | Главы, перемычки, контакты проявляются один раз -- |
| 195 | banner | Видео в главах: грузятся у края экрана, играют тол |
| 212 | banner | Меню на телефоне ---------- |
| 219 | fn | toggle |
| 233 | banner | Подбор цены и чек заявки ---------- |
| 245 | fn | nb |
| 246 | fn | rub |
| 251 | fn | feed |
| 261 | fn | update |
| 310 | fn | copy |
| 329 | banner | Карта: Яндекс Карты со своей бумажной темой ------ |
| 348 | fn | iframe |
| 351 | fn | v3 |

## index.html — 362 строк

| Строки | Блок | id | Класс |
|---|---|---|---|
| 28–51 | header | head | head |
| 35–42 | nav |  | hours |
| 43–46 | nav |  | head__links |
| 55–61 | nav |  | menu__hours |
| 62–65 | nav |  | menu__links |
| 71–89 | section | top | hero |
| 94–130 | section | v1600 | hour |
| 135–154 | section | v1900 | hour |
| 159–174 | section | v2200 | hour |
| 179–200 | section | v2330 | hour |
| 205–227 | section | v1000 | hour |
| 230–300 | section | ceny | price |
| 272–276 | header |  | receipt__head |
| 303–327 | section | kontakty | contacts |
| 331–357 | footer |  | foot |

Ассеты: app.js?v=14, assets/img/10-stol-utro-854.webp?v=1, assets/img/10-utro-1440.webp?v=1, assets/img/16-zal-noch-1440.webp?v=1, assets/img/23-kino-zriteli-1440.webp?v=1, assets/img/dom-noch-900.webp?v=1, assets/img/hero-tyul-1280.webp, assets/video/19-banya-1080.mp4?v=1, assets/video/22-chan-864.mp4?v=1, styles.css?v=14, vendor/fonts/GolosText-wght.ttf, vendor/fonts/Italiana-Regular.ttf, vendor/fonts/VollkornSC-Regular.ttf

## styles.css — 688 строк

Разделы по комментариям: 95 Кнопки; 115 Шапка: прозрачная наверху, при прокрутке — матовая панель; 212 Первый экран: видео в рамке, не на весь экран

| Строки | Блок (префикс селектора) | Правил |
|---|---|---|
| 3, 4, 5, 6, 7 | @font-face | 5 |
| 9–602 | :root | 2 |
| 61–679 | * | 2 |
| 62–678 | html | 2 |
| 63–73 | body | 1 |
| 92–93 | skip | 2 |
| 96–108 | btn | 6 |
| 109–112 | link-arrow | 2 |
| 110–111 | arr | 2 |
| 113 | @keyframes | 1 |
| 119–608 | head | 17 |
| 126–604 | demo | 3 |
| 144–607 | brand | 9 |
| 153–598 | hours | 9 |
| 180–599 | menu-btn | 8 |
| 189–205 | menu | 11 |
| 215–674 | hero | 20 |
| 596–657 | price | 6 |
| 621–652 | hour | 29 |
| 660–669 | contacts | 5 |
| 665–686 | scene | 3 |
| 667–668 | pick | 2 |
| 683–684 | js | 2 |

Мелкие блоки (1 правило): 30

