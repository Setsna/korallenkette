// Korallenkette – Partie: Beutel, Hände, Reihenfolge, Tauschen, Aussetzen, Spielende.
// Reine Logik ohne DOM. Kein Speichern: Der Zustand lebt nur in diesem Objekt.

import { N, KOPIEN, HAND, BONUS_ENDE, key, pruefeZug, kannLegen } from './regeln.js?v=3';

/** Alle Steine: jede Kombination aus Tier und Farbe `kopien`-mal. */
export function erzeugeSteine(n = N, kopien = KOPIEN) {
  const steine = [];
  let id = 0;
  for (let k = 0; k < kopien; k++) {
    for (let tier = 0; tier < n; tier++) {
      for (let farbe = 0; farbe < n; farbe++) steine.push({ id: id++, tier, farbe });
    }
  }
  return steine;
}

/** Fisher-Yates mit austauschbarem Zufall (für Tests mit festem Startwert). */
export function mische(liste, rng = Math.random) {
  for (let i = liste.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [liste[i], liste[j]] = [liste[j], liste[i]];
  }
  return liste;
}

/** Kleiner Zufallsgenerator mit Startwert (mulberry32), nur für Tests und Simulation. */
export function zufall(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Neue Partie. spieler: Anzahl (Version 1: 2 = Kind und Computer; Spieler 0 beginnt).
 */
export function neuePartie({ spieler = 2, n = N, kopien = KOPIEN, hand = HAND, rng = Math.random } = {}) {
  const beutel = mische(erzeugeSteine(n, kopien), rng);
  const haende = [];
  for (let i = 0; i < spieler; i++) haende.push(beutel.splice(0, hand));
  return {
    n,
    handGroesse: hand,
    rng,
    beutel,
    haende,
    feld: new Map(),
    punkte: new Array(spieler).fill(0),
    amZug: 0,
    aussetzerInFolge: 0,
    vorbei: false,
    endeGrund: null,      // 'ausgespielt' | 'blockiert'
    letzterZug: null,
  };
}

function nachziehen(p, wer) {
  const h = p.haende[wer];
  while (h.length < p.handGroesse && p.beutel.length > 0) h.push(p.beutel.shift());
}

function weiter(p) {
  p.amZug = (p.amZug + 1) % p.haende.length;
}

/**
 * Sackgasse: Passt keiner der übrigen Steine (Beutel und alle Hände) mehr irgendwo, ist die Partie vorbei.
 * Sonst würden alle endlos tauschen (kommt in der Simulation vor, siehe docs/REGELN.md).
 */
function pruefeSackgasse(p) {
  if (p.vorbei) return;
  const rest = [...p.beutel, ...p.haende.flat()];
  if (!kannLegen(p.feld, rest, p.n)) {
    p.vorbei = true;
    p.endeGrund = 'blockiert';
  }
}

/** Steine aus der Hand nehmen (nach id). Fehlt einer, wird nichts verändert. */
function ausHand(hand, ids) {
  const idx = ids.map((id) => hand.findIndex((s) => s.id === id));
  if (idx.some((i) => i < 0) || new Set(ids).size !== ids.length) return null;
  const raus = idx.map((i) => hand[i]);
  for (const i of [...idx].sort((a, b) => b - a)) hand.splice(i, 1);
  return raus;
}

/**
 * Wer am Zug ist, legt. zug: [{ x, y, steinId }].
 * Ergebnis: { ok, punkte, summanden, bonusEnde } oder { ok: false, grund }.
 */
export function legen(p, zug) {
  if (p.vorbei) return { ok: false, grund: 'vorbei' };
  const wer = p.amZug;
  const hand = p.haende[wer];
  const ids = zug.map((z) => z.steinId);
  if (new Set(ids).size !== ids.length) return { ok: false, grund: 'nichtInHand' };
  const steine = ids.map((id) => hand.find((s) => s.id === id));
  if (steine.some((s) => !s)) return { ok: false, grund: 'nichtInHand' };

  const volleZug = zug.map((z, i) => ({ x: z.x, y: z.y, stein: steine[i] }));
  const pruefung = pruefeZug(p.feld, volleZug, p.n);
  if (!pruefung.ok) return pruefung;

  ausHand(hand, ids);
  for (const z of volleZug) p.feld.set(key(z.x, z.y), z.stein);
  const summanden = [...pruefung.summanden];
  p.punkte[wer] += pruefung.punkte;
  nachziehen(p, wer);
  p.aussetzerInFolge = 0;

  let bonusEnde = 0;
  if (hand.length === 0 && p.beutel.length === 0) {
    bonusEnde = BONUS_ENDE;
    p.punkte[wer] += bonusEnde;
    p.vorbei = true;
    p.endeGrund = 'ausgespielt';
  }
  p.letzterZug = { art: 'legen', wer, zug: volleZug, punkte: pruefung.punkte + bonusEnde };
  pruefeSackgasse(p);
  if (!p.vorbei) weiter(p);
  return { ok: true, punkte: pruefung.punkte, summanden, reihen: pruefung.reihen, bonusEnde };
}

/** Wer am Zug ist, tauscht Steine (nach id) gegen neue aus dem Beutel. Keine Punkte. */
export function tauschen(p, ids) {
  if (p.vorbei) return { ok: false, grund: 'vorbei' };
  if (ids.length === 0) return { ok: false, grund: 'leer' };
  if (p.beutel.length === 0) return { ok: false, grund: 'beutelLeer' };
  if (ids.length > p.beutel.length) return { ok: false, grund: 'beutelZuKlein' };
  const wer = p.amZug;
  const raus = ausHand(p.haende[wer], ids);
  if (!raus) return { ok: false, grund: 'nichtInHand' };
  // Erst neue ziehen, dann die alten zurück in den Beutel und mischen
  for (let i = 0; i < raus.length; i++) p.haende[wer].push(p.beutel.shift());
  p.beutel.push(...raus);
  mische(p.beutel, p.rng);
  p.aussetzerInFolge = 0;
  p.letzterZug = { art: 'tauschen', wer, anzahl: raus.length };
  weiter(p);
  pruefeSackgasse(p);
  return { ok: true };
}

/** Aussetzen: nur erlaubt, wenn man nicht legen kann und der Beutel leer ist. */
export function aussetzen(p) {
  if (p.vorbei) return { ok: false, grund: 'vorbei' };
  if (p.beutel.length > 0) return { ok: false, grund: 'mussTauschen' };
  if (kannLegen(p.feld, p.haende[p.amZug], p.n)) return { ok: false, grund: 'kannLegen' };
  p.aussetzerInFolge++;
  p.letzterZug = { art: 'aussetzen', wer: p.amZug };
  if (p.aussetzerInFolge >= p.haende.length) {
    p.vorbei = true;
    p.endeGrund = 'blockiert';
  } else {
    weiter(p);
  }
  return { ok: true };
}

/** Was darf der Spieler am Zug? { legen, tauschen, aussetzen } */
export function moeglich(p) {
  if (p.vorbei) return { legen: false, tauschen: false, aussetzen: false };
  const legbar = kannLegen(p.feld, p.haende[p.amZug], p.n);
  return {
    legen: legbar,
    tauschen: p.beutel.length > 0,
    aussetzen: !legbar && p.beutel.length === 0,
  };
}

/** Sieger: Liste der Spielernummern mit den meisten Punkten (bei Gleichstand mehrere). */
export function sieger(p) {
  const max = Math.max(...p.punkte);
  return p.punkte.map((pt, i) => (pt === max ? i : -1)).filter((i) => i >= 0);
}
