// Korallenkette – Spielbildschirm: ein Kind (Spieler 0) gegen den Computer (Spieler 1).
// Zustand nur im Speicher. Logik steckt in regeln.js / partie.js / ki.js, hier nur Bedienung und Anzeige.

import { t, steinName, gross } from './i18n.js?v=3';
import { key, pruefeZug, erlaubteFelder, randfelder } from './regeln.js?v=3';
import { neuePartie, legen, tauschen, aussetzen, moeglich, sieger } from './partie.js?v=3';
import { entscheide, fuehreAus } from './ki.js?v=3';
import { steinElement } from './stein.js?v=3';
import { FeldAnsicht } from './feld.js?v=3';

const KIND = 0;
const COMPUTER = 1;
const DENKZEIT = 900;      // ms, damit man sieht, dass der Computer dran ist
const MASKOTTCHEN = {
  winkt: 'img/maskottchen-winkt.webp',
  jubelt: 'img/maskottchen-jubelt.webp',
  denkt: 'img/maskottchen-denkt.webp',
};

/** „3 + 5 + 5 (Bonus) = 13“ aus dem Ergebnis von legen() */
export function rechnung(ergebnis) {
  const teile = [];
  for (const r of ergebnis.reihen) {
    teile.push(String(r.laenge));
    if (r.kette) teile.push(`5 ${t('rechnung.bonus')}`);
  }
  if (teile.length === 0) teile.push('1');
  if (ergebnis.bonusEnde) teile.push(`${ergebnis.bonusEnde} ${t('rechnung.schluss')}`);
  const summe = ergebnis.punkte + (ergebnis.bonusEnde || 0);
  return teile.length === 1 ? String(summe) : `${teile.join(' + ')} = ${summe}`;
}

export class Spiel {
  constructor(screen, { onEnde }) {
    this.el = screen;
    this.onEnde = onEnde;
    this.handEl = screen.querySelector('.hand');
    this.feld = new FeldAnsicht(screen.querySelector('.feld-platz'), {
      onFeld: (x, y) => this.tippeFeld(x, y),
      onNeu: (x, y) => this.nimmZurueck(x, y),
    });
    this.knopf = (a) => screen.querySelector(`[data-action="${a}"]`);
    this.knopf('fertig').addEventListener('click', () => this.fertig());
    this.knopf('zurueck').addEventListener('click', () => this.allesZurueck());
    this.knopf('tauschen').addEventListener('click', () => this.tauschModus(true));
    this.knopf('abbrechen').addEventListener('click', () => this.tauschModus(false));
    this.knopf('tauschenOk').addEventListener('click', () => this.tauscheJetzt());
    this.knopf('aussetzen').addEventListener('click', () => this.setzeAus());
    this.handEl.addEventListener('click', (e) => {
      const b = e.target.closest('[data-id]');
      if (b) this.tippeHand(Number(b.dataset.id));
    });
    // Zahlenfeld für „Ich rechne selbst“
    this.rechnenEl = screen.querySelector('.rechnen');
    this.rechnenEl.addEventListener('click', (e) => {
      const b = e.target.closest('[data-ziffer]');
      if (b) this.ziffer(b.dataset.ziffer);
    });
    this.knopf('rechnenOk').addEventListener('click', () => this.rechnenPruefen());
  }

  start(stufe = 'einsteiger', { selbstRechnen = false } = {}) {
    this.stufe = stufe;
    this.selbstRechnen = selbstRechnen;
    this.rechnen = null;        // beim Selbst-Rechnen: { r, eingabe, versuche, zeigen }
    this.runde = (this.runde || 0) + 1;   // Antworten des Workers aus einer alten Partie verwerfen
    this.p = neuePartie({ spieler: 2 });
    this.auswahl = null;        // id des gewählten Handsteins
    this.neu = [];              // im laufenden Zug gelegt: [{x, y, stein}]
    this.tauschen = false;
    this.tauschAuswahl = new Set();
    this.computerDran = false;
    this.zuletzt = new Set();   // Felder des letzten Computerzugs
    this.rechnungText = null;   // () => Text der letzten Rechnung
    this.hinweis = null;        // () => Text (Begründung), überschreibt den Status einmal
    this.maskottchen = 'winkt';
    clearTimeout(this.timer);
    this.zeichne();
    this.feld.einpassen();
  }

