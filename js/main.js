// Korallenkette – Start. Kein Speichern: Zustand nur in Variablen, Neuladen = neue Partie.
import { initLang, applyStatic, toggleLang } from './i18n.js?v=1';

initLang();
applyStatic();

document.querySelector('[data-action="lang"]').addEventListener('click', toggleLang);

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
