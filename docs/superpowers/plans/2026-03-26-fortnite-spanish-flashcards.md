# Fortnite Spanish Comms Flashcards Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a browser-based flashcard app that teaches Spanish Fortnite callouts with phonetic pronunciation guides.

**Architecture:** Three static files — `index.html` for structure, `styles.css` for dark-themed styling, `app.js` for card data and shuffle/navigation logic. No build tools, no server, no dependencies. Open `index.html` in a browser and it works.

**Tech Stack:** Vanilla HTML, CSS, JavaScript

---

## File Structure

- **Create:** `index.html` — page skeleton with card container, counter, and next button; links to styles.css and app.js
- **Create:** `styles.css` — dark theme, centered card layout, responsive design
- **Create:** `app.js` — card data array (~28 cards), Fisher-Yates shuffle, render function, next button handler

---

### Task 1: Initialize repo and create HTML structure

**Files:**
- Create: `index.html`

- [ ] **Step 1: Initialize git repo**

```bash
cd /Users/ross.blair/dev/personal/duosLingo
git init
```

- [ ] **Step 2: Create `index.html`**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Fortnite Spanish Comms</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <h1>Fortnite Spanish Comms</h1>
  <div class="card">
    <p class="english" id="english"></p>
    <p class="spanish" id="spanish"></p>
    <p class="phonetic" id="phonetic"></p>
  </div>
  <div class="controls">
    <span class="counter" id="counter"></span>
    <button id="next">Next</button>
  </div>
  <script src="app.js"></script>
</body>
</html>
```

- [ ] **Step 3: Commit**

```bash
git add index.html
git commit -m "feat: add HTML structure for flashcard app"
```

---

### Task 2: Add dark theme styling

**Files:**
- Create: `styles.css`

- [ ] **Step 1: Create `styles.css`**

```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  background: #1a1a2e;
  color: #e0e0e0;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 1rem;
}

h1 {
  font-size: 1.4rem;
  margin-bottom: 2rem;
  color: #7f8fa6;
  text-transform: uppercase;
  letter-spacing: 0.1em;
}

.card {
  background: #16213e;
  border: 1px solid #0f3460;
  border-radius: 12px;
  padding: 2.5rem 2rem;
  width: 100%;
  max-width: 420px;
  text-align: center;
}

.english {
  font-size: 1.1rem;
  color: #a0a0b8;
  margin-bottom: 1rem;
}

.spanish {
  font-size: 2rem;
  font-weight: 700;
  color: #e94560;
  margin-bottom: 1rem;
}

.phonetic {
  font-size: 1rem;
  color: #53687e;
  font-style: italic;
}

.controls {
  margin-top: 1.5rem;
  display: flex;
  align-items: center;
  gap: 1rem;
}

.counter {
  font-size: 0.9rem;
  color: #53687e;
}

#next {
  background: #0f3460;
  color: #e0e0e0;
  border: none;
  border-radius: 8px;
  padding: 0.7rem 2rem;
  font-size: 1rem;
  cursor: pointer;
  transition: background 0.2s;
}