  /** Läuft gerade eine Partie, in der schon etwas passiert ist? (für die Rückfrage) */
  laeuft() {
    return this.p && !this.p.vorbei && (this.p.feld.size > 0 || this.neu.length > 0);
  }

  // --- Anzeige ---

  hand() {
    const weg = new Set(this.neu.map((z) => z.stein.id));
    return this.p.haende[KIND].filter((s) => !weg.has(s.id));
  }

  zeichne() {
    const p = this.p;
    const meinZug = p.amZug === KIND && !p.vorbei && !this.computerDran;

    // Punkte, Beutel, Computerhand
    this.el.querySelector('.punkte-du .punkte-zahl').textContent = String(p.punkte[KIND]);
    this.el.querySelector('.punkte-computer .punkte-zahl').textContent = String(p.punkte[COMPUTER]);
    this.el.querySelector('.punkte-du').classList.toggle('dran', meinZug);
    this.el.querySelector('.punkte-computer').classList.toggle('dran', this.computerDran);
    this.el.querySelector('.beutel').textContent = t('beutel', { n: p.beutel.length });
    this.el.querySelector('.punkte-stufe').textContent = `(${t(`stufe.${this.stufe}`)})`;
    const ch = this.el.querySelector('.computer-hand');
    ch.replaceChildren(...p.haende[COMPUTER].map(() => {
      const r = document.createElement('span');
      r.className = 'stein-rueckseite';
      return r;
    }));

    // Hand
    this.handEl.replaceChildren(...this.hand().map((s) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'hand-stein';
      b.dataset.id = String(s.id);
      b.setAttribute('aria-label', gross(steinName(s)));
      b.disabled = !meinZug;
      if (this.auswahl === s.id) b.classList.add('gewaehlt');
      if (this.tauschAuswahl.has(s.id)) b.classList.add('zum-tauschen');
      b.setAttribute('aria-pressed', String(this.auswahl === s.id || this.tauschAuswahl.has(s.id)));
      b.append(steinElement(s));
      return b;
    }));

    // Feld: freie Felder und erlaubte Felder für den gewählten Stein
    const mitNeu = new Map(p.feld);
    for (const z of this.neu) mitNeu.set(key(z.x, z.y), z.stein);
    const slots = meinZug && !this.tauschen ? randfelder(mitNeu) : [];
    let erlaubt = new Set();
    const gewaehlt = this.gewaehlterStein();
    if (meinZug && gewaehlt) {
      erlaubt = new Set(erlaubteFelder(p.feld, this.neu, gewaehlt, p.n).map(({ x, y }) => key(x, y)));
    }
    this.erlaubtAnzahl = erlaubt.size;
    const zaehlen = this.rechnen && this.rechnen.zeigen ? this.rechnen.r.reihen : [];
    this.feld.zeichne(p.feld, this.neu, this.rechnen ? [] : slots, erlaubt, this.zuletzt, zaehlen);

    // Zahlenfeld statt Hand, solange das Kind rechnet
    const rechnet = meinZug && !!this.rechnen;
    this.rechnenEl.hidden = !rechnet;
    this.handEl.hidden = rechnet;
    if (rechnet) this.rechnenEl.querySelector('.rechnen-anzeige').textContent = this.rechnen.eingabe || '?';

