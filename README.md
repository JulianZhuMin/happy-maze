# Look for Mommy 搵媽媽

A Cantonese colour-maze game for toddlers aged 2–4. The Chinese name is 搵媽媽. The English title is Look for Mommy. There is no English subtitle. The GitHub repo and Pages URL stay happy-maze. It is a sibling of [Happy Colors 快樂認色](https://julianzhumin.github.io/happy-colours/). One page (`index.html`) with inline CSS and JS, no external or copyrighted assets. The Color Genies are SVG drawn in code, the sound effects are synthesised with Web Audio, and the voice lines are pre-recorded clips in `audio/`.

Play it: https://julianzhumin.github.io/happy-maze/

## How it plays

1. **開始**: the start screen shows the Chinese name 搵媽媽, the English title Look for Mommy (no subtitle), a short theme line, a large Start button first, then a brief bilingual how-to. The Start button unlocks audio and must always begin the game.
2. **First maze at once**: after Start, the first maze board is shown and is tappable immediately. A short intro clip may play in the background on the first maze; it does not hide the board, and it stops when the child taps. If audio or TTS is slow, blocked, or stuck (including on iPhone/iPad), the maze stays playable.
3. **Eight short mazes**, one per colour (紅 黃 藍 綠 灰 黑 白 啡 / Red, Yellow, Blue, Green, Gray, Black, White, Brown), in a shuffled order. A later run never starts with the colour the previous game ended on. Each maze is a small grid with one clear path in the target Genie's colour and one or two short wrong branches in other colours.
   - The child taps an adjacent square to move (no dragging). Every tile has a Cantonese accessibility name, so the game never relies on colour alone.
   - **Right step**: a short cheerful step sound, and the Genie hops to that square. Reaching the exit brings the Happy Colors celebration: "Yeah!", claps, a whistle and bubbles.
   - **Wrong step**: a gentle buzzer and a little shake; try again. After two misses at the same turning, the right square becomes more obvious and the Genie says 「我係X色」 then "I am [color]".
   - After about 8 seconds with no tap, a cartoon white-glove hand (the same style as Happy Colors) taps the right square, and the Genie moves there quietly.
4. **Ending**: the shared recorded 「做得好好」 / Well done plays once (praise, not a farewell). The game then leaves automatically and returns to [星星學樂園 AstraGarten](https://julianzhumin.github.io/AstraGarten/). There is no bye-bye line and no parent replay / 再玩過 page (that markup has been removed).

Reduce-motion is honoured: fades instead of hops and shakes, a few bubbles that fade in place, and the hint hand appears in place instead of travelling. Designed to fit on one iPhone screen in portrait and landscape without overlapping tiles.

## Voice clips

- Instructions: edge-tts `zh-HK-HiuGaaiNeural` (Cantonese, slightly slower on the help lines) and `en-US-AnaNeural` (English child voice).
- Colour names, 「我係X色」 and "I am [color]" are the same clips as Happy Colors. English uses US spelling (Gray, with "Gray." not "Gray!").
- Ending: the shared recorded 「做得好好」 only; no bye clip. After it finishes, the game goes back to AstraGarten.
- Clips are trimmed, normalised to about −16 LUFS, and encoded as 48 kbps mono MP3.
- If a clip can't load, the phone's own voice reads that line instead (zh-HK for Cantonese, an English voice for English).

## Sound effects

Every sound effect (boing, squeak, pop, claps, the "woo-hoo" whistle, the buzzer and the others) is synthesised live with the Web Audio API in `index.html`. The pointing hand is an original inline SVG drawing, shared in spirit with Happy Colors.

## Offline and updates

`sw.js` caches the page, icons and all clips. Bump `CACHE` in sw.js and `APP_VERSION` in index.html together on each release. The current local version is **1.3** (`happy-maze-v1.3`).

Add `?speed=4` to the address to make all waits and animations faster (used by the tests).
