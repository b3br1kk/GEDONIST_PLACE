# Продолжение (v4, 07.12.2026)

Скажи в Claude Code на ПК: «Продолжаем проект Место гедониста, v4». Концепция сменилась — раздел «v4» в STATE.md.

Что сделать Claude в начале:
1. Клонировать b3br1kk/GEDONIST_PLACE, прочитать STATE.md (раздел «v4») и этот файл. Скилл webdev-studio.
2. Запустить ОТДЕЛЬНУЮ Opera со своим профилем и портом отладки, открытую Оперу пользователя не трогать:
   `& "$env:LOCALAPPDATA\Programs\Opera\opera.exe" --user-data-dir="$env:USERPROFILE\opera-claude" --remote-debugging-port=9333 --no-first-run`
   (если opera.exe не там — найти через `Get-ChildItem $env:LOCALAPPDATA\Programs\Opera -Recurse -Filter opera.exe`). Проверить `http://127.0.0.1:9333/json/version`, подключаться Playwright `chromium.connectOverCDP('http://127.0.0.1:9333')`. Встроенный браузер Claude не использовать.
3. В этой Опере: Instagram (вход делает пользователь сам) и ВК → отобрать фото и видео: вечер, зима, баня изнутри, чан с паром, кино на проекторе, завтрак, Reels. Сохранить в assets/raw/ с источником в assets/raw/SOURCES.md.
4. Сделано 07.12: материалы, brief.md, MASTER.md, copy/index.md, контрольная точка (первый экран + 16:00).
5. Сделано 08.12: все главы, цены с подбором, адрес, подвал — демо опубликовано. Дальше — правки по отзыву пользователя/владельца. Браузер для проверок: отдельная Opera GX (`%LOCALAPPDATA%\Programs\Opera GX\opera.exe --user-data-dir=%USERPROFILE%\opera-claude --remote-debugging-port=9333`), закрывать после проверки.
