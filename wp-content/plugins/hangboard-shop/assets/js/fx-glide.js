/* Vorlage "Gleitende Auswahl" (Nr. 4), unveraendert uebernommen. */
// Startet alle Leisten in root. Rückgabe: Funktion zum Aufräumen (für React, Vue usw.).
function fxGlide(root = document) {
  const stops = [...root.querySelectorAll('.fx-glide:not([data-fx])')].map((group) => {
    group.dataset.fx = '1';
    let last = null;
    const place = () => {
      const label = group.querySelector('input:checked')?.closest('label');
      if (!label || !label.offsetWidth) return; // nichts gewählt oder gerade unsichtbar
      const g = group.getBoundingClientRect(); // genaue Maße, offsetLeft rundet auf ganze Pixel
      const l = label.getBoundingClientRect();
      const left = l.left - g.left + group.scrollLeft;
      if (last !== null && Math.abs(left - last) > 1) group.classList.toggle('to-left', left < last);
      last = left;
      group.style.setProperty('--l', left + 'px');
      group.style.setProperty('--r', g.width - left - l.width + 'px');
      if (!group.classList.contains('is-ready')) {
        group.offsetWidth; // Startlage festschreiben, damit die Fläche beim Laden nicht hereinfliegt
        requestAnimationFrame(() => group.classList.add('is-ready'));
      }
      // Lange Leiste am Handy: gewählte Option in den sichtbaren Bereich holen
      if (left < group.scrollLeft + 4 || left + label.offsetWidth > group.scrollLeft + group.clientWidth - 4) {
        const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
        group.scrollTo({ left: left - (group.clientWidth - label.offsetWidth) / 2, behavior: calm ? 'auto' : 'smooth' });
      }
    };
    const onReset = (e) => { if (e.target.contains(group)) setTimeout(place); };
    const watch = new ResizeObserver(place);
    group.addEventListener('change', place);
    document.addEventListener('reset', onReset);
    watch.observe(group);
    group.querySelectorAll('label').forEach((l) => watch.observe(l));
    place();
    return () => {
      watch.disconnect();
      group.removeEventListener('change', place);
      document.removeEventListener('reset', onReset);
      delete group.dataset.fx;
    };
  });
  return () => stops.forEach((stop) => stop());
}
fxGlide();
