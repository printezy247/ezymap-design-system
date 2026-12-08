# Telegram

- `telegram-profile-640.png` and `telegram-profile-1280.png` are the channel profile photo (the gem on a dark tile). Telegram crops it to a circle.
- `banner-telegram-1280x320.png` (with an SVG source) is the EzyMap Algo channel banner: the gem with an orbit ring, the wordmark, the product line and t.me/ezymap over a perspective grid floor.
- `chat-wallpaper-1440x2560.png` is the dark chat wallpaper.
- `trader-planning-1080.png` (with an HTML source next to it) is a 1:1 feed poster on trader's planning — entry & exit, recovery, schedule, and money management as the primary rule. It is built for the Telegram feed: five rules as five cards, ~70 words total, each rule carried by one graphic (annotated swing, TP/stop pair, 2% meter, session clock, 1% hero number), labels at 33px+ so nothing needs a zoom. Rendered from the source with headless Chrome at `--window-size=1080,1080`; the HTML is the editable source (it reads `../../tokens/tokens.css`, so colours stay on-token), the PNG is the deliverable. Every figure is an illustrative risk rule, not performance or a forecast.
