# Продолжение (v4, 07.12.2026)

Скажи в Claude Code на ПК: «Продолжаем проект Место гедониста, v4». Концепция сменилась — раздел «v4» в STATE.md.

Что сделать Claude в начале:
1. Клонировать b3br1kk/GEDONIST_PLACE, прочитать STATE.md (раздел «v4») и этот файл. Скилл webdev-studio.
2. Запустить ОТДЕЛЬНУЮ Opera со своим профилем и портом отладки, открытую Оперу пользователя не трогать:
   `& "$env:LOCALAPPDATA\Programs\Opera\opera.exe" --user-data-dir="$env:USERPROFILE\opera-claude" --remote-debugging-port=9333 --no-first-run`
   (если opera.exe не там — найти через `Get-ChildItem $env:LOCALAPPDATA\Programs\Opera -Recurse -Filter opera.exe`). Проверить `http://127.0.0.1:9333/json/version`, подключаться Playwright `chromium.connectOverCDP('http://127.0.0.1:9333')`. Встроенный браузер Claude не использовать.
3. В этой Опере: Instagram (вход делает пользователь сам) и ВК → отобрать фото и видео: вечер, зима, баня изнутри, чан с паром, кино на проекторе, завтрак, Reels. Сохранить в assets/raw/ с источником в assets/raw/SOURCES.md.
4. Затем: brief.md и design-system/gedonist/MASTER.md под v4, copy/index.md по главам, вёрстка первого экрана + главы 16:00 (контрольная точка), критик, показ.
