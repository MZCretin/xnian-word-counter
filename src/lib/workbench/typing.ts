import { setup, el, fmt } from './ui';
const lang = document.documentElement.lang;
export function words() {
  const { panel, t, stat, clear, live, reset } = setup();
  const area = el('textarea', el('label', panel, t.content));
  area.rows = 9;
  const segment = new Intl.Segmenter(lang, { granularity: 'word' }),
    chars = new Intl.Segmenter(lang);
  function update() {
    const s = area.value;
    let count = 0,
      n = 0,
      m = 0;
    for (const item of segment.segment(s)) if (item.isWordLike) count++;
    for (const item of chars.segment(s)) {
      n++;
      if (item.segment.trim()) m++;
    }
    clear();
    stat(t.words, count);
    stat(t.chars, n);
    stat(t.compact, m);
    stat(t.paragraphs, s.split(/\n+/).filter((x) => x.trim()).length);
    stat(t.read, Math.ceil(count / 200));
  }
  reset(update);
  live(update);
}
export function typing() {
  const { panel, t, stat, clear, select, button, out } = setup();
  const duration = select(t.duration, ['60', '30', '15', '120']);
  const sample = el('div', panel, '', 'pad');
  const area = el('textarea', el('label', panel, t.content));
  area.spellcheck = false;
  area.autocomplete = 'off';
  area.setAttribute('autocorrect', 'off');
  area.onpaste = (e) => e.preventDefault();
  area.ondrop = (e) => e.preventDefault();
  let start = 0,
    timer = 0,
    source = t.passage;
  function update() {
    const elapsed = start ? (performance.now() - start) / 1000 : 0,
      total = Number(duration.value);
    const typed = Array.from(area.value);
    while (source.length < typed.length + 80) source += ' ' + t.passage;
    const expected = Array.from(source),
      offset = Math.max(0, typed.length - 25);
    sample.replaceChildren();
    let correct = 0;
    typed.forEach((c, i) => {
      const ok = c === expected[i];
      if (ok) correct++;
      if (i >= offset) el('span', sample, expected[i], ok ? 'good' : 'bad');
    });
    el('u', sample, expected[typed.length]);
    sample.append(expected.slice(typed.length + 1, typed.length + 110).join(''));
    clear();
    stat('WPM', elapsed >= 1 ? Math.round((correct * 12) / Math.min(elapsed, total)) : 0);
    stat(t.accuracy, typed.length ? fmt(Math.round((correct / typed.length) * 1000) / 10) + '%' : '—');
    stat(t.seconds, Math.max(0, Math.ceil(total - elapsed)));
    if (elapsed >= total) {
      area.disabled = true;
      clearInterval(timer);
      el('b', out, t.done);
    }
  }
  area.oninput = () => {
    if (!start && area.value) {
      start = performance.now();
      duration.disabled = true;
      timer = window.setInterval(update, 250);
    }
    update();
  };
  duration.onchange = update;
  button(t.reset, () => {
    clearInterval(timer);
    start = 0;
    area.disabled = duration.disabled = false;
    area.value = '';
    update();
    area.focus();
  });
  update();
}
