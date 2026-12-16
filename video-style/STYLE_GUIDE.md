# Amarender Gajula Official: video style guide

Every new explainer video uses these settings. The user approved all of them and does not want to be asked again.

## Format
- 16:9, 1920×1080, 24 fps, Telugu technical animation explainer (same family as the BLDC Fan video).
- Dark navy background with a faint blue grid. Clean flat/SVG illustrations (fans, capacitors, meters, motors).
- Built from `template/`: `scenes.js` holds scene text, duration and heading; `index.html` draws each scene; `render.js` renders the MP4; `preview.js` renders still frames.

## Top-left heading (every scene)
- Text: **yellow `#ffc83c`, bold (weight 900), 44 px**, e.g. `04 · CAPACITOR FAULT లక్షణాలు`.
- **Cyan underline** below it (`#22d3ee`, 6 px tall, 110 px wide, soft glow). It grows from left to right when the scene starts.
- Under the line: `AMARENDER GAJULA OFFICIAL`, **15 px, letter-spacing 5 px, white at 20% opacity**.
- Heading fades and slides in from the left at each scene start.
- Scene content is shifted down and scaled to 90% so it never overlaps the heading.

## Top-right watermark
- `Amarender Gajula Official`, white at 55% opacity, 26 px, weight 600. Always on.

## Captions (bottom)
- **No box, no border, no background.** White text with a dark shadow/outline so it reads on any background. 44 px, Noto Sans Telugu.
- **English words are highlighted in yellow `#ffc83c`, bold.** Telugu stays white. Neighbouring English words form one yellow group ("Low Voltage, Bearing"). A Telugu suffix stays white ("**Multimeter**తో").
- One sentence at a time, timed to the narration.

## Highlight boxes in sync with narration
- When a scene shows a list of boxes, cards or chips, **each one highlights at the moment the narration says it**: yellow border or fill, glow, slightly larger. The others dim while one is active. Items already spoken stay blue.
- Every box on screen must be named in the narration. If a box is not spoken, add its word to the script.

## Mid-video support request (every video)
- Placed about halfway, before the main practical part.
- Telugu text: Hi friends, I made this video for you using paid tools, I need your support, subscribe, share, I expect 1000 likes.
- Visuals: "హాయ్ ఫ్రెండ్స్! 🙏", a Subscribe button that gets clicked, a bell, Share, a like counter counting up to 1,000, "🎯 TARGET: 1000 LIKES".

## Ending
- Smooth-spinning fan or product, channel name, Like / Share / Subscribe, "ధన్యవాదాలు! 🙏".

## Voice
- Cloned voice in ElevenLabs: **"Gajula Amarender own voice"**, voice_id `NYJkkdjAYsV1zTB6W24n`, model `eleven_v3` (the cheaper models do not support Telugu), 1 take per scene.
- Costs about 0.5 ElevenLabs credits per character. The user prefers a short version that stays under about 1000 credits.
- Workflow: build the animation first with no voice and show it. Add the voice only when the user says how. Then re-time the scene durations in `scenes.js` to the real audio lengths and render again.

## How to show work
- Show **small preview images** (still frames, contact sheets) for each change. Render the full video only once the user approves.
- Reply to the user in Telugu written in English letters (Tenglish), short and clear.
