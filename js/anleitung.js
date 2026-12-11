// Korallenkette – Anleitung „So geht’s“: kurze Schritte mit Beispielreihen aus echten Steinen und dem Maskottchen.
import { t, steinName, gross } from './i18n.js?v=3';
import { steinElement } from './stein.js?v=3';
import { pruefeZug } from './regeln.js?v=3';
import { rechnung } from './spiel.js?v=3';

// Tiere: 0 Krabbe, 1 Schildkröte, 2 Krake, 3 Seepferdchen, 4 Wal · Farben: 0 rot, 1 gelb, 2 grün, 3 blau, 4 rosa
export const SCHRITTE = [
  { text: 'anleitung.1', bild: 'winkt', beispiele: [{ steine: [[0, 0], [1, 0], [2, 0]], passt: true }] },
  { text: 'anleitung.2', bild: 'winkt', beispiele: [{ steine: [[2, 0], [2, 1], [2, 3]], passt: true }] },
  {
    text: 'anleitung.3',
    bild: 'denkt',
    beispiele: [{ steine: [[0, 0], [0, 0]], passt: false }, { steine: [[0, 0], [1, 3]], passt: false }],
  },
  { text: 'anleitung.4', bild: 'winkt', beispiele: [{ steine: [[3, 1], [3, 2], [3, 4]], passt: true, punkte: true }] },
  {
    text: 'anleitung.5',
    bild: 'jubelt',
    beispiele: [{ steine: [[0, 3], [1, 3], [2, 3], [3, 3], [4, 3]], passt: true, punkte: true }],
  },
  { text: 'anleitung.6', bild: 'winkt', beispiele: [] },
];

/** Rechnung für eine Beispielreihe, genau wie im Spiel (Reihe als erster Zug auf leerem Feld) */
export function beispielRechnung(steine) {
  return rechnung(pruefeZug(new Map(), steine.map((stein, i) => ({ x: i, y: 0, stein }))));
}

export class Anleitung {
  constructor(screen, { onFertig }) {
    this.el = screen;
    this.onFertig = onFertig;
    this.i = 0;
    screen.querySelector('[data-action="anleitungZurueck"]').addEventListener('click', () => this.geh(-1));
    screen.querySelector('[data-action="anleitungWeiter"]').addEventListener('click', () => this.geh(1));
    screen.querySelector('[data-action="anleitungFertig"]').addEventListener('click', () => this.onFertig());
  }

  start() {
    this.i = 0;
    this.zeichne();
  }

  geh(d) {
    this.i = Math.max(0, Math.min(SCHRITTE.length - 1, this.i + d));
    this.zeichne();
  }

  zeichne() {
    const s = SCHRITTE[this.i];
    const letzter = this.i === SCHRITTE.length - 1;
    this.el.querySelector('.anleitung-schritt').textContent = t('anleitung.schritt', { n: this.i + 1, m: SCHRITTE.length });
    this.el.querySelector('.anleitung-text').textContent = t(s.text);
    this.el.querySelector('.anleitung-maskottchen').src = `img/maskottchen-${s.bild}.webp`;
    this.el.querySelector('.anleitung-beispiele').replaceChildren(...s.beispiele.map((b) => {
      const zeile = document.createElement('div');
      zeile.className = `beispiel ${b.passt ? 'passt' : 'passt-nicht'}`;
      const reihe = document.createElement('div');
      reihe.className = 'beispiel-reihe';
      const steine = b.steine.map(([tier, farbe]) => ({ tier, farbe }));
      reihe.setAttribute('role', 'img');
      reihe.setAttribute('aria-label', steine.map((st) => gross(steinName(st))).join(', '));
      reihe.append(...steine.map((st) => steinElement(st)));
      const urteil = document.createElement('p');
      urteil.className = 'beispiel-urteil';
      urteil.textContent = t(b.passt ? 'anleitung.passt' : 'anleitung.passtNicht')
        + (b.punkte ? ` · ${t('anleitung.punkte', { rechnung: beispielRechnung(steine) })}` : '');
      zeile.append(reihe, urteil);
      return zeile;
    }));
    this.el.querySelector('[data-action="anleitungZurueck"]').disabled = this.i === 0;
    this.el.querySelector('[data-action="anleitungWeiter"]').hidden = letzter;
    this.el.querySelector('[data-action="anleitungFertig"]').hidden = !letzter;
  }

  sprache() {
    if (!this.el.hidden) this.zeichne();
  }
}
