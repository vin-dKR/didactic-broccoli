# The Guy on the Left

An eight-minute film for one viewer, Rajeev Kachhap. It plays by itself, with a Hindi narrator, music and sound effects. You can also scroll it at your own speed.

## Record it in your own voice

The narrator you hear now is an AI voice. Your own voice would be even better, and it takes about fifteen minutes.

```bash
npm run record
```

Open http://localhost:4111. Read the line, press space to start and stop, press Enter for the next one. Each line goes into the film straight away, and the film stretches itself to fit how fast you speak.

Made the voice somewhere else, like an AI studio? Get the text with `npm run voice -- list`, name each file after its line (`run1.mp3`, `meme3.mp3`), put them in one folder, then:

```bash
npm run voice -- import ~/Downloads/voice
```

## See it on your laptop

```bash
npm install
```

```bash
npm run build
```

```bash
npm start
```

Then open http://localhost:3000. While you are changing things, `npm run dev` shows every change straight away, but it plays less smoothly.

## Put it on Vercel

```bash
npx vercel --prod
```

It asks you to log in the first time. Say yes to the defaults. Or push this folder to GitHub and import it at https://vercel.com/new. There is nothing to set up.

## What to change where

| I want to change | File |
| --- | --- |
| What the narrator says, and the captions | `src/content/script.ts` |
| The six storyboards | `src/content/ideas.ts` |
| The 34 ideas in the almirah | `src/content/more-ideas.ts` |
| The 12 big ideas and their hooks on `/ideas` | `src/content/showcase.ts` |
| Their thumbnails | `src/app/ideas/thumbs.tsx` |
| Email, phone, Instagram, YouTube | `src/content/contact.ts` |
| Which second a clip starts and stops | `src/content/clips.ts` |
| The handwritten notes that show when the film is paused | the `PauseNote` lines in `src/film/scenes/` |
| The numbers from YouTube and Instagram | `src/content/audit.ts` |
| The 100 steps | `src/content/roadmap.ts` |
| Order and length of the scenes | `src/film/scenes.ts` |
| A sound effect | `tools/sfx.mjs`, then `npm run sfx` |
| The music | `npm run music -- keep hustle ~/Downloads/my-track.mp3` |

The nine music tracks are `thriller`, `dusk`, `hustle`, `interval`, `story`, `office`, `play`, `heart` and `night`. A new track is set to the same loudness as the others and starts again under its own last chord, so a repeat doesn't sound cut.

## Good to know

- You only hear sound while the film plays. Pause, scroll or go back and it is silent. Press play and it starts from exactly the picture you see.
- Keys: space plays and pauses, left and right move five seconds, shift with left or right jumps a chapter, M is sound, C is captions, F is full screen.
- Add `#files` to the link to open the film at the ideas. Every scene name in `src/film/scenes.ts` works.
- Your phone number and email are on the last scene, so anyone with the link can see them.
- The site asks Google not to list it. To change that, delete the `robots` line in `src/app/layout.tsx`.
- The narrator and seven of the nine music tracks were made with AI (ElevenLabs). The sound effects and the other two tracks were made in code.
