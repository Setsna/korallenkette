// Korallenkette – Computergegner (Etappe 3: einfache gierige Version, ohne DOM).
// Sucht alle Züge (Stein für Stein, jeder Zwischenstand gültig) und nimmt den mit den meisten Punkten.
// Stufen und Web Worker folgen in Etappe 4.

import { N, pruefeZug, erlaubteFelder } from './regeln.js?v=1';
import { legen, tauschen, aussetzen, moeglich } from './partie.js?v=1';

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

/**
 * Der Computer ist am Zug und handelt: legen, sonst tauschen, sonst aussetzen.
 * Ergebnis: { art: 'legen' | 'tauschen' | 'aussetzen', ergebnis, zug? }
 */
export function computerZieht(p, rng = Math.random) {
  const hand = p.haende[p.amZug];
  const m = moeglich(p);
  if (m.legen) {
    const best = besterZug(p.feld, hand, p.n, rng);
    const zug = best.zug.map((z) => ({ x: z.x, y: z.y, steinId: z.stein.id }));
    return { art: 'legen', ergebnis: legen(p, zug), zug: best.zug };
  }
  if (m.tauschen) {
    const anzahl = Math.min(hand.length, p.beutel.length);
    return { art: 'tauschen', ergebnis: tauschen(p, hand.slice(0, anzahl).map((s) => s.id)) };
  }
  return { art: 'aussetzen', ergebnis: aussetzen(p) };
}
