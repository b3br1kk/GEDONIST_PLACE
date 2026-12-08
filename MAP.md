# MAP — карта кода (генерируется scripts/project_map.py, руками не править)

Сначала читай эту карту, затем открывай только нужный диапазон строк файла.

## app.js — 465 строк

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
| 319 | fn | feed |
| 325 | fn | r |
| 337 | fn | hide |
| 344 | fn | update |
| 396 | fn | copy |
| 415 | banner | Карта: Яндекс Карты в бумажной гамме дома -------- |
| 435 | fn | iframe |
| 442 | fn | v3 |

## index.html — 377 строк

| Строки | Блок | id | Класс |
|---|---|---|---|
| 28–51 | header | head | head |
| 35–42 | nav |  | hours |
| 43–46 | nav |  | head__links |
| 55–61 | nav |  | menu__hours |
| 62–65 | nav |  | menu__links |
| 71–89 | section | top | hero |
| 94–127 | section | v1600 | hour |
| 132–150 | section | v1900 | hour |
| 155–170 | section | v2200 | hour |
| 175–195 | section | v2330 | hour |
| 200–220 | section | v1000 | hour |
| 223–303 | section | ceny | price |
| 306–342 | section | kontakty | contacts |
| 346–372 | footer |  | foot |

Ассеты: app.js?v=17, assets/img/10-stol-utro-854.webp?v=1, assets/img/10-utro-1440.webp?v=1, assets/img/16-zal-noch-1440.webp?v=1, assets/img/23-kino-zriteli-1440.webp?v=1, assets/img/dom-noch-900.webp?v=1, assets/img/hero-tyul-1280.webp, assets/video/19-banya-1080.mp4?v=1, assets/video/22-chan-864.mp4?v=1, styles.css?v=17, vendor/fonts/GolosText-wght.ttf, vendor/fonts/Italiana-Regular.ttf, vendor/fonts/VollkornSC-Regular.ttf

## styles.css — 787 строк

Разделы по комментариям: 97 Кнопки; 117 Шапка: прозрачная наверху, при прокрутке — матовая панель; 215 Первый экран: видео в рамке, не на весь экран

| Строки | Блок (префикс селектора) | Правил |
|---|---|---|
| 3, 4, 5, 6, 7 | @font-face | 5 |
| 9–700 | :root | 2 |
| 63–778 | * | 2 |
| 64–777 | html | 2 |
| 65–75 | body | 1 |
| 94–95 | skip | 2 |
| 98–110 | btn | 6 |
| 111–114 | link-arrow | 2 |
| 112–113 | arr | 2 |
| 115 | @keyframes | 1 |
| 121–706 | head | 17 |
| 128–702 | demo | 3 |
| 147–705 | brand | 9 |
| 156–696 | hours | 9 |
| 183–697 | menu-btn | 8 |
| 192–208 | menu | 11 |
| 218–773 | hero | 26 |
| 230–783 | js | 3 |
| 694–752 | price | 6 |
| 719–747 | hour | 26 |
| 753–754 | desk | 2 |
| 756–768 | contacts | 5 |
| 764–785 | scene | 3 |
| 766–767 | pick | 2 |

Мелкие блоки (1 правило): 33

