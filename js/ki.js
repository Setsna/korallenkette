// Korallenkette – Computergegner (ohne DOM, läuft im Web Worker js/computer-worker.js oder im Hauptthread).
// Sucht alle Züge (Stein für Stein, jeder Zwischenstand gültig) und wählt je nach Stufe.

import { N, pruefeZug, erlaubteFelder } from './regeln.js?v=1';
import { legen, tauschen, aussetzen } from './partie.js?v=1';

/**
 * Alle gültigen Züge mit dieser Hand (ohne Doppelte in der Reihenfolge).
 * Ergebnis: [{ zug: [{ x, y, stein }], punkte }]
 */
export function alleZuege(feld, hand, n = N) {
  const ergebnisse = [];
  const gesehen = new Set();

  function suche(zugBisher, rest) {
    for (let i = 0; i < rest.length; i++) {
      const stein = rest[i];
      for (const { x, y } of erlaubteFelder(feld, zugBisher, stein, n)) {
        const zug = [...zugBisher, { x, y, stein }];
        const schluessel = zug.map((z) => `${z.x},${z.y},${z.stein.id}`).sort().join('|');
        if (gesehen.has(schluessel)) continue;
        gesehen.add(schluessel);
        const r = pruefeZug(feld, zug, n);
        ergebnisse.push({ zug, punkte: r.punkte });
        suche(zug, [...rest.slice(0, i), ...rest.slice(i + 1)]);
      }
    }
  }

  suche([], hand);
  return ergebnisse;
}

/** Bester Zug (meiste Punkte, bei Gleichstand zufällig) oder null. */
export function besterZug(feld, hand, n = N, rng = Math.random) {
  const alle = alleZuege(feld, hand, n);
  if (alle.length === 0) return null;
  const max = Math.max(...alle.map((z) => z.punkte));
  const beste = alle.filter((z) => z.punkte === max);
  return beste[Math.floor(rng() * beste.length)];
}

// --- Stufen ---------------------------------------------------------------
// Der Computer sortiert alle möglichen Züge nach Punkten und wählt zufällig unter den besten `anteil`.
//   einsteiger      0.75  → spielt oft „ganz ordentlich“, lässt aber viele Punkte liegen
//   fortgeschritten 0.20  → meist einer der besten Züge
//   gierig          immer der beste Zug (nur für Tests und Turniere)
// Abgestimmt am 11.12.2026 mit tools/turnier.mjs gegen nachgebaute Kinder-Spielweisen (Werte in docs/TECHNIK.md).
// Eine Regel „dem Gegner keine fast fertige Reihe hinlegen“ wurde getestet und brachte nichts (48 % gegen gierig).
export const STUFEN = {
  einsteiger: { anteil: 0.75 },
  fortgeschritten: { anteil: 0.2 },
};

/**
 * Entscheidung des Computers, ohne etwas zu verändern (läuft auch im Web Worker).
 * Ergebnis: { art: 'legen', zug: [{x, y, steinId}], punkte } | { art: 'tauschen', ids } | { art: 'aussetzen' }
 */
export function entscheide(feld, hand, beutelAnzahl, stufe = 'fortgeschritten', rng = Math.random, n = N) {
  const alle = alleZuege(feld, hand, n);
  if (alle.length > 0) {
    const anteil = STUFEN[stufe] ? STUFEN[stufe].anteil : 0;
    alle.sort((x, y) => y.punkte - x.punkte);
    const pool = anteil > 0
      ? alle.slice(0, Math.max(1, Math.ceil(alle.length * anteil)))
      : alle.filter((z) => z.punkte === alle[0].punkte);   // gierig
    const wahl = pool[Math.floor(rng() * pool.length)];
    return { art: 'legen', zug: wahl.zug.map((z) => ({ x: z.x, y: z.y, steinId: z.stein.id })), punkte: wahl.punkte };
  }
  if (beutelAnzahl > 0) {
    const anzahl = Math.min(hand.length, beutelAnzahl);
    return { art: 'tauschen', ids: hand.slice(0, anzahl).map((s) => s.id) };
  }
  return { art: 'aussetzen' };
}

/** Eine Entscheidung in der Partie ausführen. Ergebnis wie bisher: { art, ergebnis, zug? } */
export function fuehreAus(p, e) {
  if (e.art === 'legen') {
    const hand = p.haende[p.amZug];
    const zug = e.zug.map((z) => ({ x: z.x, y: z.y, stein: hand.find((s) => s.id === z.steinId) }));
    return { art: 'legen', ergebnis: legen(p, e.zug), zug };
  }
  if (e.art === 'tauschen') return { art: 'tauschen', ergebnis: tauschen(p, e.ids) };
  return { art: 'aussetzen', ergebnis: aussetzen(p) };
}

/** Der Computer ist am Zug und handelt (im Hauptthread; Tests und Notlösung ohne Worker). */
export function computerZieht(p, rng = Math.random, stufe = 'gierig') {
  return fuehreAus(p, entscheide(p.feld, p.haende[p.amZug], p.beutel.length, stufe, rng, p.n));
}
