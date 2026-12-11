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

    'start.rechnen': 'Ich rechne selbst',
    'start.anleitung': 'So geht’s',
    'btn.weiter': 'Weiter',
    'btn.zurueckSchritt': 'Zurück',
    'btn.verstanden': 'Verstanden!',
    'btn.ok': 'OK',
    'anleitung.schritt': 'Schritt {n} von {m}',
    'anleitung.1': 'Lege die Steine in Reihen. In einer Reihe haben alle Tiere dieselbe Farbe …',
    'anleitung.2': '… oder alle sind dasselbe Tier, in verschiedenen Farben.',
    'anleitung.3': 'Kein Stein darf in einer Reihe doppelt sein. Und Farbe und Tier dürfen nicht durcheinander gehen.',
    'anleitung.4': 'Punkte: Jede Reihe, an die du legst, zählt so viele Punkte, wie Steine darin liegen.',
    'anleitung.5': 'Fünf Steine in einer Reihe sind eine Korallenkette. Dafür gibt es 5 Punkte extra!',
    'anleitung.6': 'So legst du: Tippe einen Stein in deiner Hand an, dann ein leuchtendes Feld. Fertig? Tippe auf „Zug fertig“. Wer am Ende die meisten Punkte hat, gewinnt.',
    'anleitung.passt': '✓ passt',
    'anleitung.passtNicht': '✗ passt nicht',
    'anleitung.punkte': 'Punkte: {rechnung}',
    'rechnen.frage': 'Wie viele Punkte bekommst du?',
    'rechnen.status': 'Zähle die Steine in jeder Reihe, an die du gelegt hast, und rechne zusammen.',
    'rechnen.fast': 'Fast! Zähle die Steine in jeder markierten Reihe und rechne zusammen.',
    'rechnen.richtig': 'Richtig! Punkte: {rechnung}',
    'rechnen.fastErster': 'Fast! Der allererste Stein allein bringt 1 Punkt.',
    'rechnen.loesung': 'So geht’s – Punkte: {rechnung}',
    'rechnen.loeschen': 'Letzte Ziffer löschen',

    'start.info': 'Für Eltern & Lehrkräfte',
    'info.title': 'Für Eltern & Lehrkräfte',
    'info.whatTitle': 'Was ist das?',
    'info.what': 'Korallenkette ist ein kostenloses Lege- und Strategiespiel für Kinder der Klassen 2 bis 4. Die Kinder legen Steine mit Meerestieren in Reihen: In einer Reihe haben alle Tiere dieselbe Farbe oder sind dasselbe Tier, und kein Stein kommt doppelt vor. Jede Reihe bringt so viele Punkte, wie Steine darin liegen. Fünf Steine sind eine Korallenkette und bringen 5 Punkte extra. Gespielt wird gegen den Computer in zwei Stufen. Die App läuft im Browser und braucht keine Anmeldung.',
    'info.learnTitle': 'Was lernen die Kinder?',
    'info.learn': 'Merkmale vergleichen (Farbe oder Tier), kombinatorisch denken (Welche Steine fehlen noch? Welche gibt es überhaupt noch?), vorausplanen und bei jedem Zug addieren. Mit „Ich rechne selbst“ zählen und rechnen die Kinder ihre Punkte selbst; bei einem Fehler markiert das Spiel die gezählten Reihen. Bezug zum Lehrplan Mathematik Thüringen (Grundschule, Erprobungsfassung): Leitidee „Daten und Zufall“ (kombinatorische Fragestellungen durch Probieren und mit Material bearbeiten), Problemlösen (Lösungsstrategien wie systematisches Probieren) und Leitidee „Zahl und Operation“ (Addieren, für Klasse 3 Wiederholung und Festigung).',
    'info.tipsTitle': 'Tipps für den Unterricht',
    'info.tips': 'Die Anleitung („So geht’s“) beim ersten Mal gemeinsam anschauen. „Einsteiger“ ist zum Kennenlernen gedacht, „Fortgeschritten“ für Kinder, die schon gezielt auf Punkte achten. „Ich rechne selbst“ passt gut, sobald die Regeln sitzen. Gut zum Besprechen: Warum passt dieser Stein hier nicht? Welche Steine bräuchte man noch für eine Korallenkette?',
    'info.homeTitle': 'Ohne Adressleiste spielen (iPad)',
    'info.home': 'In Safari auf „Teilen“ tippen, dann „Zum Home-Bildschirm“. Korallenkette liegt danach als App-Symbol auf dem iPad und startet ohne Adressleiste. Das macht man einmal pro iPad. Auch so merkt sich die App nichts.',
    'info.privacyTitle': 'Datenschutz in Kürze',
    'info.privacy': 'Die App merkt sich nichts: keine Namen, keinen Spielstand, keine Cookies. Wer die Seite neu lädt, fängt von vorne an. Auch der Computergegner rechnet auf dem Gerät. Es werden keine anderen Dienste geladen; die Seite liegt bei GitHub Pages.',
    'info.sourcesTitle': 'Woher kommt was?',
    'info.src.images': 'Steinbilder, Maskottchen und Hintergrund: mit KI erzeugt (ChatGPT von OpenAI) und nachbearbeitet',
    'info.src.font': 'Schrift: Andika von SIL International (SIL Open Font License)',
    'info.src.own': 'Spielregeln, Steine, Computergegner, Prüfprogramme und alles Übrige: für dieses Projekt selbst gestaltet und programmiert',
    'info.link.privacy': 'Datenschutzerklärung',
    'info.link.imprint': 'Impressum',
    'info.link.licenses': 'Alle Lizenzen',

    'spieler.du': 'Du',
    'spieler.computer': 'Computer',
    'beutel': 'Im Beutel: {n}',
    'hand.label': 'Deine Steine',
    'hand.computer': 'Steine des Computers',
    'feld.label': 'Spielfeld',
    'feld.frei': 'Freies Feld',
    'feld.passt': 'Freies Feld, hier passt der Stein',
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

    'start.rechnen': 'I add up my points',
    'start.anleitung': 'How to play',
    'btn.weiter': 'Next',
    'btn.zurueckSchritt': 'Back',
    'btn.verstanden': 'Got it!',
    'btn.ok': 'OK',
    'anleitung.schritt': 'Step {n} of {m}',
    'anleitung.1': 'Place the tiles in rows. In a row, all animals have the same colour …',
    'anleitung.2': '… or they are all the same animal, in different colours.',
    'anleitung.3': 'No tile may appear twice in a row. And colours and animals must not be mixed up.',
    'anleitung.4': 'Points: every row you add to scores as many points as it has tiles.',
    'anleitung.5': 'Five tiles in a row make a coral chain. That gives you 5 extra points!',
    'anleitung.6': 'How to play a tile: tap a tile in your hand, then a glowing space. Finished? Tap “Done”. Whoever has the most points at the end wins.',
    'anleitung.passt': '✓ fits',
    'anleitung.passtNicht': '✗ does not fit',
    'anleitung.punkte': 'Points: {rechnung}',
    'rechnen.frage': 'How many points do you get?',
    'rechnen.status': 'Count the tiles in every row you added to, then add them up.',
    'rechnen.fast': 'Almost! Count the tiles in each marked row and add them up.',
    'rechnen.richtig': 'Correct! Points: {rechnung}',
    'rechnen.fastErster': 'Almost! The very first tile on its own scores 1 point.',
    'rechnen.loesung': 'Here’s how – points: {rechnung}',
    'rechnen.loeschen': 'Delete last digit',

    'start.info': 'For parents & teachers',
    'info.title': 'For parents & teachers',
    'info.whatTitle': 'What is this?',
    'info.what': 'Korallenkette is a free tile-laying and strategy game for children in Years 2 to 4. Children place tiles with sea animals in rows: in a row, all animals have the same colour or are the same animal, and no tile appears twice. Each row scores as many points as it has tiles. Five tiles make a coral chain and score 5 extra points. The game is played against the computer at two levels. The app runs in the browser and needs no login.',
    'info.learnTitle': 'What do the children learn?',
    'info.learn': 'Comparing features (colour or animal), thinking combinatorially (Which tiles are still missing? Which ones are still available?), planning ahead and adding up on every turn. With “I add up my points” the children count and add their points themselves; after a mistake the game marks the rows that count. Link to the Thuringia maths curriculum (primary, trial version): key idea “data and chance” (combinatorial questions by trying things out and with materials), problem solving (strategies such as systematic trial) and key idea “numbers and operations” (addition, revision and practice in Year 3).',
    'info.tipsTitle': 'Tips for the classroom',
    'info.tips': 'Look at the instructions (“How to play”) together the first time. “Beginner” is for getting to know the game, “Advanced” for children who already aim for points. “I add up my points” works well once the rules are clear. Good questions to discuss: Why does this tile not fit here? Which tiles would you still need for a coral chain?',
    'info.homeTitle': 'Playing without the address bar (iPad)',
    'info.home': 'In Safari, tap “Share”, then “Add to Home Screen”. Korallenkette then sits on the iPad as an app icon and opens without the address bar. You only do this once per iPad. The app still remembers nothing.',
    'info.privacyTitle': 'Privacy in brief',
    'info.privacy': 'The app does not remember anything: no names, no games, no cookies. Reloading the page starts everything again. The computer opponent also runs on the device. No other services are loaded; the page is hosted on GitHub Pages.',
    'info.sourcesTitle': 'Where does everything come from?',
    'info.src.images': 'Tile pictures, mascot and background: generated with AI (ChatGPT by OpenAI) and edited',
    'info.src.font': 'Font: Andika by SIL International (SIL Open Font License)',
    'info.src.own': 'Game rules, tiles, computer opponent, checking programs and everything else: designed and written for this project',
    'info.link.privacy': 'Privacy policy (German, with English summary)',
    'info.link.imprint': 'Legal notice (German, with English summary)',
    'info.link.licenses': 'All licences',

    'spieler.du': 'You',
    'spieler.computer': 'Computer',
    'beutel': 'In the bag: {n}',
    'hand.label': 'Your tiles',
    'hand.computer': 'Computer’s tiles',
    'feld.label': 'Board',
    'feld.frei': 'Empty space',
    'feld.passt': 'Empty space, the tile fits here',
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
