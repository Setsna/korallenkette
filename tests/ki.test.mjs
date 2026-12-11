// node --test  –  einfacher Computergegner
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { alleZuege, besterZug, computerZieht } from '../js/ki.js?v=4';
import { neuePartie, zufall } from '../js/partie.js?v=4';
import { key, pruefeZug } from '../js/regeln.js?v=4';

let id = 500;
const s = (tier, farbe) => ({ id: id++, tier, farbe });

test('Leeres Feld: findet die längste Reihe aus der Hand', () => {
  // Hand: drei rote Tiere + zwei Steine, die nicht dazu passen
  const hand = [s(0, 0), s(1, 0), s(2, 0), s(3, 3), s(4, 4)];
  const best = besterZug(new Map(), hand, 5, zufall(1));
  assert.equal(best.zug.length, 3);
  assert.equal(best.punkte, 3);
});

test('Nimmt die Korallenkette, wenn sie möglich ist', () => {
  const feld = new Map();
  [0, 1, 2, 3].forEach((t, i) => feld.set(key(i, 0), s(t, 0)));
  const hand = [s(4, 0), s(0, 1), s(2, 3)];
  const best = besterZug(feld, hand, 5, zufall(2));
  assert.equal(best.punkte, 10);
});

test('Alle gefundenen Züge sind gültig und richtig gezählt', () => {
  const p = neuePartie({ rng: zufall(11) });
  p.feld.set(key(0, 0), p.beutel.shift());
  for (const z of alleZuege(p.feld, p.haende[0], 5)) {
    const r = pruefeZug(p.feld, z.zug, 5);
    assert.equal(r.ok, true);
    assert.equal(r.punkte, z.punkte);
  }
});

test('Computer gegen Computer: 100 Partien enden, Punkte plausibel', () => {
  let summeZuege = 0;
  for (let seed = 1; seed <= 100; seed++) {
    const rng = zufall(seed);
    const p = neuePartie({ rng });
    let zuege = 0;
    while (!p.vorbei) {
      const r = computerZieht(p, rng);
      assert.equal(r.ergebnis.ok, true, `Seed ${seed}: ${r.ergebnis.grund}`);
      zuege++;
      assert.ok(zuege < 300);
    }
    summeZuege += zuege;
  }
  const schnitt = summeZuege / 100;
  assert.ok(schnitt > 10 && schnitt < 60, `Züge im Schnitt ${schnitt}`);
});

test('Stufen: alle Entscheidungen gültig; Einsteiger holt im Schnitt weniger Punkte pro Zug als Fortgeschritten', async () => {
  const { entscheide, fuehreAus } = await import('../js/ki.js?v=4');
  const schnitt = {};
  for (const stufe of ['einsteiger', 'fortgeschritten', 'gierig']) {
    let summe = 0;
    let zuege = 0;
    for (let seed = 1; seed <= 15; seed++) {
      const rng = zufall(seed);
      const p = neuePartie({ rng });
      while (!p.vorbei) {
        const e = entscheide(p.feld, p.haende[p.amZug], p.beutel.length, stufe, rng, p.n);
        const r = fuehreAus(p, e);
        assert.equal(r.ergebnis.ok, true, `${stufe} Seed ${seed}: ${r.ergebnis.grund}`);
        if (e.art === 'legen') { summe += r.ergebnis.punkte; zuege++; }
      }
    }
    schnitt[stufe] = summe / zuege;
  }
  assert.ok(schnitt.einsteiger < schnitt.fortgeschritten, JSON.stringify(schnitt));
  assert.ok(schnitt.fortgeschritten <= schnitt.gierig, JSON.stringify(schnitt));
});

test('Entscheidung lässt sich verschicken (Worker): nur einfache Daten', async () => {
  const { entscheide } = await import('../js/ki.js?v=4');
  const p = neuePartie({ rng: zufall(3) });
  const e = entscheide(new Map([...p.feld]), p.haende[0], p.beutel.length, 'einsteiger', zufall(3));
  assert.deepEqual(JSON.parse(JSON.stringify(e)), e);
});
