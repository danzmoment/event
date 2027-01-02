/* Panel admin & Theme Studio */
(() => {
  const { $, el, toast, copy, store } = UD;
  let token = store.get('ud_token', 'sessionStorage') || '';
  let events = [], themes = [], draft = null, tab = 'Acara', dirty = false, scanner = null;
  const TABS = ['Acara', 'Tema', 'Konten', 'Tamu', 'Ucapan', 'Check-in'];
  const api = (action, body = {}) => Api.post(action, { token, ...body });
  const run = async fn => { try { await fn(); } catch (e) { toast(e.message); } };
  const clone = o => JSON.parse(JSON.stringify(o));

  function setDirty(v) { dirty = v; $('#dirty').textContent = v ? 'Ada perubahan belum disimpan' : ''; }
  function changed() { setDirty(true); preview(); }
  function preview() {
    if (!draft) return;
    const f = $('#preview');
    const event = clone(draft);
    delete event.owner_wa_private;
    f.contentWindow.postMessage({ type: 'preview', event }, location.origin);
  }
  addEventListener('message', e => { if (e.origin === location.origin && e.data?.type === 'preview-ready') preview(); });
  addEventListener('beforeunload', e => { if (dirty) e.preventDefault(); });

  /* ---- Form helpers ---- */
  function field(label, obj, key, attrs = {}) {
    const input = el(attrs.rows ? 'textarea' : 'input', { ...attrs, value: obj[key] ?? '' });
    input.addEventListener('input', () => { obj[key] = input.value; changed(); });
    return el('label', {}, label, input);
  }
  function select(label, obj, key, options) {
    const s = el('select', {}, options.map(o => { const [v, t] = Array.isArray(o) ? o : [o, o]; return el('option', { value: v }, t); }));
    s.value = obj[key] ?? '';
    s.addEventListener('change', () => { obj[key] = s.value; changed(); });
    return el('label', {}, label, s);
  }
  function check(label, value, onchange) {
    const c = el('input', { type: 'checkbox' }); c.checked = value;
    c.addEventListener('change', () => onchange(c.checked));
    return el('label', { class: 'check' }, c, label);
  }
  /* daftar: satu baris = satu item, kolom dipisah "|" */
  function lines(label, key, cols, placeholder) {
    const items = draft.content[key] || [];
    const text = items.map(it => cols ? cols.map(c => it[c] || '').join(' | ').replace(/( \| )+$/, '') : it).join('\n');
    const t = el('textarea', { rows: 4, placeholder, value: text });
    t.addEventListener('input', () => {
      const rows = t.value.split('\n').map(r => r.trim()).filter(Boolean);
      draft.content[key] = cols ? rows.map(r => { const p = r.split('|').map(x => x.trim()); return Object.fromEntries(cols.map((c, i) => [c, p[i] || ''])); }) : rows;
      changed();
    });
    return el('label', {}, label, t);
  }

  /* ---- Tab Acara ---- */
  function paneEvent() {
    return [
      field('Judul', draft, 'title', { maxlength: 120 }), field('Subjudul', draft, 'subtitle', { maxlength: 200 }),
      select('Jenis acara', draft, 'event_type', UD.EVENT_TYPES.map(t => t[0])),
      field('Slug tautan', draft, 'slug', { placeholder: 'otomatis jika kosong' }),
      field('Tanggal & jam', draft, 'event_datetime', { type: 'datetime-local' }),
      select('Zona waktu', draft, 'timezone', Object.entries(UD.TZ).map(([k, v]) => [k, v[1]])),
      field('WA pemilik (privat)', draft, 'owner_wa_private', { type: 'tel' }),
      field('URL musik (https, mp3)', draft, 'audio_url', { type: 'url' }),
      check('Undangan aktif (bisa dibuka tamu)', draft.is_active, v => { draft.is_active = v; changed(); }),
      el('h3', {}, 'Fitur'),
      el('div', { class: 'checks' }, Object.entries(UD.FEATURES).map(([k, t]) => check(t, draft.features[k] !== false, v => { draft.features[k] = v; changed(); })))
    ];
  }

  /* ---- Tab Tema ---- */
  function paneTheme() {
    const t = draft.theme;
    const color = (k, label) => field(label, t, k, { type: 'color' });
    const order = el('ul', { class: 'order' }, draft.sections.map((s, i) => {
      const move = d => { const j = i + d; [draft.sections[i], draft.sections[j]] = [draft.sections[j], draft.sections[i]]; changed(); renderPane(); };
      return el('li', {}, check(UD.SECTIONS[s.id], s.enabled, v => { s.enabled = v; changed(); }),
        el('button', { class: 'btn ghost', type: 'button', disabled: i === 0, onclick: () => move(-1), 'aria-label': 'Naikkan ' + UD.SECTIONS[s.id] }, '↑'),
        el('button', { class: 'btn ghost', type: 'button', disabled: i === draft.sections.length - 1, onclick: () => move(1), 'aria-label': 'Turunkan ' + UD.SECTIONS[s.id] }, '↓'));
    }));
    const presetName = el('input', { placeholder: 'Nama tema kustom', maxlength: 60 });
    return [
      el('h3', {}, 'Tema adat'),
      el('div', { class: 'chips' }, UD.nusantara.presets.map(p => el('button', { type: 'button', class: 'chip', 'aria-pressed': String(t.motif === p.theme.motif), onclick: () => { draft.theme = { ...p.theme, agama: t.agama || '' }; changed(); renderPane(); } }, p.name))),
      el('h3', {}, 'Agama (mengganti sambutan, kutipan, dan sebutan acara)'),
      el('div', { class: 'chips' }, Object.entries(UD.nusantara.AGAMA).map(([k, a]) => el('button', { type: 'button', class: 'chip', 'aria-pressed': String(t.agama === k), onclick: () => { if (!confirm('Ganti teks sambutan dengan versi ' + a[0] + '?')) return; UD.nusantara.fillText(draft, k); changed(); renderPane(); } }, a[0]))),
      el('h3', {}, 'Preset'),
      el('div', { class: 'chips' }, themes.map(p => el('button', { type: 'button', class: 'chip', onclick: () => { draft.theme = clone(p.theme); changed(); renderPane(); } }, p.name))),
      el('div', { class: 'checks' }, Object.entries(UD.COLORS).map(([k, label]) => color(k, label))),
      select('Font judul', t, 'font_heading', UD.FONTS), select('Font isi', t, 'font_body', UD.FONTS),
      select('Sudut', t, 'radius_style', [['none', 'Tegas'], ['soft', 'Lembut'], ['round', 'Bulat'], ['pill', 'Kapsul']]),
      field('URL ornamen (https)', t, 'ornament_url', { type: 'url' }),
      el('h3', {}, 'Urutan blok'), order,
      el('h3', {}, 'Simpan sebagai preset'), presetName,
      el('div', { class: 'row' },
        el('button', { type: 'button', class: 'btn ghost', onclick: () => run(async () => {
          const name = presetName.value.trim(); if (!name) return toast('Isi nama tema');
          await api('themes.save', { theme: { name, category: 'kustom', theme: draft.theme, sections: draft.sections } });
          themes = await api('themes.list'); renderPane(); toast('Preset disimpan');
        }) }, 'Simpan Preset'),
        el('button', { type: 'button', class: 'btn ghost', onclick: () => run(async () => {
          const name = presetName.value.trim(), found = themes.find(x => x.name.toLowerCase() === name.toLowerCase());
          if (!found) return toast('Ketik nama preset yang akan dihapus');
          if (!confirm(`Hapus preset ${found.name}?`)) return;
          await api('themes.delete', { slug: found.slug }); themes = await api('themes.list'); renderPane(); toast('Preset dihapus');
        }) }, 'Hapus Preset'))
    ];
  }

  /* ---- Tab Konten ---- */
  function paneContent() {
    const c = draft.content;
    return [
      field('Sambutan', c, 'greeting', { rows: 3 }), field('Kutipan / ayat', c, 'quote', { rows: 2 }),
      el('p', { class: 'muted' }, 'Untuk daftar: satu baris per item, kolom dipisah tanda |'),
      lines('Profil: nama | keterangan | URL foto', 'hosts', ['name', 'role', 'photo'], 'Raka | Putra Bapak Hadi'),
      lines('Sesi: nama | mulai | selesai | tempat | alamat | URL Maps', 'sessions', ['name', 'start', 'end', 'venue', 'address', 'maps_url'], 'Akad | 2027-06-12T09:00 | 2027-06-12T10:30 | Masjid Raya'),
      lines('Susunan acara: waktu | kegiatan', 'rundown', ['time', 'title'], '09.00 | Akad nikah'),
      lines('Turut mengundang (satu nama per baris)', 'co_hosts'),
      lines('Galeri (satu URL gambar https per baris)', 'gallery'),
      field('URL video (YouTube/Vimeo)', c, 'video_url', { type: 'url' }), field('URL live streaming', c, 'livestream_url', { type: 'url' }),
      lines('Amplop: bank | nomor | atas nama', 'gifts', ['bank', 'number', 'holder'], 'BCA | 1234567890 | Sinta'),
      lines('Cerita (tema Ruang Kisah): judul | waktu | kisah', 'story', ['title', 'date', 'text'], 'Awal Pertemuan | Januari 2024 | Kami bertemu di...'),
      lines('Dress code: acara | warna, dipisah koma', 'dress_code', ['name', 'colors'], 'Akad | Terakota #d9775a, Krem #efcf98'),
      field('Alamat kado', c, 'gift_address', { rows: 2 }), field('Penutup', c, 'closing', { rows: 2 })
    ];
  }

  /* ---- Tab Tamu ---- */
  const inviteLink = g => { const u = new URL('invite.html', location.href); u.search = new URLSearchParams({ event: draft.slug, ...(g ? { to: g.slug } : {}), ...(g?.session ? { sesi: g.session } : {}) }); return u.href; };
  const defaultTemplate = () => {
    const intro = { Pernikahan: 'Dengan penuh kebahagiaan, kami mengundang Anda ke pernikahan', Khitanan: 'Kami mengundang Anda ke acara khitanan', Aqiqah: 'Kami mengundang Anda ke acara aqiqah', 'Ulang Tahun': 'Yuk rayakan ulang tahun', Wisuda: 'Kami mengundang Anda ke perayaan wisuda' }[draft.event_type] || 'Kami mengundang Anda ke acara';
    return `Yth. {nama},\n\n${intro} *{judul}* pada {tanggal}.\n\nUndangan lengkap:\n{link}\n\nTerima kasih.`;
  };
  const message = g => (draft.content.wa_template || defaultTemplate())
    .replaceAll('{nama}', g.name).replaceAll('{judul}', draft.title)
    .replaceAll('{tanggal}', UD.formatDate(draft.event_datetime, draft.timezone)).replaceAll('{link}', inviteLink(g));
  const waNumber = p => (p || '').replace(/\D/g, '').replace(/^0/, '62');

  function csv(name, rows, cols) {
    const q = v => { let s = String(v ?? ''); if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; return '"' + s.replace(/"/g, '""') + '"'; };
    const text = '\ufeff' + [cols.map(q).join(','), ...rows.map(r => cols.map(c => q(r[c])).join(','))].join('\r\n');
    const a = el('a', { href: URL.createObjectURL(new Blob([text], { type: 'text/csv' })), download: name });
    a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  function paneGuests(box) {
    const g = { name: '', phone: '', category: '', session: '', max_pax: '2' };
    const form = el('form', { class: 'card' }), list = el('div'), bulk = el('textarea', { rows: 3, placeholder: 'Nama | nomor WA | kategori | sesi | maks orang' });
    const input = (label, k, attrs) => { const i = el('input', { ...attrs, value: g[k] }); i.oninput = () => g[k] = i.value; return [el('label', {}, label, i), i, k]; };
    const inputs = [input('Nama', 'name', { required: true, maxlength: 100 }), input('Nomor WA', 'phone', { type: 'tel' }), input('Kategori', 'category'), input('Sesi (nomor urut)', 'session', { type: 'number', min: 1, max: 10 }), input('Maks. orang', 'max_pax', { type: 'number', min: 1, max: 20 })];
    const submit = el('button', { class: 'btn' }, 'Tambah Tamu');
    const fill = row => { Object.assign(g, { id: row.id, name: row.name || '', phone: row.phone || '', category: row.category || '', session: row.session || '', max_pax: row.max_pax || '2' }); inputs.forEach(([, i, k]) => i.value = g[k]); submit.textContent = row.id ? 'Simpan Tamu' : 'Tambah Tamu'; };
    form.append(...inputs.map(x => x[0]), submit);
    let guests = [];
    const search = el('input', { type: 'search', placeholder: 'Cari tamu', oninput: () => draw() });
    function draw() {
      const q = search.value.toLowerCase();
      list.replaceChildren(el('p', { class: 'muted' }, `${guests.length} tamu · ${guests.filter(x => x.rsvp_status === 'hadir').reduce((n, x) => n + Number(x.pax_count || 0), 0)} orang konfirmasi hadir · ${guests.filter(x => x.checked_in_at).length} sudah check-in`),
        ...guests.filter(x => x.name.toLowerCase().includes(q)).map(x => el('article', { class: 'card item' },
          el('strong', {}, x.name), el('span', { class: 'muted' }, [x.category, x.session && 'Sesi ' + x.session, 'maks ' + x.max_pax, x.rsvp_status && 'RSVP: ' + x.rsvp_status, x.checked_in_at && 'check-in ✓'].filter(Boolean).join(' · ')),
          el('div', { class: 'row' },
            el('button', { class: 'btn ghost', onclick: () => copy(inviteLink(x), 'Tautan disalin') }, 'Salin Link'),
            el('button', { class: 'btn ghost', onclick: () => copy(message(x), 'Pesan WA disalin') }, 'Salin Pesan'),
            waNumber(x.phone) && el('a', { class: 'btn ghost', target: '_blank', rel: 'noopener', href: `https://wa.me/${waNumber(x.phone)}?text=${encodeURIComponent(message(x))}` }, 'Kirim WA'),
            el('button', { class: 'btn ghost', onclick: () => { fill(x); form.scrollIntoView({ behavior: 'smooth' }); } }, 'Ubah'),
            el('button', { class: 'btn ghost', onclick: () => run(async () => { if (!confirm(`Hapus ${x.name}?`)) return; await api('guests.delete', { id: x.id }); await load(); }) }, 'Hapus')))));
    }
    async function load() { guests = await api('guests.list', { event_id: draft.event_id }); draw(); }
    form.onsubmit = e => { e.preventDefault(); submit.disabled = true; run(async () => { await api('guests.save', { event_id: draft.event_id, guest: g }); fill({}); await load(); toast('Tamu disimpan'); }).finally(() => submit.disabled = false); };
    const tpl = el('textarea', { rows: 6, value: draft.content.wa_template || defaultTemplate() });
    tpl.oninput = () => { draft.content.wa_template = tpl.value; setDirty(true); };
    box.append(form,
      el('details', {}, el('summary', {}, 'Tambah banyak sekaligus (maks. 300)'), bulk, el('button', { class: 'btn ghost', onclick: () => run(async () => {
        const rows = bulk.value.split('\n').map(r => r.split('|').map(x => x.trim())).filter(r => r[0]).map(r => ({ name: r[0], phone: r[1], category: r[2], session: r[3], max_pax: r[4] || 2 }));
        const res = await api('guests.bulk', { event_id: draft.event_id, guests: rows }); bulk.value = ''; toast(`${res.added} tamu ditambahkan`); await load();
      }) }, 'Impor')),
      el('details', {}, el('summary', {}, 'Template pesan WhatsApp'), el('p', { class: 'muted' }, 'Variabel: {nama} {judul} {tanggal} {link}. Klik Simpan Acara untuk menyimpan.'), tpl),
      el('div', { class: 'row' }, search, el('button', { class: 'btn ghost', onclick: () => csv(`tamu-${draft.slug}.csv`, guests.map(x => ({ ...x, link: inviteLink(x) })), ['name', 'phone', 'category', 'session', 'max_pax', 'rsvp_status', 'pax_count', 'checked_in_at', 'link']) }, 'Export CSV')),
      list);
    run(load);
  }

  /* ---- Tab Ucapan ---- */
  function paneWishes(box) {
    const list = el('div'); let items = [];
    async function load() {
      items = await api('wishes.list', { event_id: draft.event_id });
      list.replaceChildren(...(items.length ? items.map(w => {
        const reply = el('textarea', { rows: 2, maxlength: 500, value: w.admin_reply, placeholder: 'Balasan' });
        const ok = String(w.is_approved).toUpperCase() === 'TRUE';
        const act = (action, body) => run(async () => { await api(action, { id: w.id, ...body }); await load(); toast('Tersimpan'); });
        return el('article', { class: 'card' }, el('strong', {}, w.guest_name), el('span', { class: 'muted' }, ok ? 'Tampil' : 'Menunggu persetujuan'), el('p', {}, w.message), reply,
          el('div', { class: 'row' },
            el('button', { class: 'btn', onclick: () => act('wishes.moderate', { is_approved: !ok, admin_reply: reply.value }) }, ok ? 'Sembunyikan' : 'Setujui'),
            el('button', { class: 'btn ghost', onclick: () => act('wishes.moderate', { admin_reply: reply.value }) }, 'Simpan Balasan'),
            el('button', { class: 'btn ghost', onclick: () => confirm('Hapus ucapan ini?') && act('wishes.delete', {}) }, 'Hapus')));
      }) : [el('p', { class: 'muted' }, 'Belum ada ucapan.')]));
    }
    box.append(el('div', { class: 'row' }, el('button', { class: 'btn ghost', onclick: () => run(load) }, 'Muat Ulang'),
      el('button', { class: 'btn ghost', onclick: () => csv(`ucapan-${draft.slug}.csv`, items, ['timestamp', 'guest_name', 'attendance_status', 'message', 'admin_reply', 'is_approved']) }, 'Export CSV')), list);
    run(load);
  }

  /* ---- Tab Check-in ---- */
  function stopScanner() {
    if (!scanner) return;
    scanner.active = false; scanner.stream?.getTracks().forEach(t => t.stop()); scanner = null;
  }
  function paneCheckin(box) {
    const result = el('div', { class: 'card', role: 'status' }, 'Siap memindai.');
    const video = el('video', { playsinline: true, muted: true, hidden: true });
    let busy = false, last = '', lastAt = 0;
    async function submit(code) {
      if (busy || (code === last && Date.now() - lastAt < 5000)) return;
      busy = true; last = code; lastAt = Date.now(); result.textContent = 'Memeriksa…';
      try {
        const r = await api('checkin', { event_id: draft.event_id, qr_token: code });
        result.textContent = `${r.already ? 'SUDAH CHECK-IN' : 'BERHASIL'}: ${r.name} · maks ${r.max_pax} orang${r.session ? ' · sesi ' + r.session : ''} · ${new Date(r.checked_in_at).toLocaleTimeString('id-ID')}`;
      } catch (e) { result.textContent = e.message; }
      busy = false;
    }
    async function start() {
      stopScanner();
      await UD.loadScript('https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js');
      const me = scanner = { active: true };
      try { me.stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } }); }
      catch { scanner = null; throw new Error('Kamera tidak dapat diakses. Gunakan input manual.'); }
      if (!me.active) return me.stream.getTracks().forEach(t => t.stop());
      video.muted = true; video.srcObject = me.stream; video.hidden = false; await video.play();
      const canvas = el('canvas'), ctx = canvas.getContext('2d', { willReadFrequently: true });
      (function loop() {
        if (!me.active) return;
        if (video.videoWidth) {
          canvas.width = video.videoWidth; canvas.height = video.videoHeight; ctx.drawImage(video, 0, 0);
          const hit = jsQR(ctx.getImageData(0, 0, canvas.width, canvas.height).data, canvas.width, canvas.height);
          if (hit?.data) submit(hit.data);
        }
        setTimeout(loop, 200);
      })();
    }
    const manual = el('input', { placeholder: 'Kode QR (manual)' });
    box.append(el('div', { class: 'row' }, el('button', { class: 'btn', onclick: () => run(start) }, 'Mulai Kamera'), el('button', { class: 'btn ghost', onclick: () => { stopScanner(); video.hidden = true; } }, 'Stop')),
      video, result, el('form', { class: 'row', onsubmit: e => { e.preventDefault(); if (manual.value.trim()) { last = ''; submit(manual.value.trim()); } } }, manual, el('button', { class: 'btn ghost' }, 'Check-in')));
  }

  /* ---- Rangka ---- */
  function renderPane() {
    stopScanner();
    const pane = $('#pane'), editor = ['Acara', 'Tema', 'Konten'].includes(tab);
    pane.replaceChildren();
    $('#preview-wrap').hidden = !editor || !draft;
    $('#savebar').hidden = !draft;
    $('#tabs').replaceChildren(...TABS.map(t => el('button', { class: 'chip', role: 'tab', 'aria-selected': String(t === tab), 'aria-pressed': String(t === tab), onclick: () => { tab = t; renderPane(); } }, t)));
    if (!draft) return pane.append(el('p', {}, 'Belum ada acara. Klik "Acara Baru".'));
    if (editor) pane.append(...({ Acara: paneEvent, Tema: paneTheme, Konten: paneContent })[tab]());
    else if (!draft.event_id) pane.append(el('p', {}, 'Simpan acara terlebih dahulu.'));
    else ({ Tamu: paneGuests, Ucapan: paneWishes, 'Check-in': paneCheckin })[tab](pane);
  }

  function openEvent(ev) {
    draft = ev ? clone(ev) : null;
    if (draft) {
      draft.content = draft.content || {};
      if (!draft.theme.primary_color) draft.theme = { ...clone(UD.PRESETS[2].theme), ...draft.theme };
      store.set('ud_event_id', draft.event_id || '');
    }
    const s = $('#event-select');
    s.replaceChildren(...events.map(e => el('option', { value: e.event_id }, `${e.title}${e.is_active ? '' : ' (draft)'}`)));
    if (draft && !draft.event_id) s.append(el('option', { value: '' }, '(acara baru)'));
    s.value = draft?.event_id || '';
    setDirty(false); renderPane(); preview();
  }

  async function reload(id) {
    events = await api('events.list');
    openEvent(events.find(e => e.event_id === id) || events[events.length - 1] || null);
  }
  const discard = () => !dirty || confirm('Buang perubahan yang belum disimpan?');

  $('#event-select').onchange = e => { if (!discard()) { e.target.value = draft.event_id || ''; return; } openEvent(events.find(x => x.event_id === e.target.value)); };
  $('#ev-new').onclick = () => {
    if (!discard()) return;
    const d = UD.demoEvent();
    tab = 'Acara';
    openEvent({ ...d, event_id: '', slug: '', title: '', subtitle: '', event_datetime: '', owner_wa_private: '', is_active: false, content: { sessions: [], hosts: [], gifts: [], rundown: [], co_hosts: [], gallery: [] } });
  };
  $('#ev-dup').onclick = () => run(async () => { if (!draft?.event_id || !discard()) return; const r = await api('events.duplicate', { event_id: draft.event_id }); await reload(r.event_id); toast('Acara diduplikasi'); });
  $('#ev-del').onclick = () => run(async () => {
    if (!draft?.event_id || !confirm(`Hapus "${draft.title}" beserta semua tamu dan ucapannya?`)) return;
    await api('events.delete', { event_id: draft.event_id }); setDirty(false); await reload(); toast('Acara dihapus');
  });
  $('#save').onclick = () => run(async () => {
    const btn = $('#save'); btn.disabled = true;
    try { const r = await api('events.save', { event: draft }); await reload(r.event_id); toast('Acara disimpan'); }
    finally { btn.disabled = false; }
  });

  async function enter() {
    await api('login');
    themes = await api('themes.list');
    if (!themes.length) themes = UD.PRESETS;
    store.set('ud_token', token, 'sessionStorage');
    $('#login').hidden = true; $('#panel').hidden = false; $('#logout').hidden = false;
    await reload(store.get('ud_event_id'));
  }
  $('#login').onsubmit = async e => {
    e.preventDefault(); token = $('#token').value.trim(); $('#login-msg').textContent = 'Memeriksa…';
    try { await enter(); } catch (err) { $('#login-msg').textContent = err.message; }
  };
  $('#logout').onclick = () => { try { sessionStorage.removeItem('ud_token'); } catch {} setDirty(false); location.reload(); };
  if (token && Api.ready()) enter().catch(e => $('#login-msg').textContent = e.message);
})();
