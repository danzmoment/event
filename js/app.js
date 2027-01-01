/* Portal: quick-start, katalog tema, direktori, matriks fitur */
(() => {
  const { $, el, toast, store } = UD;
  let themes = UD.PRESETS, category = 'semua', chosen = store.get('ud_theme') || 'elegan-gold';
  const form = $('#quick-form'), typeBox = $('#type-box');

  UD.EVENT_TYPES.forEach(([name], i) => typeBox.append(el('label', { class: 'chip-radio' },
    el('input', { type: 'radio', name: 'event_type', value: name, checked: i === 0 }), el('span', {}, name))));

  function step(n) {
    form.querySelectorAll('[data-step]').forEach(s => s.hidden = s.dataset.step !== String(n));
    $('#step-label').textContent = `Langkah ${n} dari 2`;
  }
  $('#next').onclick = () => step(2);
  $('#back').onclick = () => step(1);

  function paintChosen() { $('#chosen').textContent = (themes.find(t => t.slug === chosen) || themes[0]).name; }

  async function useTheme(t) {
    chosen = t.slug; store.set('ud_theme', chosen); paintChosen();
    const token = store.get('ud_token', 'sessionStorage'), eventId = store.get('ud_event_id');
    if (token && eventId && Api.ready()) {
      if (!confirm(`Terapkan ${t.name} ke acara yang sedang aktif di panel admin?`)) return;
      try { await Api.post('events.applyTheme', { token, event_id: eventId, theme: t.slug }); toast('Tema diterapkan ke acara aktif'); }
      catch (e) { toast(e.message); }
    } else {
      toast(`${t.name} dipilih untuk draft baru`);
      $('#mulai').scrollIntoView({ behavior: 'smooth' });
    }
  }

  function card(t) {
    const c = t.theme;
    const art = el('div', { class: 'mini', 'aria-hidden': 'true' }, el('div', { class: 'mini-arch' }, el('small', {}, 'Undangan'), el('strong', {}, 'R & S'), el('i')));
    for (const [k, v] of Object.entries({ '--p': c.primary_color, '--bg': c.bg_color, '--sf': c.surface_color, '--tx': c.text_color, '--ac': c.accent_color })) art.style.setProperty(k, v);
    art.style.fontFamily = `"${c.font_heading}", serif`;
    return el('article', { class: 'theme-card' }, art,
      el('h3', {}, t.name), el('p', { class: 'muted' }, String(t.category).replaceAll(',', ' · ')),
      el('div', { class: 'row' },
        el('a', { class: 'btn ghost', href: `invite.html?event=demo&theme=${encodeURIComponent(t.slug)}` }, 'Preview'),
        el('button', { class: 'btn', type: 'button', onclick: () => useTheme(t) }, 'Gunakan Tema')));
  }

  function renderThemes() {
    const q = $('#search').value.trim().toLowerCase();
    const list = themes.filter(t => (category === 'semua' || String(t.category).includes(category)) && (t.name + ' ' + t.category).toLowerCase().includes(q));
    $('#themes').replaceChildren(...(list.length ? list.map(card) : [el('p', { class: 'muted' }, 'Tidak ada tema yang cocok.')]));
  }

  ['semua', 'keluarga', 'tradisi', 'keagamaan', 'sosial', 'formal'].forEach(c => $('#filters').append(
    el('button', { type: 'button', class: 'chip', 'aria-pressed': String(c === category), onclick: e => {
      category = c;
      $('#filters').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === e.target)));
      renderThemes();
    } }, c[0].toUpperCase() + c.slice(1))));
  $('#search').oninput = renderThemes;

  ['keluarga', 'tradisi', 'keagamaan', 'sosial', 'formal'].forEach(c => $('#directory').append(el('div', {},
    el('h3', {}, 'Acara ' + c[0].toUpperCase() + c.slice(1)),
    UD.EVENT_TYPES.filter(t => t[1] === c).map(([name]) => el('button', { type: 'button', class: 'link', onclick: () => {
      typeBox.querySelector(`input[value="${name}"]`).checked = true; step(1); $('#mulai').scrollIntoView({ behavior: 'smooth' });
    } }, name)))));

  Object.entries(UD.FEATURES).forEach(([, label]) => $('#features').append(el('li', {}, label)));

  form.onsubmit = async e => {
    e.preventDefault();
    if (form.querySelector('[data-step="2"]').hidden) return step(2);
    const btn = form.querySelector('[type=submit]'), out = $('#result');
    const data = Object.fromEntries(new FormData(form));
    btn.disabled = true; out.textContent = 'Menyimpan draft…';
    try {
      const r = await Api.post('createDraft', { ...data, theme: chosen });
      out.replaceChildren(`Draft "${r.slug}" tersimpan. `, el('a', { href: 'admin.html' }, 'Lengkapi dan aktifkan di Panel Admin'));
      form.reset(); step(1);
    } catch (err) { out.textContent = err.message; }
    finally { btn.disabled = false; }
  };

  step(1); paintChosen(); renderThemes();
  if (Api.ready()) Api.get('themes').then(list => { if (list.length) { themes = [...list, ...UD.nusantara.presets.filter(p => !list.some(x => x.slug === p.slug))]; paintChosen(); renderThemes(); } }).catch(() => {});
})();
