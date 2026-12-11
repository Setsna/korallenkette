// Korallenkette – Start und Navigation. Kein Speichern: Zustand nur in Variablen, Neuladen = neue Partie.
import { initLang, applyStatic, toggleLang, onLangChange } from './i18n.js?v=3';
import { frage } from './dialog.js?v=3';
import { Spiel } from './spiel.js?v=3';
import { Anleitung } from './anleitung.js?v=3';

initLang();
applyStatic();

const screens = {
  start: document.getElementById('screen-start'),
  spiel: document.getElementById('screen-spiel'),
  anleitung: document.getElementById('screen-anleitung'),
  info: document.getElementById('screen-info'),
};
const homeBtn = document.querySelector('[data-action="home"]');
const ende = document.getElementById('ende');

function zeige(name) {
  for (const [n, el] of Object.entries(screens)) el.hidden = n !== name;
  document.body.dataset.screen = name;
  homeBtn.hidden = name === 'start';
}

let letztesEnde = null;
const spiel = new Spiel(screens.spiel, {
  onEnde: (e) => {
    letztesEnde = e;
    zeigeEnde();
    ende.hidden = false;
    ende.querySelector('[data-action="nochmal"]').focus();
  },
});

function zeigeEnde() {
  if (!letztesEnde) return;
  ende.querySelector('.ende-text').textContent = letztesEnde.text;
  ende.querySelector('.ende-grund').textContent = letztesEnde.grund;
  ende.querySelector('.ende-maskottchen').src = letztesEnde.gewonnen ? 'img/maskottchen-jubelt.webp' : 'img/maskottchen-winkt.webp';
}

let stufe = 'einsteiger';
let selbstRechnen = false;   // nicht gespeichert: nach Neuladen wieder aus
function starte() {
  ende.hidden = true;
  letztesEnde = null;
  zeige('spiel');
  spiel.start(stufe, { selbstRechnen });
}

const rechnenKnopf = document.querySelector('[data-action="rechnen"]');
rechnenKnopf.addEventListener('click', () => {
  selbstRechnen = !selbstRechnen;
  rechnenKnopf.setAttribute('aria-pressed', String(selbstRechnen));
});
const anleitung = new Anleitung(screens.anleitung, { onFertig: () => zeige('start') });
document.querySelector('[data-action="info"]').addEventListener('click', () => zeige('info'));
document.querySelector('[data-action="anleitung"]').addEventListener('click', () => { zeige('anleitung'); anleitung.start(); });

document.querySelectorAll('[data-stufe]').forEach((b) => b.addEventListener('click', () => {
  stufe = b.dataset.stufe;
  starte();
}));
document.querySelector('[data-action="nochmal"]').addEventListener('click', starte);
document.querySelector('[data-action="zumStart"]').addEventListener('click', () => { ende.hidden = true; zeige('start'); });
screens.spiel.querySelector('[data-action="neu"]').addEventListener('click', async () => {
  if (!spiel.laeuft() || await frage('confirm.neu')) starte();
});
homeBtn.addEventListener('click', async () => {
  if (document.body.dataset.screen !== 'spiel' || !spiel.laeuft() || await frage('confirm.start')) { ende.hidden = true; zeige('start'); }
});
document.querySelector('[data-action="lang"]').addEventListener('click', toggleLang);
onLangChange(() => { spiel.sprache(); anleitung.sprache(); if (!ende.hidden) spiel.p && spiel.ende(); });

// --- Gestensperre (Safari/iPadOS), übernommen aus dem Seepferdchen-Schach ---
for (const type of ['gesturestart', 'gesturechange', 'gestureend']) {
  document.addEventListener(type, (e) => e.preventDefault(), { passive: false });
}
document.addEventListener('contextmenu', (e) => e.preventDefault());
document.addEventListener('dblclick', (e) => e.preventDefault(), { passive: false });
document.addEventListener('selectstart', (e) => e.preventDefault());
document.addEventListener('dragstart', (e) => e.preventDefault());
// Die Seite scrollt nie: Wischen wird überall abgefangen – außer mit einem Finger in Listen (.scroll-y)
document.addEventListener('touchmove', (e) => {
  if (e.touches.length === 1 && e.target.closest('.scroll-y')) return;
  e.preventDefault();
}, { passive: false });
