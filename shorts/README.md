# PragmaTech YouTube Shorts

9:16 videos (1080x1920, 30 fps). This folder is not part of the Hugo build.

- **Marp** (`decks/`, `theme/`) gives the slide design and all headline text.
- **Remotion** (`src/`) puts the animation into the empty zone of each slide (y=640..1380) and renders the MP4.

| Id               | Content                                      | Length |
|------------------|----------------------------------------------|--------|
| `webinar-teaser` | Teaser for the live webinar on 17 December   | 45s    |
| `tip-01`         | Agentic Advent 01/24: Docker per session     | 52s    |
| `tip-02`         | Agentic Advent 02/24: My Skill Library       | 52s    |
| `tip-template`   | Blank template for new tips                  | 52s    |

## Commands

Prerequisites: Node.js and a global `marp` CLI.

```bash
npm install
npm run render -- tip-01   # out/tip-01.mp4
npm run render -- all
npm run studio             # preview with timeline
npm run typecheck
```

Run `npm run slides` again after a change to a deck. The studio does not do this for you.

## Presenter mode (for live demos and screen recordings)

Works like classical slides: the arrow key shows the next step, and after the last step the next slide. Nothing changes without a key press or click. The door of an Agentic Advent tip waits closed and opens with the first press.

A slide gets steps with `pauses` (seconds) in its scene, for example `pauses: [1.8, 3.5]` gives 3 steps. A slide without `pauses` plays its animation and the next press goes to the next slide. If an animation still runs, a press finishes the step at once.

```bash
npm run present
```

Then open `http://127.0.0.1:4455/?id=tip-01` (or `?id=webinar-teaser`).

| Input                       | Action                                            |
|-----------------------------|---------------------------------------------------|
| Click, right arrow or space | Next step, after the last step the next slide     |
| Left arrow                  | Previous slide                                    |
| `r`                         | Restart with slide 1                              |
| `f`                         | Full screen                                       |

The scene lengths apply only to the rendered MP4.

## Agentic Advent

*24 bite-sized best practices for AI-assisted Spring Boot development and testing*

Each tip has a door slide and, by default, three content slides:

| Slide     | Time | Content                                           |
|-----------|------|---------------------------------------------------|
| Door      | 11s  | Advent door with the day, series title, tip name  |
| Content 1 | 7s   | Problem: headline, graphic, takeaway              |
| Content 2 | 11s  | Solution: headline, graphic, takeaway             |
| Content 3 | 16s  | How-to: headline, graphic, call to action         |
| Thank you | 7s   | Course social preview, raffle on 24 December      |

The thank-you slide is the same in every tip. `createTip` adds its animation (`RaffleOutro`) automatically. The Marp deck needs the slide, copy it from `decks/tip-template.md`.

Graphics in `src/tips/graphics/` for the content slides:

| Graphic     | Use                             | Limits                                  |
|-------------|---------------------------------|-----------------------------------------|
| `Conflict`  | Problem with a shared resource  | 3 clients                               |
| `Lanes`     | Isolated things side by side    | 3 lanes with 3 chips                    |
| `Terminal`  | How-to with commands and output | approx. 34 characters per line, 8 lines |
| `Checklist` | Benefits or steps               | 5 items                                 |

Each entry in `contentScenes` needs one slide in the Marp deck, in the same order. The deck ends with the thank-you slide.

To add a tip:

1. Copy `decks/tip-template.md` to `decks/tip-NN.md`. Replace the text and `NN`.
2. Copy `src/tips/tip-template.tsx` to `src/tips/tip-NN.tsx`. Change the export name, `id`, `day` and the graphics.
3. Add the tip to `src/registry.tsx`.
4. Run `npm run render -- tip-NN`.

## Thumbnails

All tips use the same design (`src/thumbnails/AdventThumbnail.tsx`, 1080x1920): green tinsel at the top, title, terminal graphic and the red door at the bottom centre.

Each tip sets only these values. The door number comes from the key, `tip-02` gets door 2.

| Value      | Limits                                                           |
|------------|------------------------------------------------------------------|
| `headline` | 3 lines with max. 17 characters, the last line is highlighted    |
| `terminal` | max. 3 entries: `label` max. 36, `result` max. 29 characters     |

1. Copy the `tip-template` entry in `src/thumbnails/registry.ts` and change the key and the values.
2. Run `npm run thumbnail -- tip-NN`. The result is `out/thumbnail-tip-NN.jpg`.

## Upload notes

- The videos have no audio. Add music or a voice-over before or during the upload.
- Links in Shorts descriptions and comments are not clickable. Thus the slides show the URL as text.
- The YouTube UI covers the bottom of the video. Keep important content above y=1540.
