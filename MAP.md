# MAP — карта кода (генерируется scripts/project_map.py, руками не править)

Сначала читай эту карту, затем открывай только нужный диапазон строк файла.

## app.js — 419 строк

| Строка | Тип | Имя / триггер |
|---|---|---|
| 7 | fn | $ |
| 8 | fn | $$ |
| 9 | fn | clamp |
| 10 | fn | smooth |
| 12 | banner | Видео первого экрана: вертикальное или горизонталь |
| 26 | banner | Проявление: заголовок по словам, цифры часов, бума |
| 49 | fn | tear |
| 50 | fn | r |
| 67 | fn | cut |
| 87 | fn | cutHero |
| 98 | fn | cutAll |
| 106 | banner | Свет по часам: цвета перетекают плавно по прокрутк |
| 107 | const | PAL |
| 114 | fn | rgb |
| 116 | fn | mix |
| 117 | fn | lum |
| 118 | fn | css |
| 120 | fn | lin |
| 121 | fn | gam |
| 122 | fn | toLab |
| 125 | fn | fromLab |
| 127 | fn | mixLab |
| 128 | const | DUSK |
| 129 | fn | blend |
| 137 | fn | measure |
| 145 | fn | paint |
| 177 | banner | Шапка: сжимается, прячется при прокрутке вниз, пок |
| 184 | banner | 16:00: бумажные шторы расходятся по прокрутке ---- |
| 186 | fn | sceneTick |
| 192 | fn | q |
| 199 | fn | onScroll |
| 217 | fn | relayout |
| 223 | banner | Часы в шапке: «таблетка» едет к текущей главе ---- |
| 228 | fn | placePill |
| 246 | banner | Главы, перемычки, контакты проявляются один раз -- |
| 256 | banner | Видео в главах: грузятся у края экрана, играют тол |
| 273 | banner | Меню на телефоне ---------- |
| 280 | fn | toggle |
| 294 | banner | Подбор цены и чек заявки ---------- |
| 305 | fn | nb |
| 306 | fn | rub |
| 308 | fn | sum |
| 311 | fn | stamp |
| 320 | const | SHOWN |
| 321 | fn | cutAt |
| 322 | fn | feed |
| 328 | fn | r |
| 340 | fn | hide |
| 347 | fn | update |
| 399 | fn | copy |

## index.html — 387 строк

| Строки | Блок | id | Класс |
|---|---|---|---|
| 28–51 | header | head | head |
| 35–42 | nav |  | hours |
| 43–46 | nav |  | head__links |
| 55–61 | nav |  | menu__hours |
| 62–65 | nav |  | menu__links |
| 71–93 | section | top | hero |
| 98–131 | section | v1600 | hour |
| 136–154 | section | v1900 | hour |
| 159–174 | section | v2200 | hour |
| 179–199 | section | v2330 | hour |
| 204–225 | section | v1000 | hour |
| 228–308 | section | ceny | price |
| 311–352 | section | kontakty | contacts |
| 356–382 | footer |  | foot |

Ассеты: app.js?v=18, assets/img/10-stol-utro-1080.webp?v=2, assets/img/10-utro-1440.webp?v=2, assets/img/16-zal-noch-1440.webp?v=2, assets/img/23-kino-zriteli-1440.webp?v=2, assets/img/dom-noch-900.webp?v=2, assets/img/hero-tyul-1920.webp?v=2, assets/video/19-banya-1080.mp4?v=2, assets/video/22-chan-1080.mp4?v=2, styles.css?v=18, vendor/fonts/GolosText-wght.ttf, vendor/fonts/Italiana-Regular.ttf, vendor/fonts/VollkornSC-Regular.ttf

## styles.css — 798 строк

Разделы по комментариям: 97 Кнопки; 127 Шапка: прозрачная наверху, при прокрутке — матовая панель; 225 Первый экран: видео в рамке, не на весь экран

| Строки | Блок (префикс селектора) | Правил |
|---|---|---|
| 3, 4, 5, 6, 7 | @font-face | 5 |
| 9–711 | :root | 2 |
| 63–789 | * | 2 |
| 64–788 | html | 2 |
| 65–75 | body | 1 |
| 94–95 | skip | 2 |
| 98–113 | btn | 9 |
| 114–116 | soc | 3 |
| 117–784 | hero | 27 |
| 118–779 | contacts | 7 |
| 120 | @media | 1 |
| 121–124 | link-arrow | 2 |
| 122–123 | arr | 2 |
| 125 | @keyframes | 1 |
| 131–717 | head | 17 |
| 138–713 | demo | 3 |
| 157–716 | brand | 9 |
| 166–707 | hours | 9 |
| 193–708 | menu-btn | 8 |
| 202–218 | menu | 11 |
| 240–794 | js | 3 |
| 705–763 | price | 6 |
| 730–758 | hour | 26 |
| 764–765 | desk | 2 |
| 775–796 | scene | 3 |
| 777–778 | pick | 2 |

Мелкие блоки (1 правило): 33

