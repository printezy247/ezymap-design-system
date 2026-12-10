# Telegram cards · EzyMap

> Telegram message-card patterns for the EzyMap bots: headers, level blocks, meters, sparklines, badges, provenance stamps and disclaimers, mapped to the design-system tokens and voice.

Canonical: https://printezy247.github.io/ezymap-design-system/docs/telegram-cards.html

![EzyMap] (index.html)
 Components (index.html)Voice (voice.html)Desk (desk.html)Selection (selection.md) 

 Telegram surfaces

# Telegram message cards

 The bot channel renders cards as Telegram messages, not web pages: plain text, a tiny HTML subset and no CSS. This page maps the bot's card patterns to the design system so the two surfaces read as one brand. The reference implementation is the EzyAi bot (reference project, not a brand): every pattern below exists there in working code.

## The grammar

 Header line One line, bold: pair, side badge and the card kind ("XAUUSD · LONG idea"). The side badge is the only colour-carrying element: long green, short status-stop red, watching gold. Emoji are allowed here and nowhere else on the card. 
 Section heads One or two words, bold, no separator rows: "Trend", "Why", "Exit rules". Telegram has no CSS, so hierarchy comes from bold and blank lines only. 
 Level block Monospace, column-aligned in a <code> run: Entry, Stop, Target 1, Target 2. Set in price style rules: tabular figures, no thousands separators inside alignment. 
 Meters and sparklines Block glyphs ("▮▮▮▯▯▯▯▯" for a meter, "▁▂▃▄▅▆▇█" for a spark) rendered in <code> so they align. They are decoration on top of the number: always print the value beside them. 
 Provenance stamp One mono line: feed, freshness and spread ("Feed Binance · live · data 12s old · spread assumed 2 bps"). A demo or delayed feed states it loudly before the numbers. 
 Disclaimer One italic line at the foot of every card that names a level or a performance figure: "Educational confluence only, not financial advice." 

## Reference cards

 Rendered here on the light theme to match the brand ground. Telegram renders them on the user's own theme; the bold and mono structure carries the identity, never the colours.

 📈 XAUUSD · Long idea

 Setup score

 ▮▮▮▮▮▮▯▯ 78 / 100 
 Levels

 Entry 3,742.0 to 3,746.0
Stop 3,733.5
Target 1 3,762.0
Target 2 3,781.0 
 Why

 • Range low reclaimed on the 15m close
• London session momentum with the dollar

 Feed Binance · live · data 12s old · spread assumed 2 bps

 Educational confluence only, not financial advice.

 👀 Watchlist · Watching 

 Trend

 ▁▂▃▂▄▅▄▆▇█ 3,767.1 
 Position in range

 ────●───── 42% of range 
 Tap Watchlist to add your first alert. Paused pairs resume with the same settings.

 Indicative price, not financial advice.

 📊 Dashboard

 Signals

 🟢 Live · last signal 2h ago
🟡 Watching · no signal yet

 Resolved

 Avg R +0.84 · total R +12.6 · worst streak 3 losses

 Sample figures, illustrative only.

## Rules that travel from the web system

 Green leads, gold accents, red only for stop The colour law holds even where colour is the reader's theme: side badges and outcome words follow market-up / market-down / status-stop semantics. Losses are stated in words, never coloured red on dark themes where contrast fails. 
 No em dash Copy never contains an em dash. Telegram cards use commas, colons or line breaks. 
 Sentence case Headers are sentence case. The side badge is the only uppercase element, and it is set by the style, not typed in caps. 
 Label the sample Any figure that is not live carries its provenance stamp. Demo data says "DEMO DATA" before the numbers, not after. 
 Numbers in mono Levels, scores and R figures sit in <code> runs with tabular alignment. A number in a bold prose line is a mistake. 

 Source of truth: this page documents the patterns; the bot code is the implementation. When the bot changes a card, update this page in the same change. Web-side companions: TradeCard for the signal card, StatTile for readouts, SignalFlag for states.
