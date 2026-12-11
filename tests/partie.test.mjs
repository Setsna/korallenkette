// node --test repo/tests  –  Partie: Beutel, Hände, Tauschen, Aussetzen, Spielende
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { erzeugeSteine, neuePartie, legen, tauschen, aussetzen, moeglich, sieger, zufall } from '../js/partie.js?v=4';
import { randfelder, pruefeZug, key, BONUS_ENDE } from '../js/regeln.js?v=4';

const alleSteine = (p) => p.beutel.length + p.haende.reduce((a, h) => a + h.length, 0) + p.feld.size;

test('50 Steine, jede Kombination genau 2-mal, ids eindeutig', () => {
  const st = erzeugeSteine();
  assert.equal(st.length, 50);
  assert.equal(new Set(st.map((x) => x.id)).size, 50);
  const zaehl = new Map();
  for (const x of st) zaehl.set(`${x.tier}-${x.farbe}`, (zaehl.get(`${x.tier}-${x.farbe}`) || 0) + 1);
  assert.equal(zaehl.size, 25);
  assert.ok([...zaehl.values()].every((v) => v === 2));
});

test('Neue Partie: je 5 Steine auf der Hand, 40 im Beutel, Kind (0) beginnt', () => {
  const p = neuePartie({ rng: zufall(1) });
  assert.deepEqual(p.haende.map((h) => h.length), [5, 5]);
  assert.equal(p.beutel.length, 40);
  assert.equal(p.amZug, 0);
  assert.equal(p.feld.size, 0);
});

test('Gleicher Startwert → gleiche Partie (Tests reproduzierbar)', () => {
  const a = neuePartie({ rng: zufall(7) });
  const b = neuePartie({ rng: zufall(7) });
  assert.deepEqual(a.haende, b.haende);
});

test('Legen: Punkte, Nachziehen, Wechsel; ungültig ändert nichts', () => {
  const p = neuePartie({ rng: zufall(3) });
  const st = p.haende[0][0];
  const vorher = JSON.stringify(p.haende);
  const falsch = legen(p, [{ x: 0, y: 0, steinId: st.id }, { x: 5, y: 5, steinId: p.haende[0][1].id }]);
  assert.equal(falsch.ok, false);
  assert.equal(JSON.stringify(p.haende), vorher, 'Hand unverändert');
  assert.equal(p.amZug, 0);

  const r = legen(p, [{ x: 0, y: 0, steinId: st.id }]);
  assert.equal(r.ok, true);
  assert.equal(p.punkte[0], 1);
  assert.equal(p.haende[0].length, 5, 'nachgezogen');
  assert.equal(p.beutel.length, 39);
  assert.equal(p.amZug, 1);
  assert.equal(alleSteine(p), 50);
});

test('Legen mit fremdem oder doppeltem Stein wird abgelehnt', () => {
  const p = neuePartie({ rng: zufall(4) });
  const fremd = p.haende[1][0].id;
  assert.equal(legen(p, [{ x: 0, y: 0, steinId: fremd }]).grund, 'nichtInHand');
  const id = p.haende[0][0].id;
  assert.equal(legen(p, [{ x: 0, y: 0, steinId: id }, { x: 1, y: 0, steinId: id }]).grund, 'nichtInHand');
});

test('Tauschen: Hand bleibt 5, Beutel bleibt gleich groß, keine Punkte, Wechsel', () => {
  const p = neuePartie({ rng: zufall(5) });
  const ids = p.haende[0].slice(0, 3).map((x) => x.id);
  assert.equal(tauschen(p, ids).ok, true);
  assert.equal(p.haende[0].length, 5);
  assert.equal(p.beutel.length, 40);
  assert.equal(p.punkte[0], 0);
  assert.equal(p.amZug, 1);
  assert.equal(alleSteine(p), 50);
});

test('Tauschen bei leerem Beutel geht nicht, Aussetzen nur wenn nichts passt', () => {
  const p = neuePartie({ rng: zufall(6) });
  p.beutel.length = 0;
  assert.equal(tauschen(p, [p.haende[0][0].id]).grund, 'beutelLeer');
  // Feld leer → Kind kann legen → Aussetzen verboten
  assert.equal(aussetzen(p).grund, 'kannLegen');
  assert.deepEqual(moeglich(p), { legen: true, tauschen: false, aussetzen: false });
});

test('Aussetzen solange der Beutel voll ist → erst tauschen', () => {
  const p = neuePartie({ rng: zufall(8) });
  assert.equal(aussetzen(p).grund, 'mussTauschen');
});

