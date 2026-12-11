// node --test repo/tests  –  Handbeispiele aus docs/REGELN.md (Nr. 1–20)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pruefeZug, pruefeReihe, erlaubteFelder, kannLegen, key } from '../js/regeln.js?v=4';

// Kürzel wie in REGELN.md: Kb Krabbe, Sk Schildkröte, Kr Krake, Sp Seepferdchen, Wa Wal; Ziffer = Farbe 1–5
const TIER = { Kb: 0, Sk: 1, Kr: 2, Sp: 3, Wa: 4 };
let naechsteId = 1000;
const s = (code) => ({ id: naechsteId++, tier: TIER[code.slice(0, 2)], farbe: Number(code[2]) - 1 });

/** Feld aus [['Kb1', 0, 0], …] */
function feld(liste = []) {
  const f = new Map();
  for (const [c, x, y] of liste) f.set(key(x, y), s(c));
  return f;
}
const zug = (liste) => liste.map(([c, x, y]) => ({ x, y, stein: s(c) }));

function ok(f, z, punkte) {
  const r = pruefeZug(f, z);
  assert.equal(r.ok, true, `erwartet gültig, bekam ${r.grund}`);
  assert.equal(r.punkte, punkte);
  assert.equal(r.summanden.reduce((a, b) => a + b, 0), r.punkte, 'Summanden ergeben die Punkte');
  return r;
}
function falsch(f, z, grund) {
  const r = pruefeZug(f, z);
  assert.equal(r.ok, false, 'erwartet ungültig');
  assert.equal(r.grund, grund);
  return r;
}

test('1: erster Zug, ein Stein → 1 Punkt', () => {
  ok(feld(), zug([['Kb1', 0, 0]]), 1);
});

test('2: erster Zug, drei Steine Farbe 1 → 3', () => {
  ok(feld(), zug([['Kb1', 0, 0], ['Sk1', 1, 0], ['Kr1', 2, 0]]), 3);
});

test('3: erster Zug gemischt → ungültig, nennt Kb1/Sk2', () => {
  const r = falsch(feld(), zug([['Kb1', 0, 0], ['Sk2', 1, 0]]), 'gemischt');
  assert.deepEqual(r.paar.map((p) => [p.tier, p.farbe]), [[0, 0], [1, 1]]);
});

test('4: Reihe verlängern → 3', () => {
  ok(feld([['Kb1', 0, 0], ['Sk1', 1, 0]]), zug([['Kr1', 2, 0]]), 3);
});

test('5: neue senkrechte Reihe → 2', () => {
  ok(feld([['Kb1', 0, 0], ['Sk1', 1, 0]]), zug([['Kb2', 0, 1]]), 2);
});

test('6: ein Stein in zwei Reihen → 2 + 2 = 4', () => {
  const r = ok(feld([['Kb1', 0, 0], ['Sk1', 1, 0], ['Kb2', 0, 1]]), zug([['Sk2', 1, 1]]), 4);
  assert.deepEqual(r.summanden, [2, 2]);
});

test('7: zwei Steine, Linie + zwei Querreihen → 6', () => {
  ok(feld([['Kb1', 0, 0], ['Sk1', 1, 0], ['Kr1', 2, 0]]), zug([['Kb2', 0, 1], ['Sk2', 1, 1]]), 6);
});

test('8: Korallenkette → 5 + 5 = 10', () => {
  const r = ok(feld([['Kb1', 0, 0], ['Sk1', 1, 0], ['Kr1', 2, 0], ['Sp1', 3, 0]]), zug([['Wa1', 4, 0]]), 10);
  assert.deepEqual(r.reihen, [{ laenge: 5, kette: true, felder: ['0,0', '1,0', '2,0', '3,0', '4,0'] }]);
  assert.deepEqual(r.summanden, [5, 5]);
});

