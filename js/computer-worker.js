// Web Worker: rechnet den Computerzug, damit die Oberfläche flüssig bleibt (Muster aus dem Seepferdchen-Schach).
// Nachricht rein:  { id, feld: [["x,y", stein], …], hand: [stein, …], beutelAnzahl, stufe }
// Nachricht raus:  { id, entscheidung } oder { id, fehler }
import { entscheide } from './ki.js?v=3';

self.onmessage = (e) => {
  const { id, feld, hand, beutelAnzahl, stufe } = e.data;
  try {
    self.postMessage({ id, entscheidung: entscheide(new Map(feld), hand, beutelAnzahl, stufe) });
  } catch (err) {
    self.postMessage({ id, fehler: String(err) });
  }
};
