# Hoki Campfire Songs

A guitar songbook built for playing around a campfire, where you need the chords
big, the lyrics complete, and no advertisements between you and the next verse.

**[guitar.travishoki.com](https://guitar.travishoki.com)**

![The song index, sorted by title, in dark mode](docs/screenshot.png)

## Why

Chord sites are built for browsing, not for playing. They bury the song under
advertisements, reflow when you scroll, and assume you can already play every
chord in it. Around a fire with a guitar in your hands, none of that works.

This holds 63 songs I actually play, in one place, filtered by whether I can
play them.

## What it does

**Two modes.** _Singing_ shows lyrics on their own, for everyone else around the
fire. _Guitar_ puts the chords in, for whoever is holding it.

**Bar chords on or off.** Barre chords are the wall most beginners hit. Turning
them off leaves the songs that are playable with open chords, so a new player
gets a real set list rather than a list of songs to work up to.

**Difficulty.** Every song is graded Absolute Beginner, Beginner, Intermediate or
Advanced, on a colour ramp from blue to red, and the index filters on it.

**Sorting and filtering.** By title or artist, and by genre or decade.

**A playlist.** Queue up songs for a night so you are not searching the index
between each one.

**Strum patterns**, including Travis picking, and a chord reference at `/chords`.

**Dark mode**, because a bright screen at night ruins everyone's night vision,
and light mode for the daytime.

## Bookmarklets

`scripts/` holds browser bookmarklets that handle the tedious part of adding a
song: lifting the lyrics and chords off a chord site, stripping the markup, and
reformatting them into the shape this app stores. Build them with:

```bash
yarn build:bookmarklets
```

They are the reason adding song number 63 took about as long as adding song
number 3.

## Setup

Node 22 (`.nvmrc`).

```bash
nvm use
yarn install
yarn start
```

| script | what it does |
| --- | --- |
| `yarn start` | dev server |
| `yarn build:prod` | production bundle |
| `yarn build:bookmarklets` | build the bookmarklets in `scripts/` |
| `yarn test` | Jest |
| `yarn lint` | ESLint over `src/` |
| `yarn ts-check` | `tsc --noEmit` |

## Built with

React 19, TypeScript, React Router 7, Less, Webpack, Jest.

Songs live as typed modules in `src/lyrics/`, one file per song, so adding one is
a pull request rather than a database migration.

## Credit

Lyrics and chords come from [Ultimate Guitar](https://www.ultimate-guitar.com/),
and each song links back to its source. The bookmarklets were inspired by
[ultimate-guitar-scraper](https://github.com/masterT/ultimate-guitar-scraper).
