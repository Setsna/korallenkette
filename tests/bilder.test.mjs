// node --test  –  Jede Bilddatei, die die Seite lädt, existiert (Steine als WebP, Maskottchen, Hintergrund, Icons)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { bildpfad } from '../js/stein.js?v=3';

const ROOT = new URL('../', import.meta.url);

test('Alle 25 Steinbilder gibt es als WebP', () => {
  for (let tier = 0; tier < 5; tier++) {
    for (let farbe = 0; farbe < 5; farbe++) {
      const p = bildpfad({ tier, farbe });
      assert.match(p, /\.webp$/);
      assert.ok(existsSync(new URL(p, ROOT)), p);
    }
  }
});

test('Jedes img/… in HTML, JS und CSS existiert', () => {
  const dateien = [
    ...readdirSync(ROOT).filter((f) => f.endsWith('.html')),
    ...readdirSync(new URL('js/', ROOT)).map((f) => `js/${f}`),
    'css/app.css',
  ];
  let anzahl = 0;
  for (const f of dateien) {
    const s = readFileSync(new URL(f, ROOT), 'utf8');
    for (const [pfad] of s.matchAll(/img\/[a-z-]+\.(?:webp|png|jpg)/g)) {
      const echt = f === 'css/app.css' ? pfad : pfad;
      assert.ok(existsSync(new URL(echt, ROOT)), `${f}: ${pfad}`);
      anzahl++;
    }
    // Maskottchen mit Platzhalter (anleitung.js): alle drei Posen
    if (s.includes('maskottchen-${')) {
      for (const pose of ['winkt', 'jubelt', 'denkt']) assert.ok(existsSync(new URL(`img/maskottchen-${pose}.webp`, ROOT)), pose);
    }
  }
  assert.ok(anzahl >= 10, `nur ${anzahl} Bildverweise gefunden`);
});
