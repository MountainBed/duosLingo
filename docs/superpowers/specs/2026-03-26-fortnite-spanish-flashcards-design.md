# Fortnite Spanish Comms Flashcards

## Purpose

A simple browser-based flashcard app to help an English-speaking Fortnite player learn common Spanish callouts. Shows English phrase, Spanish translation, and phonetic pronunciation together on each card. Cards shuffle randomly. No server required.

## Files

- `index.html` — page structure, links to styles.css and app.js
- `styles.css` — all styling
- `app.js` — card data array and all logic (shuffle, navigation, rendering)

## Card Data

An array of objects in `app.js`:

```js
const cards = [
  { english: "Give me materials", spanish: "Dame materiales", phonetic: "DAH-meh mah-teh-ree-AH-les" },
  // ...
];
```

Each card has three fields: `english`, `spanish`, `phonetic`.

## Phrases (~25-30 cards)

**Directions:** left, right, above/on top, below/underneath, behind, in front, over there, north/south/east/west (compass callouts)

**Numbers:** common counts used in-game — 200, 150, 100, 50 (HP/shield/mat amounts)

**Requests:** give me materials, I need health, I need shield, revive me, give me ammo, drop me a weapon

**Callouts:** enemy spotted, he's one shot, storm is coming, watch out, he's behind you, there are two of them, they're pushing

**Actions:** build, edit, reload, push them, rotate, let's go, fall back, hold this position

## UI

- One card visible at a time
- Card displays all three lines: English (top), Spanish (middle, larger/emphasized), phonetic (bottom, muted style)
- "Next" button to advance to the next card
- Counter showing current position: "3 / 27"
- Cards shuffle on page load
- Wraps around to the beginning after the last card
- Dark theme (game-adjacent feel)
- Centered layout, responsive enough for phone or desktop

## Behavior

- On page load: shuffle the card array, display card 1
- "Next" button: advance index by 1, wrap to 0 after last card
- Counter updates with each advance
- No flip animation, no hide/reveal — all info shown by default

## No-scope

- No audio/text-to-speech
- No scoring or progress tracking
- No categories or filtering
- No backend or server
- No build tools or dependencies
