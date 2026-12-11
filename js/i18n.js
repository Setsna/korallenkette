// Alle Texte der App, Deutsch und Englisch (britisch).
// Vorlage: docs/TEXTE-DE-EN.md – Änderungen zuerst dort, dann hier.
// Sprache wird NICHT gespeichert. Start: Deutsch, optional ?lang=en.

const TEXTS = {
  de: {
    'app.name': 'Korallenkette',
    'app.tagline': 'Lege Reihen aus Meerestieren und schließe Korallenketten!',
    'btn.lang': 'English',
    'btn.lang.aria': 'Switch to English',
    'btn.home': 'Start',
    'link.lernlagune': 'Zur Lernlagune',

    'start.regel': 'In einer Reihe haben alle Tiere dieselbe Farbe oder sind dasselbe Tier. Kein Stein darf doppelt sein.',
    'start.los': 'Gegen den Computer spielen:',
    'stufe.einsteiger': 'Einsteiger',
    'stufe.einsteiger.sub': 'Zum Kennenlernen',
    'stufe.fortgeschritten': 'Fortgeschritten',
    'stufe.fortgeschritten.sub': 'Für Profis',

    'spieler.du': 'Du',
    'spieler.computer': 'Computer',
    'beutel': 'Im Beutel: {n}',
    'hand.label': 'Deine Steine',
    'hand.computer': 'Steine des Computers',
    'feld.label': 'Spielfeld',
    'feld.frei': 'Freies Feld',
    'zoom.plus': 'Spielfeld größer',
    'zoom.minus': 'Spielfeld kleiner',
    'zoom.fit': 'Ganzes Spielfeld zeigen',

    'btn.fertig': 'Zug fertig',
    'btn.zurueck': 'Zurücknehmen',
    'btn.tauschen': 'Tauschen',
    'btn.tauschenOk': 'Steine tauschen',
    'btn.abbrechen': 'Abbrechen',
    'btn.aussetzen': 'Aussetzen',
    'btn.neu': 'Neues Spiel',
    'btn.nochmal': 'Nochmal spielen',
    'btn.zumStart': 'Zum Start',

    'status.waehle': 'Tippe einen Stein in deiner Hand an.',
    'status.feld': 'Tippe ein leuchtendes Feld an.',
    'status.weiter': 'Leg noch einen Stein in dieselbe Reihe – oder tippe auf „Zug fertig“.',
    'status.tauschen': 'Tippe die Steine an, die du tauschen willst.',
    'status.computer': 'Der Computer überlegt …',
    'status.mussTauschen': 'Kein Stein passt. Tausche Steine!',
    'status.mussAussetzen': 'Kein Stein passt, und der Beutel ist leer. Du setzt aus.',
    'status.keinFeld': 'Dieser Stein passt gerade nirgends. Nimm einen anderen.',

    'rechnung.du': 'Deine Punkte: {rechnung}',
    'rechnung.computer': 'Computer: {rechnung}',
    'rechnung.kette': 'Korallenkette! +5',
    'rechnung.bonus': '(Bonus)',
    'rechnung.schluss': '(Schlussbonus)',
    'info.computerTauscht': 'Der Computer tauscht {n} Steine.',
    'info.computerSetztAus': 'Der Computer setzt aus.',
    'info.duTauschst': 'Du hast {n} Steine getauscht.',
    'info.duSetztAus': 'Du setzt aus.',

    'grund.doppelt': 'In dieser Reihe ist schon {stein}.',
    'grund.gemischt': '{a} und {b} haben weder dieselbe Farbe noch dasselbe Tier.',
    'grund.keineLinie': 'Alle Steine eines Zugs müssen in einer Reihe liegen.',
    'grund.luecke': 'In der Reihe darf keine Lücke sein.',
    'grund.nichtAngelegt': 'Der Stein muss an einen anderen Stein grenzen.',
    'grund.besetzt': 'Hier liegt schon ein Stein.',

    'ende.titel': 'Die Partie ist vorbei!',
    'ende.du': 'Du gewinnst mit {du} zu {computer} Punkten!',
    'ende.computer': 'Der Computer gewinnt mit {computer} zu {du} Punkten.',
    'ende.gleich': 'Unentschieden: {du} zu {computer} Punkten!',
    'ende.ausgespielt.du': 'Du hast als Erstes alle Steine gelegt: +5 Punkte.',
    'ende.ausgespielt.computer': 'Der Computer hat als Erstes alle Steine gelegt: +5 Punkte.',
    'ende.blockiert': 'Kein Stein passt mehr irgendwo.',

    'confirm.neu': 'Neues Spiel starten? Die laufende Partie ist dann weg.',
    'confirm.start': 'Zurück zum Start? Die laufende Partie ist dann weg.',
    'confirm.yes': 'Ja',
    'confirm.no': 'Nein',

    'farbe.rot': 'rote',
    'farbe.gelb': 'gelbe',
    'farbe.gruen': 'grüne',
    'farbe.blau': 'blaue',
    'farbe.rosa': 'rosa',
    'stein.krabbe': 'die {farbe} Krabbe',
    'stein.schildkroete': 'die {farbe} Schildkröte',
    'stein.krake': 'der {farbe} Krake',
    'stein.seepferdchen': 'das {farbe} Seepferdchen',
    'stein.wal': 'der {farbe} Wal',
  },
  en: {
    'app.name': 'Korallenkette',
    'app.tagline': 'Build rows of sea creatures and complete coral chains!',
    'btn.lang': 'Deutsch',
    'btn.lang.aria': 'Auf Deutsch umschalten',
    'btn.home': 'Start',
    'link.lernlagune': 'To Lernlagune',

    'start.regel': 'In a row, all animals have the same colour or are the same animal. No tile may appear twice.',
    'start.los': 'Play against the computer:',
    'stufe.einsteiger': 'Beginner',
    'stufe.einsteiger.sub': 'To get started',
    'stufe.fortgeschritten': 'Advanced',
    'stufe.fortgeschritten.sub': 'For experts',

    'spieler.du': 'You',
    'spieler.computer': 'Computer',
    'beutel': 'In the bag: {n}',
    'hand.label': 'Your tiles',
    'hand.computer': 'Computer’s tiles',
    'feld.label': 'Board',
    'feld.frei': 'Empty space',
    'zoom.plus': 'Zoom in',
    'zoom.minus': 'Zoom out',
    'zoom.fit': 'Show the whole board',

    'btn.fertig': 'Done',
    'btn.zurueck': 'Take back',
    'btn.tauschen': 'Swap',
    'btn.tauschenOk': 'Swap tiles',
    'btn.abbrechen': 'Cancel',
    'btn.aussetzen': 'Skip turn',
    'btn.neu': 'New game',
    'btn.nochmal': 'Play again',
    'btn.zumStart': 'Back to start',

    'status.waehle': 'Tap a tile in your hand.',
    'status.feld': 'Tap a glowing space.',
    'status.weiter': 'Add another tile to the same row – or tap “Done”.',
    'status.tauschen': 'Tap the tiles you want to swap.',
    'status.computer': 'The computer is thinking …',
    'status.mussTauschen': 'No tile fits. Swap some tiles!',
    'status.mussAussetzen': 'No tile fits and the bag is empty. You skip this turn.',
    'status.keinFeld': 'This tile does not fit anywhere right now. Pick another one.',

    'rechnung.du': 'Your points: {rechnung}',
    'rechnung.computer': 'Computer: {rechnung}',
    'rechnung.kette': 'Coral chain! +5',
    'rechnung.bonus': '(bonus)',
    'rechnung.schluss': '(final bonus)',
    'info.computerTauscht': 'The computer swaps {n} tiles.',
    'info.computerSetztAus': 'The computer skips its turn.',
    'info.duTauschst': 'You swapped {n} tiles.',
    'info.duSetztAus': 'You skip this turn.',

    'grund.doppelt': 'This row already has {stein}.',
    'grund.gemischt': '{a} and {b} share neither colour nor animal.',
    'grund.keineLinie': 'All tiles in one turn must be in the same row.',
    'grund.luecke': 'There must be no gap in the row.',
    'grund.nichtAngelegt': 'The tile must touch another tile.',
    'grund.besetzt': 'There is already a tile here.',

    'ende.titel': 'The game is over!',
    'ende.du': 'You win, {du} to {computer} points!',
    'ende.computer': 'The computer wins, {computer} to {du} points.',
    'ende.gleich': 'It’s a draw: {du} to {computer} points!',
    'ende.ausgespielt.du': 'You were the first to place all your tiles: +5 points.',
    'ende.ausgespielt.computer': 'The computer was the first to place all its tiles: +5 points.',
    'ende.blockiert': 'No tile fits anywhere any more.',

    'confirm.neu': 'Start a new game? The current game will be lost.',
    'confirm.start': 'Back to the start? The current game will be lost.',
    'confirm.yes': 'Yes',
    'confirm.no': 'No',

    'farbe.rot': 'red',
    'farbe.gelb': 'yellow',
    'farbe.gruen': 'green',
    'farbe.blau': 'blue',
    'farbe.rosa': 'pink',
    'stein.krabbe': 'the {farbe} crab',
    'stein.schildkroete': 'the {farbe} turtle',
    'stein.krake': 'the {farbe} octopus',
    'stein.seepferdchen': 'the {farbe} seahorse',
    'stein.wal': 'the {farbe} whale',
  },
};

