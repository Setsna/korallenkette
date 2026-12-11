// node --test  –  Texte, die das Kind sieht: Rechnung und Begründungen (DE/EN)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { rechnung, begruendung } from '../js/spiel.js?v=2';
import { setLang } from '../js/i18n.js?v=2';
import { pruefeZug, key } from '../js/regeln.js?v=2';

// setLang ruft applyStatic auf, das braucht ein document – für den Test reicht ein leeres
globalThis.document = { documentElement: {}, querySelectorAll: () => [], title: '' };

test('Rechnung: einfache Reihe, zwei Reihen, Kette, Schlussbonus', () => {
  setLang('de');
  assert.equal(rechnung({ punkte: 3, reihen: [{ laenge: 3, kette: false }] }), '3');
  assert.equal(rechnung({ punkte: 4, reihen: [{ laenge: 2, kette: false }, { laenge: 2, kette: false }] }), '2 + 2 = 4');
  assert.equal(rechnung({ punkte: 13, reihen: [{ laenge: 3, kette: false }, { laenge: 5, kette: true }] }), '3 + 5 + 5 (Bonus) = 13');
  assert.equal(rechnung({ punkte: 1, reihen: [] }), '1');
  assert.equal(rechnung({ punkte: 5, reihen: [{ laenge: 3, kette: false }, { laenge: 2, kette: false }], bonusEnde: 5 }),
    '3 + 2 + 5 (Schlussbonus) = 10');
});

test('Begründungen nennen die Steine richtig (DE und EN)', () => {
  const s = (tier, farbe) => ({ id: tier * 10 + farbe, tier, farbe });
  const feld = new Map([[key(0, 0), s(0, 0)], [key(1, 0), s(1, 0)]]);
  const doppelt = pruefeZug(feld, [{ x: 2, y: 0, stein: s(0, 0) }]);
  const gemischt = pruefeZug(new Map([[key(0, 0), s(3, 4)]]), [{ x: 1, y: 0, stein: s(4, 2) }]);
  setLang('de');
  assert.equal(begruendung(doppelt), 'In dieser Reihe ist schon die rote Krabbe.');
  assert.equal(begruendung(gemischt), 'Das rosa Seepferdchen und der grüne Wal haben weder dieselbe Farbe noch dasselbe Tier.');
  setLang('en');
  assert.equal(begruendung(doppelt), 'This row already has the red crab.');
  assert.equal(begruendung(gemischt), 'The pink seahorse and the green whale share neither colour nor animal.');
  setLang('de');
});

test('Anleitung: Jedes Beispiel ist wirklich gültig bzw. ungültig und die Punkte stimmen', async () => {
  const { SCHRITTE, beispielRechnung } = await import('../js/anleitung.js?v=2');
  setLang('de');
  const { pruefeReihe } = await import('../js/regeln.js?v=2');
  let anzahl = 0;
  for (const s of SCHRITTE) {
    for (const b of s.beispiele) {
      const steine = b.steine.map(([tier, farbe]) => ({ tier, farbe }));
      assert.equal(pruefeReihe(steine) === null, b.passt, JSON.stringify(b.steine));
      if (b.punkte) assert.match(beispielRechnung(steine), /^(3|5 \+ 5 \(Bonus\) = 10)$/);
      anzahl++;
    }
  }
  assert.ok(anzahl >= 5);
});
