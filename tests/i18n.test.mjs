// node --test repo/tests
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { _TEXTS } from '../js/i18n.js?v=3';

const ROOT = new URL('../', import.meta.url);

test('DE und EN haben dieselben Schlüssel, keiner ist leer', () => {
  const de = Object.keys(_TEXTS.de).sort();
  const en = Object.keys(_TEXTS.en).sort();
  assert.deepEqual(de, en);
  for (const l of ['de', 'en']) for (const k of de) assert.ok(_TEXTS[l][k].trim(), `${l}: ${k} leer`);
});

test('Jeder data-i18n-Schlüssel in den HTML-Seiten existiert', () => {
  const html = readdirSync(ROOT).filter((f) => f.endsWith('.html'));
  for (const f of html) {
    const s = readFileSync(new URL(f, ROOT), 'utf8');
    for (const [, k] of s.matchAll(/data-i18n(?:-aria)?="([^"]+)"/g)) {
      assert.ok(k in _TEXTS.de, `${f}: ${k} fehlt`);
    }
  }
});

test('Kein Speichern: weder localStorage, sessionStorage, indexedDB noch Cookies im Code', () => {
  const dir = new URL('js/', ROOT);
  for (const f of readdirSync(dir, { recursive: true }).filter((x) => x.endsWith('.js'))) {
    const s = readFileSync(new URL(f.replaceAll('\\', '/'), dir), 'utf8');
    assert.doesNotMatch(s, /localStorage|sessionStorage|indexedDB|document\.cookie|serviceWorker/, f);
  }
});

test('Keine externen Anfragen: nichts Fremdes wird geladen; Links nur zur Lernlagune und zum eigenen Repo', () => {
  const html = readdirSync(ROOT).filter((f) => f.endsWith('.html'));
  for (const f of html) {
    const s = readFileSync(new URL(f, ROOT), 'utf8');
    for (const [url] of s.matchAll(/(?:src|href)="(https?:[^"]+)"/g)) {
      assert.match(url, /^href="https:\/\/(lernlagune\.de\/|github\.com\/Setsna\/korallenkette\/)/, `${f}: ${url}`);
    }
    // <link> (CSS, Schriften, Icons) und <script> immer lokal
    for (const [tag] of s.matchAll(/<(?:link|script)[^>]*>/g)) assert.doesNotMatch(tag, /https?:/, `${f}: ${tag}`);
  }
  const css = readFileSync(new URL('css/app.css', ROOT), 'utf8');
  assert.doesNotMatch(css, /url\(\s*['"]?https?:/);
});