const TIER_NAMEN = ['krabbe', 'schildkroete', 'krake', 'seepferdchen', 'wal'];
const FARB_NAMEN = ['rot', 'gelb', 'gruen', 'blau', 'rosa'];

/** „die rote Krabbe“ / „the red crab“ */
export function steinName(stein) {
  return t(`stein.${TIER_NAMEN[stein.tier]}`, { farbe: t(`farbe.${FARB_NAMEN[stein.farbe]}`) });
}

/** Erster Buchstabe groß (Satzanfang) */
export const gross = (s) => s.charAt(0).toUpperCase() + s.slice(1);

let lang = 'de';
const listeners = new Set();

export function initLang() {
  const p = new URLSearchParams(location.search).get('lang');
  if (p === 'en' || p === 'de') lang = p;
  document.documentElement.lang = lang;
}

export function getLang() { return lang; }

export function setLang(next) {
  if (next !== 'de' && next !== 'en') return;
  lang = next;
  document.documentElement.lang = lang;
  applyStatic();
  listeners.forEach((fn) => fn(lang));
}

export function toggleLang() { setLang(lang === 'de' ? 'en' : 'de'); }

export function onLangChange(fn) { listeners.add(fn); }

/** Text holen; {platzhalter} werden ersetzt. Fehlender Schlüssel → Schlüssel sichtbar (fällt im Test auf). */
export function t(key, params = {}) {
  let s = TEXTS[lang][key];
  if (s === undefined) {
    console.warn('[i18n] fehlt:', lang, key);
    s = key;
  }
  return s.replace(/\{(\w+)\}/g, (_, k) => (k in params ? params[k] : `{${k}}`));
}

/** Alle Elemente mit data-i18n / data-i18n-aria neu beschriften */
export function applyStatic(root = document) {
  root.querySelectorAll('[data-i18n]').forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  root.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    el.setAttribute('aria-label', t(el.dataset.i18nAria));
  });
  document.title = t('app.name');
}

// Für Tests: alle Schlüssel beider Sprachen
export const _TEXTS = TEXTS;