    // Knöpfe
    const m = moeglich(p);
    const zeigen = (a, an) => { this.knopf(a).hidden = !an; };
    zeigen('fertig', meinZug && !this.tauschen && this.neu.length > 0 && !rechnet);
    zeigen('zurueck', meinZug && !this.tauschen && this.neu.length > 0);
    zeigen('tauschen', meinZug && !this.tauschen && this.neu.length === 0 && m.tauschen);
    zeigen('tauschenOk', meinZug && this.tauschen);
    zeigen('abbrechen', meinZug && this.tauschen);
    zeigen('aussetzen', meinZug && m.aussetzen);
    this.knopf('tauschenOk').disabled = this.tauschAuswahl.size === 0;

    // Meldung: Rechnung + Status
    this.el.querySelector('.meldung-rechnung').textContent = this.rechnungText ? this.rechnungText() : '';
    this.el.querySelector('.meldung-status').textContent = this.statusText(meinZug, m);
    this.el.querySelector('.meldung-maskottchen').src = MASKOTTCHEN[this.maskottchen];
  }

  statusText(meinZug, m) {
    if (this.hinweis) return this.hinweis();
    if (this.computerDran) return t('status.computer');
    if (!meinZug) return '';
    if (this.tauschen) return t('status.tauschen');
    if (this.rechnen) return t('rechnen.status');
    if (this.neu.length > 0) return t('status.weiter');
    if (!m.legen) return m.tauschen ? t('status.mussTauschen') : t('status.mussAussetzen');
    if (this.auswahl !== null) return this.erlaubtAnzahl > 0 ? t('status.feld') : t('status.keinFeld');
    return t('status.waehle');
  }

  gewaehlterStein() {
    return this.p.haende[KIND].find((s) => s.id === this.auswahl) || null;
  }

  // --- Eingaben des Kindes ---

  tippeHand(id) {
    this.hinweis = null;
    if (this.tauschen) {
      if (this.tauschAuswahl.has(id)) this.tauschAuswahl.delete(id);
      else if (this.tauschAuswahl.size < this.p.beutel.length) this.tauschAuswahl.add(id);
    } else {
      this.auswahl = this.auswahl === id ? null : id;
      this.maskottchen = 'winkt';
    }
    this.zeichne();
  }

  tippeFeld(x, y) {
    const stein = this.gewaehlterStein();
    if (!stein) {
      this.hinweis = () => t('status.waehle');
      this.zeichne();
      return;
    }
    const versuch = [...this.neu, { x, y, stein }];
    const r = pruefeZug(this.p.feld, versuch, this.p.n);
    if (!r.ok) {
      this.hinweis = () => begruendung(r);
      this.maskottchen = 'denkt';
      this.zeichne();
      return;
    }
    this.neu = versuch;
    this.auswahl = null;
    this.hinweis = null;
    this.maskottchen = 'winkt';
    // Nächsten Stein gleich vorwählen? Nein: Das Kind entscheidet selbst.
    this.zeichne();
  }

  nimmZurueck(x, y) {
    // Einzelnen Stein zurück in die Hand. Danach muss der Rest noch ein gültiger Zug sein, sonst alle zurück.
    this.rechnen = null;
    const rest = this.neu.filter((z) => !(z.x === x && z.y === y));
    this.neu = rest.length === 0 || pruefeZug(this.p.feld, rest, this.p.n).ok ? rest : [];
    this.hinweis = null;
    this.zeichne();
  }

  allesZurueck() {
    this.rechnen = null;
    this.neu = [];
    this.auswahl = null;
    this.hinweis = null;
    this.zeichne();
  }

  fertig() {
    if (!this.p || !this.neu || this.neu.length === 0) return;
    if (this.selbstRechnen && !this.rechnen) {
      // Erst rechnet das Kind, dann wird gelegt
      const r = pruefeZug(this.p.feld, this.neu, this.p.n);
      if (r.ok) {
        this.rechnen = { r, eingabe: '', versuche: 0, zeigen: false };
        this.hinweis = null;
        this.maskottchen = 'denkt';
        this.zeichne();
        return;
      }
    }
    this.legeJetzt((text) => t('rechnung.du', { rechnung: text }));
  }

  /** Zug wirklich legen; `beschriftung` macht aus der Rechnung den angezeigten Satz. */
  legeJetzt(beschriftung, maskottchen) {
    const zug = this.neu.map((z) => ({ x: z.x, y: z.y, steinId: z.stein.id }));
    const r = legen(this.p, zug);
    if (!r.ok) { // sollte nicht vorkommen, weil jeder Zwischenstand geprüft ist
      this.rechnen = null;
      this.hinweis = () => begruendung(r);
      this.zeichne();
      return;
    }
    this.rechnen = null;
    this.neu = [];
    this.auswahl = null;
    this.zuletzt = new Set();
    this.rechnungText = () => beschriftung(rechnung(r)) + (r.reihen.some((x) => x.kette) ? ` – ${t('rechnung.kette')}` : '');
    this.maskottchen = maskottchen || (r.reihen.some((x) => x.kette) || r.punkte >= 10 ? 'jubelt' : 'winkt');
    this.nachZug();
  }

  // --- Ich rechne selbst ---

  ziffer(z) {
    if (!this.rechnen) return;
    const e = this.rechnen.eingabe;
    if (z === 'weg') this.rechnen.eingabe = e.slice(0, -1);
    else if (e.length < 2) this.rechnen.eingabe = e === '0' ? z : e + z;
    this.zeichne();
  }

  rechnenPruefen() {
    const rc = this.rechnen;
    if (!rc || rc.eingabe === '') return;
    if (Number(rc.eingabe) === rc.r.punkte) {
      this.legeJetzt((text) => t('rechnen.richtig', { rechnung: text }), 'jubelt');
      return;
    }
    rc.versuche++;
    if (rc.versuche === 1) {
      // Erster Fehler: Reihen auf dem Feld markieren, nochmal versuchen
      rc.zeigen = true;
      rc.eingabe = '';
      this.hinweis = () => t(rc.r.reihen.length ? 'rechnen.fast' : 'rechnen.fastErster');
      this.maskottchen = 'denkt';
      this.zeichne();
      return;
    }
    // Zweiter Fehler: Lösung zeigen und weiter (Punkte gibt es trotzdem)
    this.hinweis = null;
    this.legeJetzt((text) => t('rechnen.loesung', { rechnung: text }), 'winkt');
  }

  tauschModus(an) {
    this.tauschen = an;
    this.tauschAuswahl = new Set();
    this.auswahl = null;
    this.hinweis = null;
    this.zeichne();
  }

  tauscheJetzt() {
    const n = this.tauschAuswahl.size;
    const r = tauschen(this.p, [...this.tauschAuswahl]);
    this.tauschen = false;
    this.tauschAuswahl = new Set();
    if (!r.ok) { this.zeichne(); return; }
    this.rechnungText = () => t('info.duTauschst', { n });
    this.zuletzt = new Set();
    this.nachZug();
  }

  setzeAus() {
    const r = aussetzen(this.p);
    if (!r.ok) { this.zeichne(); return; }
    this.rechnungText = () => t('info.duSetztAus');
    this.nachZug();
  }

  // --- Ablauf ---

  nachZug() {
    this.hinweis = null;
    this.zeichne();
    this.feld.einpassen();
    if (this.p.vorbei) { this.ende(); return; }
    if (this.p.amZug === COMPUTER) this.computerZug();
  }

  computerZug() {
    this.computerDran = true;
    this.zeichne();
    const runde = this.runde;
    const id = (this.anfrage = (this.anfrage || 0) + 1);
    const beginn = Date.now();
    const fertig = (entscheidung) => {
      if (runde !== this.runde || id !== this.anfrage) return;   // inzwischen neue Partie
      // Mindestens DENKZEIT anzeigen, damit das Kind sieht, dass der Computer dran ist
      this.timer = setTimeout(() => this.computerHandelt(entscheidung), Math.max(0, DENKZEIT - (Date.now() - beginn)));
    };
    const p = this.p;
    const nachricht = { id, feld: [...p.feld], hand: p.haende[COMPUTER], beutelAnzahl: p.beutel.length, stufe: this.stufe };
    const w = this.worker();
    if (w) {
      this.wartet = fertig;
      w.postMessage(nachricht);
    } else {
      // Notlösung ohne Worker: im Hauptthread rechnen (kurz einfrierend, aber spielbar)
      setTimeout(() => fertig(entscheide(p.feld, nachricht.hand, nachricht.beutelAnzahl, this.stufe)), 30);
    }
  }

  worker() {
    if (this.w !== undefined) return this.w;
    try {
      this.w = new Worker(new URL('./computer-worker.js?v=3', import.meta.url), { type: 'module' });
      this.w.onmessage = (e) => {
        const d = e.data;
        const p = this.p;
        if (d.fehler || !this.wartet) {
          console.error('[computer]', d.fehler);
          if (this.wartet) this.wartet(entscheide(p.feld, p.haende[COMPUTER], p.beutel.length, this.stufe));
          return;
        }
        if (d.id === this.anfrage) this.wartet(d.entscheidung);
      };
      this.w.onerror = (e) => {
        console.error('[computer] Worker-Fehler', e.message);
        this.w = null;
        const p = this.p;
        if (this.computerDran && this.wartet) this.wartet(entscheide(p.feld, p.haende[COMPUTER], p.beutel.length, this.stufe));
      };
    } catch (err) {
      console.error('[computer] Worker nicht verfügbar', err);
      this.w = null;
    }
    return this.w;
  }

  computerHandelt(entscheidung) {
    const z = fuehreAus(this.p, entscheidung);
    this.computerDran = false;
    if (!z.ergebnis.ok) {   // sollte nie passieren; sicherheitshalber gierig im Hauptthread
      console.error('[computer] ungültig', z.ergebnis.grund);
      const p = this.p;
      this.computerHandelt(entscheide(p.feld, p.haende[COMPUTER], p.beutel.length, 'gierig'));
      return;
    }
    if (z.art === 'legen') {
      this.zuletzt = new Set(z.zug.map((s) => key(s.x, s.y)));
      const r = z.ergebnis;
      this.rechnungText = () => t('rechnung.computer', { rechnung: rechnung(r) }) + (r.reihen.some((x) => x.kette) ? ` – ${t('rechnung.kette')}` : '');
    } else if (z.art === 'tauschen') {
      const n = this.p.letzterZug.anzahl;
      this.rechnungText = () => t('info.computerTauscht', { n });
    } else {
      this.rechnungText = () => t('info.computerSetztAus');
    }
    this.maskottchen = 'winkt';
    this.nachZug();
  }

  ende() {
    const p = this.p;
    const s = sieger(p);
    const werte = { du: p.punkte[KIND], computer: p.punkte[COMPUTER] };
    const text = s.length > 1 ? t('ende.gleich', werte) : s[0] === KIND ? t('ende.du', werte) : t('ende.computer', werte);
    let grund = '';
    if (p.endeGrund === 'ausgespielt') grund = t(p.letzterZug.wer === KIND ? 'ende.ausgespielt.du' : 'ende.ausgespielt.computer');
    if (p.endeGrund === 'blockiert') grund = t('ende.blockiert');
    this.onEnde({ text, grund, gewonnen: s.includes(KIND) });
  }

  /** Nach dem Sprachwechsel alle Texte neu */
  sprache() {
    if (this.p) this.zeichne();
  }
}

/** Freundliche Begründung für einen ungültigen Zug */
export function begruendung(r) {
  if (r.grund === 'doppelt') return t('grund.doppelt', { stein: steinName(r.stein) });
  if (r.grund === 'gemischt' && r.paar) return t('grund.gemischt', { a: gross(steinName(r.paar[0])), b: steinName(r.paar[1]) });
  const k = `grund.${r.grund}`;
  return t(k);
}
