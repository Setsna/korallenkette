// Korallenkette – Regelkern. Reine Logik ohne DOM, damit sie mit `node --test` prüfbar ist.
// Regeln und Handbeispiele: docs/REGELN.md (im Projektordner, nicht im Repo).
//
// Stein: { id, tier, farbe }  (tier und farbe: 0 … n-1; id unterscheidet die Kopien)
// Feld:  Map "x,y" → Stein    (x nach rechts, y nach unten, unbegrenzt)
// Zug:   [{ x, y, stein }, …]

export const N = 5;            // Tierarten = Farben
export const KOPIEN = 2;       // jede Kombination 2-mal → 50 Steine
export const HAND = 5;         // Steine auf der Hand
export const BONUS_KETTE = 5;  // volle Reihe (Korallenkette)
export const BONUS_ENDE = 5;   // wer am Ende als Erstes leer ist

export const TIERE = ['krabbe', 'schildkroete', 'krake', 'seepferdchen', 'wal'];

const RICHTUNGEN = [[1, 0], [0, 1]];
const NACHBARN = [[1, 0], [-1, 0], [0, 1], [0, -1]];

export const key = (x, y) => `${x},${y}`;
export const gleich = (a, b) => a.tier === b.tier && a.farbe === b.farbe;

/** Prüft eine Reihe (Liste von Steinen). Gibt null zurück oder den Fehler. */
export function pruefeReihe(steine) {
  if (steine.length < 2) return null;
  for (let i = 0; i < steine.length; i++) {
    for (let j = i + 1; j < steine.length; j++) {
      if (gleich(steine[i], steine[j])) return { grund: 'doppelt', stein: steine[i] };
    }
  }
  const eineFarbe = steine.every((s) => s.farbe === steine[0].farbe);
  const einTier = steine.every((s) => s.tier === steine[0].tier);
  if (eineFarbe || einTier) return null;
  // Es gibt immer zwei Steine, die weder Farbe noch Tier teilen (siehe REGELN.md) – die nennen wir.
  for (let i = 0; i < steine.length; i++) {
    for (let j = i + 1; j < steine.length; j++) {
      const a = steine[i];
      const b = steine[j];
      if (a.farbe !== b.farbe && a.tier !== b.tier) return { grund: 'gemischt', paar: [a, b] };
    }
  }
  return { grund: 'gemischt', paar: null }; // kommt nicht vor, nur zur Sicherheit
}

/** Durchgehende Reihe durch (x, y) in Richtung (dx, dy): Anfang und Steine. */
function reiheDurch(feld, x, y, dx, dy) {
  let sx = x;
  let sy = y;
  while (feld.has(key(sx - dx, sy - dy))) { sx -= dx; sy -= dy; }
  const steine = [];
  let cx = sx;
  let cy = sy;
  while (feld.has(key(cx, cy))) {
    steine.push(feld.get(key(cx, cy)));
    cx += dx;
    cy += dy;
  }
  return { start: `${sx},${sy},${dx},${dy}`, steine };
}

/**
 * Prüft einen Zug und zählt die Punkte. Das Feld bleibt unverändert.
 * Ergebnis: { ok: true, punkte, reihen: [{ laenge, kette, felder: ["x,y" …] }], summanden: [Zahl …] }
 *       oder { ok: false, grund, … }  grund: leer | besetzt | doppeltePosition | keineLinie |
 *                                         luecke | nichtAngelegt | doppelt | gemischt
 */