test('9: an beide Enden, Steine berühren sich nicht → 10', () => {
  ok(feld([['Sk1', 1, 0], ['Kr1', 2, 0], ['Sp1', 3, 0]]), zug([['Kb1', 0, 0], ['Wa1', 4, 0]]), 10);
});

test('10: Doppelter in der Reihe → ungültig, nennt Kb1', () => {
  const r = falsch(feld([['Kb1', 0, 0], ['Sk1', 1, 0]]), zug([['Kb1', 2, 0]]), 'doppelt');
  assert.deepEqual([r.stein.tier, r.stein.farbe], [0, 0]);
});

test('11: Lücke in der Linie → ungültig', () => {
  falsch(feld([['Kb1', 0, 0], ['Sk1', 1, 0]]), zug([['Kr1', 2, 0], ['Sp1', 4, 0]]), 'luecke');
});

test('12: zwei Richtungen → keine Linie', () => {
  falsch(feld([['Kb1', 0, 0]]), zug([['Sk1', 1, 0], ['Kb2', 0, 1]]), 'keineLinie');
});

test('13: berührt nichts → nicht angelegt', () => {
  falsch(feld([['Kb1', 0, 0]]), zug([['Sk1', 3, 3]]), 'nichtAngelegt');
});

test('14: Linie ok, Querreihe falsch → gemischt (Sk1/Kr2)', () => {
  const r = falsch(feld([['Kb1', 0, 0], ['Sk1', 1, 0]]), zug([['Kb2', 0, 1], ['Kr2', 1, 1]]), 'gemischt');
  assert.deepEqual(r.paar.map((p) => [p.tier, p.farbe]), [[1, 0], [2, 1]]);
});

test('15: Feld besetzt → ungültig', () => {
  falsch(feld([['Kb1', 0, 0]]), zug([['Sk1', 0, 0]]), 'besetzt');
});

test('16: an eine volle Kette passt nichts mehr → doppelt', () => {
  const kette = [['Kb1', 0, 0], ['Sk1', 1, 0], ['Kr1', 2, 0], ['Sp1', 3, 0], ['Wa1', 4, 0]];
  falsch(feld(kette), zug([['Kb1', 5, 0]]), 'doppelt');
});

test('17: zwei Korallenketten mit einem Stein → (5+5) + (5+5) = 20', () => {
  const f = feld([
    ['Sk1', 1, 0], ['Kr1', 2, 0], ['Sp1', 3, 0], ['Wa1', 4, 0],
    ['Kb2', 0, 1], ['Kb3', 0, 2], ['Kb4', 0, 3], ['Kb5', 0, 4],
  ]);
  const r = ok(f, zug([['Kb1', 0, 0]]), 20);
  assert.deepEqual(r.summanden, [5, 5, 5, 5]);
});

test('18: senkrecht zwei Steine, Querreihen zählen nicht → 3', () => {
  ok(feld([['Kb1', 0, 0]]), zug([['Kb2', 0, 1], ['Kb3', 0, 2]]), 3);
});

test('19: einzelner Stein mit Lücke → nicht angelegt', () => {
  falsch(feld([['Kb1', 0, 0], ['Sk1', 1, 0]]), zug([['Kr1', 3, 0]]), 'nichtAngelegt');
});

test('20: Korallenkette in einem Zug → 10', () => {
  ok(feld([['Kb1', 0, 0]]), zug([['Sk1', 1, 0], ['Kr1', 2, 0], ['Sp1', 3, 0], ['Wa1', 4, 0]]), 10);
});

// --- weitere Absicherungen ---

test('leerer Zug und doppelte Position werden abgelehnt', () => {
  falsch(feld(), [], 'leer');
  falsch(feld(), zug([['Kb1', 0, 0], ['Sk1', 0, 0]]), 'doppeltePosition');
});

test('Feld wird beim Prüfen nicht verändert', () => {
  const f = feld([['Kb1', 0, 0]]);
  pruefeZug(f, zug([['Sk1', 1, 0]]));
  assert.equal(f.size, 1);
});

