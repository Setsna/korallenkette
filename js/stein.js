// Korallenkette – ein Stein als DOM-Element (Bild auf hellem Sandgrund, Navy-Rand).
// Bilder: img/<tier>-<farbe>.webp (256 px, WebP Qualität 85; PNG daneben nur als Vorlage/Favicon; ChatGPT, aufbereitet mit tools/bilder_aufbereiten.py)

import { TIERE } from './regeln.js?v=3';

export const FARBEN = ['rot', 'gelb', 'gruen', 'blau', 'rosa'];  // Farbnummer 0 … 4
export const FARBWERTE = ['#E2382C', '#F0E442', '#009E73', '#1F4FA3', '#F49AC1'];

export const bildpfad = (stein) => `img/${TIERE[stein.tier]}-${FARBEN[stein.farbe]}.webp`;

/** Schlüssel für Texte (i18n), z. B. tier.krabbe / farbe.rot */
export const tierKey = (stein) => `tier.${TIERE[stein.tier]}`;
export const farbKey = (stein) => `farbe.${FARBEN[stein.farbe]}`;

/**
 * Stein-Element. `beschriftung` (optional) ist der Vorlesetext, z. B. „rote Krabbe“.
 * Das Element ist ein <span>; Knopf-Verhalten setzt die Oberfläche drumherum.
 */
export function steinElement(stein, beschriftung = '') {
  const el = document.createElement('span');
  el.className = 'stein';
  el.dataset.tier = String(stein.tier);
  el.dataset.farbe = String(stein.farbe);
  if (stein.id !== undefined) el.dataset.id = String(stein.id);
  const img = document.createElement('img');
  img.src = bildpfad(stein);
  img.alt = beschriftung;
  img.draggable = false;
  el.append(img);
  return el;
}