export function pruefeZug(feld, zug, n = N) {
  if (!zug || zug.length === 0) return { ok: false, grund: 'leer' };

  const positionen = new Set();
  for (const { x, y } of zug) {
    const k = key(x, y);
    if (feld.has(k)) return { ok: false, grund: 'besetzt', x, y };
    if (positionen.has(k)) return { ok: false, grund: 'doppeltePosition', x, y };
    positionen.add(k);
  }

  // Alle in einer Linie?
  const alleX = zug.every((z) => z.x === zug[0].x);
  const alleY = zug.every((z) => z.y === zug[0].y);
  if (!alleX && !alleY) return { ok: false, grund: 'keineLinie' };

  // Neues Feld mit den gelegten Steinen (Kopie, das Original bleibt unberührt)
  const neu = new Map(feld);
  for (const { x, y, stein } of zug) neu.set(key(x, y), stein);

  // Keine Lücke zwischen den gelegten Steinen
  if (zug.length > 1) {
    const [dx, dy] = alleY ? [1, 0] : [0, 1];
    const werte = zug.map((z) => (dx ? z.x : z.y));
    const von = Math.min(...werte);
    const bis = Math.max(...werte);
    for (let v = von; v <= bis; v++) {
      const k = dx ? key(v, zug[0].y) : key(zug[0].x, v);
      if (!neu.has(k)) return { ok: false, grund: 'luecke' };
    }
  }

  // Angelegt? (nur wenn schon Steine liegen)
  if (feld.size > 0) {
    const beruehrt = zug.some(({ x, y }) => NACHBARN.some(([dx, dy]) => feld.has(key(x + dx, y + dy))));
    if (!beruehrt) return { ok: false, grund: 'nichtAngelegt' };
  }

  // Alle Reihen durch gelegte Steine prüfen und zählen
  const gezaehlt = new Set();
  const reihen = [];
  for (const { x, y } of zug) {
    for (const [dx, dy] of RICHTUNGEN) {
      const r = reiheDurch(neu, x, y, dx, dy);
      if (gezaehlt.has(r.start)) continue;
      gezaehlt.add(r.start);
      const fehler = pruefeReihe(r.steine);
      if (fehler) return { ok: false, ...fehler };
      if (r.steine.length >= 2) {
        const [sx, sy] = r.start.split(',').map(Number);
        const felder = r.steine.map((_, i) => key(sx + i * dx, sy + i * dy));
        reihen.push({ laenge: r.steine.length, kette: r.steine.length === n, felder });
      }
    }
  }

  const summanden = [];
  for (const r of reihen) {
    summanden.push(r.laenge);
    if (r.kette) summanden.push(BONUS_KETTE);
  }
  if (summanden.length === 0) summanden.push(1); // allererster Stein allein
  const punkte = summanden.reduce((a, b) => a + b, 0);
  return { ok: true, punkte, reihen, summanden };
}

/** Felder, an die man einen Stein legen könnte (Nachbarn liegender Steine bzw. (0,0) bei leerem Feld). */
export function randfelder(feld) {
  if (feld.size === 0) return [{ x: 0, y: 0 }];
  const out = new Map();
  for (const k of feld.keys()) {
    const [x, y] = k.split(',').map(Number);
    for (const [dx, dy] of NACHBARN) {
      const nk = key(x + dx, y + dy);
      if (!feld.has(nk)) out.set(nk, { x: x + dx, y: y + dy });
    }
  }
  return [...out.values()];
}

/**
 * Wohin darf `stein` als nächster Stein des laufenden Zugs? (für das Markieren in der Oberfläche)
 * Jeder Zwischenstand muss selbst ein gültiger Zug sein – jeder gültige Zug lässt sich so legen.
 */
export function erlaubteFelder(feld, zugBisher, stein, n = N) {
  const mitZug = new Map(feld);
  for (const z of zugBisher) mitZug.set(key(z.x, z.y), z.stein);
  return randfelder(mitZug).filter(({ x, y }) => pruefeZug(feld, [...zugBisher, { x, y, stein }], n).ok);
}

/** Kann mit dieser Hand überhaupt gelegt werden? (Ein gültiger Zug enthält immer einen gültigen Einzelstein.) */
export function kannLegen(feld, hand, n = N) {
  const felder = randfelder(feld);
  return hand.some((stein) => felder.some(({ x, y }) => pruefeZug(feld, [{ x, y, stein }], n).ok));
}
