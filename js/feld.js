// Korallenkette – Spielfeld-Ansicht: unbegrenztes Raster mit eigenem Verschieben und Zoomen.
// Kein Browser-Zoom (Gestensperre): Verschieben mit einem Finger/Maus, Zoom über Knöpfe, zwei Finger oder Mausrad.

import { steinElement } from './stein.js?v=2';
import { key } from './regeln.js?v=2';
import { t, steinName } from './i18n.js?v=2';

const S = 80;              // Weltpixel pro Feld
const Z_MIN = 0.35;
const Z_MAX = 1.4;
const SCHWELLE = 10;       // ab so vielen Pixeln Bewegung ist es Verschieben, kein Tippen

export class FeldAnsicht {
  /**
   * @param {HTMLElement} platz  sichtbarer Ausschnitt (.feld-platz)
   * @param {{ onFeld: (x:number, y:number) => void, onNeu: (x:number, y:number) => void }} cb
   */
  constructor(platz, cb) {
    this.platz = platz;
    this.welt = platz.querySelector('.feld-welt');
    this.cb = cb;
    this.z = 1;
    this.tx = 0;
    this.ty = 0;
    this.zeiger = new Map();   // aktive Finger/Maus: id → {x, y}
    this.bewegt = false;
    this.pinch = null;
    this.letzteBox = null;

    platz.addEventListener('pointerdown', (e) => this.runter(e));
    platz.addEventListener('pointermove', (e) => this.bewege(e));
    platz.addEventListener('pointerup', (e) => this.hoch(e));
    platz.addEventListener('pointercancel', (e) => this.hoch(e, true));
    platz.addEventListener('wheel', (e) => {
      e.preventDefault();
      const r = platz.getBoundingClientRect();
      this.zoomUm(e.deltaY < 0 ? 1.15 : 1 / 1.15, e.clientX - r.left, e.clientY - r.top);
    }, { passive: false });
    // Tippen auf ein Feld (Knöpfe): nur, wenn nicht gerade verschoben wurde
    this.welt.addEventListener('click', (e) => {
      if (this.bewegt) { e.preventDefault(); return; }
      const ziel = e.target.closest('[data-x]');
      if (!ziel) return;
      const x = Number(ziel.dataset.x);
      const y = Number(ziel.dataset.y);
      if (ziel.classList.contains('slot')) this.cb.onFeld(x, y);
      else if (ziel.classList.contains('neu')) this.cb.onNeu(x, y);
    });
    // Tastatur: neu gelegten Stein mit Enter/Leertaste zurücknehmen
    this.welt.addEventListener('keydown', (e) => {
      const ziel = e.target.closest('.stein.neu');
      if (!ziel || (e.key !== 'Enter' && e.key !== ' ')) return;
      e.preventDefault();
      this.cb.onNeu(Number(ziel.dataset.x), Number(ziel.dataset.y));
    });
    platz.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => {
      const r = platz.getBoundingClientRect();
      if (b.dataset.zoom === 'plus') this.zoomUm(1.25, r.width / 2, r.height / 2);
      if (b.dataset.zoom === 'minus') this.zoomUm(1 / 1.25, r.width / 2, r.height / 2);
      if (b.dataset.zoom === 'fit') this.einpassen();
    }));
    new ResizeObserver(() => this.einpassen()).observe(platz);
  }

  // --- Zeichnen ---

  /**
   * @param {Map} feld            liegende Steine
   * @param {{x,y,stein}[]} neu   im laufenden Zug gelegte Steine (noch zurücknehmbar)
   * @param {{x,y}[]} slots       freie Felder, die man antippen kann
   * @param {Set<string>} erlaubt Schlüssel "x,y" der Felder, auf die der gewählte Stein passt
   * @param {Set<string>} zuletzt Schlüssel der Steine aus dem letzten Computerzug
   * @param {{laenge, kette, felder}[]} zaehlen  Reihen, die beim Selbst-Rechnen markiert werden (mit Zahl am Ende)
   */
  zeichne(feld, neu = [], slots = [], erlaubt = new Set(), zuletzt = new Set(), zaehlen = []) {
    const teile = [];
    for (const [k, stein] of feld) {
      const [x, y] = k.split(',').map(Number);
      const el = steinElement(stein, steinName(stein));
      this.setze(el, x, y);
      if (zuletzt.has(k)) el.classList.add('zuletzt');
      teile.push(el);
    }
    for (const { x, y, stein } of neu) {
      const el = steinElement(stein, steinName(stein));
      el.classList.add('neu');
      el.setAttribute('role', 'button');
      el.tabIndex = 0;
      this.setze(el, x, y);
      teile.push(el);
    }
    for (const { x, y } of slots) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'slot';
      const passt = erlaubt.has(key(x, y));
      if (passt) b.classList.add('erlaubt');
      b.setAttribute('aria-label', t(passt ? 'feld.passt' : 'feld.frei'));
      this.setze(b, x, y);
      teile.push(b);
    }
    // Selbst-Rechnen: gezählte Reihen markieren, am Ende jeder Reihe ihre Länge
    const gezaehlt = new Set(zaehlen.flatMap((r) => r.felder));
    for (const el of teile) {
      if (el.classList.contains('stein') && gezaehlt.has(key(Number(el.dataset.x), Number(el.dataset.y)))) el.classList.add('gezaehlt');
    }
    for (const r of zaehlen) {
      const [x, y] = r.felder[r.felder.length - 1].split(',').map(Number);
      const waagerecht = r.felder[1].split(',')[1] === r.felder[0].split(',')[1];
      const m = document.createElement('span');
      m.className = 'zaehl-marke';
      m.textContent = r.kette ? `${r.laenge} + 5` : String(r.laenge);
      m.style.left = `${waagerecht ? x * S + S - 6 : x * S + S / 2}px`;
      m.style.top = `${waagerecht ? y * S + S / 2 : y * S + S - 6}px`;
      teile.push(m);
    }
    this.welt.replaceChildren(...teile);

    // Ausschnitt: alles Sichtbare umschließen
    const punkte = [...feld.keys(), ...neu.map((z) => key(z.x, z.y)), ...slots.map((s) => key(s.x, s.y))]
      .map((k) => k.split(',').map(Number));
    if (punkte.length === 0) punkte.push([0, 0]);
    const xs = punkte.map((p) => p[0]);
    const ys = punkte.map((p) => p[1]);
    this.letzteBox = { x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) };
  }

  setze(el, x, y) {
    el.dataset.x = String(x);
    el.dataset.y = String(y);
    el.style.left = `${x * S + 3}px`;
    el.style.top = `${y * S + 3}px`;
    el.style.setProperty('--stein', `${S - 6}px`);
  }

  // --- Ansicht ---

  /** Ganzes Feld in den Ausschnitt einpassen (nach jedem Zug und per Knopf). */
  einpassen() {
    const b = this.letzteBox;
    if (!b) return;
    const r = this.platz.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) return;
    const rand = 24;
    const breite = (b.x1 - b.x0 + 1) * S;
    const hoehe = (b.y1 - b.y0 + 1) * S;
    this.z = Math.min(Z_MAX, Math.max(Z_MIN, Math.min((r.width - 2 * rand) / breite, (r.height - 2 * rand) / hoehe)));
    this.tx = (r.width - breite * this.z) / 2 - b.x0 * S * this.z;
    this.ty = (r.height - hoehe * this.z) / 2 - b.y0 * S * this.z;
    this.anwenden();
  }

  zoomUm(faktor, px, py) {
    const neuZ = Math.min(Z_MAX, Math.max(Z_MIN, this.z * faktor));
    const f = neuZ / this.z;
    this.tx = px - (px - this.tx) * f;
    this.ty = py - (py - this.ty) * f;
    this.z = neuZ;
    this.anwenden();
  }

  anwenden() {
    this.welt.style.transform = `translate(${this.tx}px, ${this.ty}px) scale(${this.z})`;
  }

  // --- Finger und Maus ---

  runter(e) {
    if (e.target.closest('.zoom-knoepfe')) return;
    this.zeiger.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (this.zeiger.size === 1) {
      this.bewegt = false;
      this.start = { x: e.clientX, y: e.clientY, tx: this.tx, ty: this.ty };
    } else if (this.zeiger.size === 2) {
      const [a, b] = [...this.zeiger.values()];
      this.pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), z: this.z };
      this.bewegt = true;
    }
  }

  bewege(e) {
    if (!this.zeiger.has(e.pointerId)) return;
    this.zeiger.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (this.zeiger.size === 2 && this.pinch) {
      const [a, b] = [...this.zeiger.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      const r = this.platz.getBoundingClientRect();
      this.zoomUm((this.pinch.z * d / this.pinch.d) / this.z, (a.x + b.x) / 2 - r.left, (a.y + b.y) / 2 - r.top);
      return;
    }
    if (this.zeiger.size !== 1 || !this.start) return;
    const dx = e.clientX - this.start.x;
    const dy = e.clientY - this.start.y;
    if (!this.bewegt && Math.hypot(dx, dy) < SCHWELLE) return;
    if (!this.bewegt) {
      this.bewegt = true;
      this.platz.setPointerCapture?.(e.pointerId);
    }
    this.tx = this.start.tx + dx;
    this.ty = this.start.ty + dy;
    this.anwenden();
  }

  hoch(e) {
    this.zeiger.delete(e.pointerId);
    if (this.zeiger.size < 2) this.pinch = null;
    if (this.zeiger.size === 1) {
      // nach dem Zoomen mit zwei Fingern mit dem übrigen Finger weiterschieben
      const [rest] = [...this.zeiger.values()];
      this.start = { x: rest.x, y: rest.y, tx: this.tx, ty: this.ty };
    }
    // „bewegt“ bleibt bis zum nächsten pointerdown stehen, damit der folgende click ignoriert wird
  }
}