test('pruefeReihe: gleiche Farbe ok, gleiches Tier ok, Einzelstein ok', () => {
  assert.equal(pruefeReihe([s('Kb1'), s('Sk1'), s('Wa1')]), null);
  assert.equal(pruefeReihe([s('Kb1'), s('Kb3'), s('Kb5')]), null);
  assert.equal(pruefeReihe([s('Kb1')]), null);
});

test('pruefeReihe: bei jeder gemischten Reihe wird ein Paar ohne Gemeinsamkeit gefunden', () => {
  // alle Reihen aus 3 verschiedenen Steinen durchprobieren
  const alle = [];
  for (const t of Object.keys(TIER)) for (let f = 1; f <= 5; f++) alle.push(s(t + f));
  let gemischt = 0;
  for (let i = 0; i < alle.length; i++) for (let j = i + 1; j < alle.length; j++) for (let k = j + 1; k < alle.length; k++) {
    const r = pruefeReihe([alle[i], alle[j], alle[k]]);
    if (r && r.grund === 'gemischt') {
      gemischt++;
      assert.ok(r.paar, 'Paar gefunden');
      assert.notEqual(r.paar[0].tier, r.paar[1].tier);
      assert.notEqual(r.paar[0].farbe, r.paar[1].farbe);
    }
  }
  assert.ok(gemischt > 0);
});

test('erlaubteFelder: zeigt genau die passenden Felder, auch für den zweiten Stein eines Zugs', () => {
  const f = feld([['Kb1', 0, 0], ['Sk1', 1, 0]]);
  const kr1 = s('Kr1');
  // Kr1 teilt mit Kb1 und Sk1 die Farbe → passt an beide Enden und auch darüber/darunter
  const felder1 = erlaubteFelder(f, [], kr1).map(({ x, y }) => key(x, y)).sort();
  assert.deepEqual(felder1, ['-1,0', '0,-1', '0,1', '1,-1', '1,1', '2,0']);
  // Kr2 passt nirgends (weder Farbe noch Tier mit Kb1 oder Sk1 gemeinsam)
  assert.deepEqual(erlaubteFelder(f, [], s('Kr2')), []);
  // Kr1 liegt bei (2,0) → Sp1 in dieselbe Linie wie Kr1: waagerecht (-1,0)/(3,0) oder senkrecht an Kr1 (2,-1)/(2,1).
  // Nicht erlaubt z. B. (0,1): das wäre eine zweite Linie.
  const felder2 = erlaubteFelder(f, [{ x: 2, y: 0, stein: kr1 }], s('Sp1')).map(({ x, y }) => key(x, y)).sort();
  assert.deepEqual(felder2, ['-1,0', '2,-1', '2,1', '3,0']);
  // Liegt schon ein zweiter Stein waagerecht, ist die Richtung fest
  const felder3 = erlaubteFelder(f, [{ x: 2, y: 0, stein: kr1 }, { x: 3, y: 0, stein: s('Sp1') }], s('Wa1'))
    .map(({ x, y }) => key(x, y)).sort();
  assert.deepEqual(felder3, ['-1,0', '4,0']);
});

test('kannLegen: erkennt, wenn kein Stein passt', () => {
  const f = feld([['Kb1', 0, 0], ['Sk1', 1, 0], ['Kr1', 2, 0], ['Sp1', 3, 0], ['Wa1', 4, 0]]);
  assert.equal(kannLegen(f, [s('Kb1')]), true); // z. B. unter Sk1: senkrecht Sk1/Kb1 teilt die Farbe
  assert.equal(kannLegen(f, [s('Kb2')]), true); // unter Kb1: senkrecht Krabben
  assert.equal(kannLegen(feld([['Kb1', 0, 0]]), [s('Sk2')]), false);
  assert.equal(kannLegen(feld([['Kb1', 0, 0]]), [s('Sk2'), s('Kb3')]), true);
});
