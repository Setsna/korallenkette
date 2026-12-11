// Rückfrage im eigenen Dialog (kein window.confirm: blockiert und sieht auf dem iPad fremd aus).
import { t } from './i18n.js?v=2';

const box = () => document.getElementById('rueckfrage');

/** Zeigt eine Ja/Nein-Frage und liefert true (Ja) oder false (Nein). */
export function frage(textKey) {
  const el = box();
  el.querySelector('#rueckfrage-text').textContent = t(textKey);
  el.hidden = false;
  el.querySelector('[data-antwort="nein"]').focus();
  return new Promise((resolve) => {
    const klick = (e) => {
      const b = e.target.closest('[data-antwort]');
      if (!b) return;
      el.removeEventListener('click', klick);
      el.hidden = true;
      resolve(b.dataset.antwort === 'ja');
    };
    el.addEventListener('click', klick);
  });
}
