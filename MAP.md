# MAP — карта кода (генерируется scripts/project_map.py, руками не править)

Сначала читай эту карту, затем открывай только нужный диапазон строк файла.

## app.js — 126 строк

| Строка | Тип | Имя / триггер |
|---|---|---|
| 8 | banner | Видео первого экрана ---------- |
| 10 | fn | pickVideo |
| 28 | banner | Проявление первого экрана ---------- |
| 31 | banner | Свет по часам: фон страницы берёт цвет главы у сер |
| 33 | fn | lightOf |
| 39 | banner | Глава проявляется один раз ---------- |
| 48 | banner | Видео в главах: грузится у края экрана, играет тол |
| 52 | fn | pickSrc |
| 67 | banner | Подбор цены ---------- |
| 75 | fn | rub |
| 78 | fn | update |
| 107 | fn | copy |

## index.html — 219 строк

| Строки | Блок | id | Класс |
|---|---|---|---|
| 23–44 | header | top | hero |
| 31–35 | nav |  | mast |
| 47–63 | section | v1600 | hour |
| 65–84 | section | v1900 | hour |
| 86–101 | section | v2200 | hour |
| 103–124 | section | v2330 | hour |
| 126–146 | section | v1000 | hour |
| 148–195 | section | ceny | price |
| 197–207 | section | adres | where |
| 210–214 | footer |  | foot |

Ассеты: app.js?v=8, assets/img/10-utro-1440.webp?v=1, assets/img/10-veranda-900.webp?v=1, assets/img/16-zal-noch-1440.webp?v=1, assets/img/23-kino-1440.webp?v=1, assets/video/19-banya-864.mp4?v=2, assets/video/22-chan-864.mp4?v=1, styles.css?v=9, vendor/fonts/Prata-Regular.ttf

## styles.css — 388 строк

Разделы по комментариям: 79 Первый экран; 150 Глава; 239 Цены и подбор; 291 Адрес; 305 Подвал; 317 Телефон

| Строки | Блок (префикс селектора) | Правил |
|---|---|---|
| 3, 4, 5 | @font-face | 3 |
| 7–32 | :root | 1 |
| 42–42 | html | 1 |
| 43–52 | body | 1 |
| 65–66 | skip | 2 |
| 68–289 | btn | 5 |
| 80–148 | hero | 13 |
| 105–110 | demo | 2 |
| 111–117 | mast | 3 |
| 136 | @keyframes | 1 |
| 139–234 | js | 11 |
| 151–237 | hour | 47 |
| 240–255 | price | 10 |
| 257–286 | calc | 15 |
| 266–275 | chip | 6 |
| 292–303 | where | 6 |
| 306–315 | foot | 5 |
| 318, 381 | @media | 2 |

Мелкие блоки (1 правило): 18

