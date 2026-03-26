const cards = [
  // Directions
  { english: "Left", spanish: "Izquierda", phonetic: "ees-kee-EHR-dah" },
  { english: "Right", spanish: "Derecha", phonetic: "deh-REH-chah" },
  { english: "Above / On top", spanish: "Arriba", phonetic: "ah-RREE-bah" },
  { english: "Below / Underneath", spanish: "Abajo", phonetic: "ah-BAH-hoh" },
  { english: "Behind", spanish: "Detrás", phonetic: "deh-TRAHS" },
  { english: "In front", spanish: "Enfrente", phonetic: "en-FREN-teh" },
  { english: "Over there", spanish: "Allí", phonetic: "ah-YEE" },
  { english: "North", spanish: "Norte", phonetic: "NOR-teh" },
  { english: "South", spanish: "Sur", phonetic: "SOOR" },
  { english: "East", spanish: "Este", phonetic: "EHS-teh" },
  { english: "West", spanish: "Oeste", phonetic: "oh-EHS-teh" },

  // Numbers
  { english: "200", spanish: "Doscientos", phonetic: "dohs-see-EHN-tohs" },
  {
    english: "150",
    spanish: "Ciento cincuenta",
    phonetic: "see-EHN-toh seen-KWEN-tah",
  },
  { english: "100", spanish: "Cien", phonetic: "see-EHN" },
  { english: "50", spanish: "Cincuenta", phonetic: "seen-KWEN-tah" },

  // Requests
  { english: "Materials", spanish: "Materiales", phonetic: "mah-teh-ree-AH-les" },
  { english: "Need health", spanish: "Necesito vida", phonetic: "neh-seh-SEE-toh VEE-dah" },
  { english: "Need shield", spanish: "Necesito escudo", phonetic: "neh-seh-SEE-toh ehs-KOO-doh" },
  { english: "Revive me", spanish: "Revíveme", phonetic: "reh-VEE-veh-meh" },
  { english: "Ammo", spanish: "Munición", phonetic: "moo-nee-see-OHN" },
  { english: "Drop a weapon", spanish: "Tírame un arma", phonetic: "TEE-rah-meh oon AHR-mah" },

  // Heals
  { english: "Big shield", spanish: "Escudo grande", phonetic: "ehs-KOO-doh GRAHN-deh" },
  { english: "Medkits", spanish: "Botiquines", phonetic: "boh-tee-KEE-nes" },

  // Callouts
  { english: "Enemy", spanish: "Enemigo", phonetic: "eh-neh-MEE-goh" },
  { english: "One shot", spanish: "Está bajo", phonetic: "ehs-TAH BAH-hoh" },
  { english: "Storm coming", spanish: "Viene la tormenta", phonetic: "vee-EH-neh lah tor-MEN-tah" },
  { english: "Watch out", spanish: "Cuidado", phonetic: "kwee-DAH-doh" },
  { english: "Behind you", spanish: "Detrás de ti", phonetic: "deh-TRAHS deh TEE" },
  { english: "Two of them", spanish: "Son dos", phonetic: "SOHN DOHS" },
  { english: "They're pushing", spanish: "Están pusheando", phonetic: "ehs-TAHN poo-sheh-AHN-doh" },

  // Actions
  { english: "Build", spanish: "Construye", phonetic: "kohns-TROO-yeh" },
  { english: "Edit", spanish: "Edita", phonetic: "eh-DEE-tah" },
  { english: "Reload", spanish: "Recarga", phonetic: "reh-KAR-gah" },

  { english: "Rotate", spanish: "Rota", phonetic: "ROH-tah" },
  { english: "Let's go", spanish: "Vámonos", phonetic: "VAH-moh-nohs" },
  { english: "Fall back", spanish: "Retrócede", phonetic: "reh-TROH-seh-deh" },
  { english: "Pre-edit here", spanish: "Pre-edita aquí", phonetic: "preh-eh-DEE-tah ah-KEE" },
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
    currentIndex + 1 + " / " + shuffled.length;
}

function next() {
  currentIndex = (currentIndex + 1) % shuffled.length;
  render();
}

shuffled = shuffle(cards);
render();
document.getElementById("next").addEventListener("click", next);