#next:hover {
  background: #e94560;
}
```

- [ ] **Step 2: Open `index.html` in browser to verify dark theme renders**

Expected: Dark background, centered card outline, styled button. No content yet (JS not added).

- [ ] **Step 3: Commit**

```bash
git add styles.css
git commit -m "feat: add dark theme styling"
```

---

### Task 3: Add card data and app logic

**Files:**
- Create: `app.js`

- [ ] **Step 1: Create `app.js` with full card data and logic**

```js
const cards = [
  // Directions
  { english: "Left", spanish: "Izquierda", phonetic: "ees-kee-EHR-dah" },
  { english: "Right", spanish: "Derecha", phonetic: "deh-REH-chah" },
  { english: "Above / On top", spanish: "Arriba", phonetic: "ah-RREE-bah" },
  { english: "Below / Underneath", spanish: "Abajo", phonetic: "ah-BAH-hoh" },
  { english: "Behind", spanish: "Detr\u00e1s", phonetic: "deh-TRAHS" },
  { english: "In front", spanish: "Enfrente", phonetic: "en-FREN-teh" },
  { english: "Over there", spanish: "All\u00ed", phonetic: "ah-YEE" },
  { english: "North", spanish: "Norte", phonetic: "NOR-teh" },
  { english: "South", spanish: "Sur", phonetic: "SOOR" },
  { english: "East", spanish: "Este", phonetic: "EHS-teh" },
  { english: "West", spanish: "Oeste", phonetic: "oh-EHS-teh" },

  // Numbers
  { english: "200", spanish: "Doscientos", phonetic: "dohs-see-EHN-tohs" },
  { english: "150", spanish: "Ciento cincuenta", phonetic: "see-EHN-toh seen-KWEN-tah" },
  { english: "100", spanish: "Cien", phonetic: "see-EHN" },
  { english: "50", spanish: "Cincuenta", phonetic: "seen-KWEN-tah" },

  // Requests
  { english: "Give me materials", spanish: "Dame materiales", phonetic: "DAH-meh mah-teh-ree-AH-les" },
  { english: "I need health", spanish: "Necesito vida", phonetic: "neh-seh-SEE-toh VEE-dah" },
  { english: "I need shield", spanish: "Necesito escudo", phonetic: "neh-seh-SEE-toh ehs-KOO-doh" },
  { english: "Revive me", spanish: "Rev\u00edveme", phonetic: "reh-VEE-veh-meh" },
  { english: "Give me ammo", spanish: "Dame munici\u00f3n", phonetic: "DAH-meh moo-nee-see-OHN" },
  { english: "Drop me a weapon", spanish: "T\u00edrame un arma", phonetic: "TEE-rah-meh oon AHR-mah" },

  // Callouts
  { english: "Enemy spotted", spanish: "Enemigo a la vista", phonetic: "eh-neh-MEE-goh ah lah VEES-tah" },
  { english: "He's one shot", spanish: "Est\u00e1 bajo de vida", phonetic: "ehs-TAH BAH-hoh deh VEE-dah" },
  { english: "Storm is coming", spanish: "Viene la tormenta", phonetic: "vee-EH-neh lah tor-MEN-tah" },
  { english: "Watch out", spanish: "Cuidado", phonetic: "kwee-DAH-doh" },
  { english: "He's behind you", spanish: "Est\u00e1 detr\u00e1s de ti", phonetic: "ehs-TAH deh-TRAHS deh TEE" },
  { english: "There are two of them", spanish: "Son dos", phonetic: "SOHN DOHS" },
  { english: "They're pushing", spanish: "Est\u00e1n pusheando", phonetic: "ehs-TAHN poo-sheh-AHN-doh" },

  // Actions
  { english: "Build", spanish: "Construye", phonetic: "kohns-TROO-yeh" },
  { english: "Edit", spanish: "Edita", phonetic: "eh-DEE-tah" },
  { english: "Reload", spanish: "Recarga", phonetic: "reh-KAR-gah" },
  { english: "Push them", spanish: "Vamos a pushear", phonetic: "VAH-mohs ah poo-sheh-AHR" },
  { english: "Rotate", spanish: "Rota", phonetic: "ROH-tah" },
  { english: "Let's go", spanish: "V\u00e1monos", phonetic: "VAH-moh-nohs" },
  { english: "Fall back", spanish: "Retr\u00f3cede", phonetic: "reh-TROH-seh-deh" },
  { english: "Hold this position", spanish: "Mant\u00e9n la posici\u00f3n", phonetic: "mahn-TEN lah poh-see-see-OHN" },
];

let currentIndex = 0;
let shuffled = [];

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function render() {
  const card = shuffled[currentIndex];
  document.getElementById("english").textContent = card.english;
  document.getElementById("spanish").textContent = card.spanish;
  document.getElementById("phonetic").textContent = card.phonetic;
  document.getElementById("counter").textContent =
    (currentIndex + 1) + " / " + shuffled.length;
}

function next() {
  currentIndex = (currentIndex + 1) % shuffled.length;
  render();
}

shuffled = shuffle(cards);
render();
document.getElementById("next").addEventListener("click", next);
```

- [ ] **Step 2: Open `index.html` in browser and verify**

Expected:
- A card appears with English text, large red Spanish text, and italic phonetic text
- Counter shows "1 / 35"
- Clicking "Next" advances to the next card and updates the counter
- After the last card, wraps back to card 1
- Cards are in a different order each time you refresh

- [ ] **Step 3: Commit**

```bash
git add app.js
git commit -m "feat: add card data and shuffle/navigation logic"
```

---

### Task 4: Final verification

- [ ] **Step 1: Refresh the page several times to confirm shuffle works**

Cards should appear in a different order each reload.

- [ ] **Step 2: Click through all cards to verify wrap-around**

After reaching "35 / 35", the next click should show "1 / 35" with a (different or same) card.

- [ ] **Step 3: Test on a narrow viewport (phone width ~375px)**

Card and button should remain centered and readable. No horizontal scrolling.

- [ ] **Step 4: Commit the spec and plan docs**

```bash
git add docs/
git commit -m "docs: add design spec and implementation plan"
```