test('Ende: letzter Stein bei leerem Beutel → +5 und Partie vorbei', () => {
  const p = neuePartie({ rng: zufall(9) });
  p.beutel.length = 0;
  const st = p.haende[0][0];
  p.haende[0] = [st];
  const r = legen(p, [{ x: 0, y: 0, steinId: st.id }]);
  assert.equal(r.ok, true);
  assert.equal(r.bonusEnde, BONUS_ENDE);
  assert.equal(p.punkte[0], 1 + BONUS_ENDE);
  assert.equal(p.vorbei, true);
  assert.equal(p.endeGrund, 'ausgespielt');
  assert.equal(legen(p, [{ x: 1, y: 0, steinId: p.haende[1][0].id }]).grund, 'vorbei');
});

test('Ende: alle setzen nacheinander aus → blockiert, ohne Bonus', () => {
  const p = neuePartie({ rng: zufall(10) });
  // Feld mit Kb1 (0,0), beide Hände nur Steine, die nirgends passen
  const kb1 = { id: 900, tier: 0, farbe: 0 };
  p.feld.set(key(0, 0), kb1);
  p.beutel.length = 0;
  p.haende[0] = [{ id: 901, tier: 1, farbe: 1 }];
  p.haende[1] = [{ id: 902, tier: 2, farbe: 2 }];
  assert.equal(aussetzen(p).ok, true);
  assert.equal(p.vorbei, false);
  assert.equal(aussetzen(p).ok, true);
  assert.equal(p.vorbei, true);
  assert.equal(p.endeGrund, 'blockiert');
  assert.deepEqual(p.punkte, [0, 0]);
  assert.deepEqual(sieger(p), [0, 1], 'Gleichstand');
});

// Einfacher gieriger Spieler (nur Einzelsteine) – reicht, um den Ablauf zu prüfen
function zieheGierig(p) {
  const hand = p.haende[p.amZug];
  let best = null;
  for (const st of hand) {
    for (const { x, y } of randfelder(p.feld)) {
      const r = pruefeZug(p.feld, [{ x, y, stein: st }], p.n);
      if (r.ok && (!best || r.punkte > best.punkte)) best = { punkte: r.punkte, zug: [{ x, y, steinId: st.id }] };
    }
  }
  if (best) return legen(p, best.zug);
  if (p.beutel.length > 0) return tauschen(p, hand.slice(0, Math.min(hand.length, p.beutel.length)).map((s) => s.id));
  return aussetzen(p);
}

test('Simulation: 300 Partien enden immer, kein Stein geht verloren, Feld bleibt gültig', () => {
  let zuegeGesamt = 0;
  for (let seed = 1; seed <= 300; seed++) {
    const p = neuePartie({ rng: zufall(seed) });
    let zuege = 0;
    while (!p.vorbei) {
      const r = zieheGierig(p);
      assert.equal(r.ok, true, `Seed ${seed}: ${r.grund}`);
      assert.equal(alleSteine(p), 50);
      zuege++;
      assert.ok(zuege < 500, `Seed ${seed}: Endlosschleife?`);
    }
    zuegeGesamt += zuege;
    assert.ok(['ausgespielt', 'blockiert'].includes(p.endeGrund));
    // Jede Reihe auf dem Feld ist gültig: für jeden Stein waagerecht und senkrecht prüfen
    for (const k of p.feld.keys()) {
      const [x, y] = k.split(',').map(Number);
      const ohne = new Map(p.feld);
      const st = ohne.get(k);
      ohne.delete(k);
      // Stein wieder einsetzen muss als Zug gültig sein (prüft beide Reihen durch ihn)
      if (ohne.size > 0) {
        const r = pruefeZug(ohne, [{ x, y, stein: st }], p.n);
        assert.ok(r.ok || r.grund === 'nichtAngelegt', `Seed ${seed}: Reihe durch ${k} ungültig (${r.grund})`);
      }
    }
  }
  assert.ok(zuegeGesamt / 300 > 10, 'Partien haben eine sinnvolle Länge');
});

test('Sackgasse: passt kein übriger Stein mehr irgendwo, endet die Partie (Seed 147)', () => {
  const p = neuePartie({ rng: zufall(147) });
  let zuege = 0;
  while (!p.vorbei) { zieheGierig(p); zuege++; }
  assert.equal(p.endeGrund, 'blockiert');
  assert.ok(p.beutel.length > 0, 'endet, obwohl noch Steine im Beutel liegen');
  assert.ok(zuege < 100);
});
