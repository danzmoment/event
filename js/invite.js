/* Halaman undangan publik */
(() => {
  const { $, el, toast, copy, safeUrl, formatDate, toDate } = UD;
  const q = new URLSearchParams(location.search);
  const slug = q.get('event') || 'demo', to = q.get('to') || '';
  const isDemo = slug === 'demo', isPreview = q.has('preview');
  const app = $('#app'), gate = $('#gate');
  let ev, guest, audio, timer, scrolling = false, frame;

  const device = UD.store.get('ud_device') || Math.random().toString(36).slice(2);
  UD.store.set('ud_device', device);

  const titleCase = s => s.replace(/[-_+]+/g, ' ').trim().slice(0, 80).replace(/\b\w/g, c => c.toUpperCase());
  const guestName = () => guest?.name || (to ? titleCase(to) : 'Tamu Undangan');
  const block = (id, title, ...kids) => el('section', { class: 'block', id: 'b-' + id }, title && el('h2', {}, title), ...kids);
  const sessions = () => {
    const all = (ev.content.sessions || []).map((s, i) => {
      const link = /^https?:\/\//i.test(s.address || '');
      return { ...s, n: i + 1, address: link ? '' : s.address, maps_url: s.maps_url || (link ? s.address : '') };
    });
    const n = Number(guest?.session || q.get('sesi') || 0);
    const mine = all.filter(s => s.n === n);
    return mine.length ? mine : all;
  };

  /* ---- Kalender ---- */
  const stamp = d => d.toISOString().replace(/[-:]|\.\d{3}/g, '');
  function range(s) {
    const a = toDate(s.start || ev.event_datetime, ev.timezone);
    if (!a) return null;
    let b = toDate(s.end, ev.timezone);
    if (!b || b <= a) b = new Date(+a + 2 * 36e5);
    return [a, b];
  }
  function googleLink(s) {
    const [a, b] = range(s);
    return 'https://calendar.google.com/calendar/render?' + new URLSearchParams({ action: 'TEMPLATE', text: `${ev.title} - ${s.name}`, dates: `${stamp(a)}/${stamp(b)}`, location: [s.venue, s.address].filter(Boolean).join(', ') });
  }
  function downloadIcs(s) {
    const [a, b] = range(s);
    const esc = v => String(v || '').replace(/([\\;,])/g, '\\$1').replace(/\r?\n/g, '\\n');
    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Undangan Digital//ID', 'BEGIN:VEVENT', `UID:${ev.slug}-${s.n}@undangan`, `DTSTAMP:${stamp(new Date())}`, `DTSTART:${stamp(a)}`, `DTEND:${stamp(b)}`, `SUMMARY:${esc(ev.title + ' - ' + s.name)}`, `LOCATION:${esc([s.venue, s.address].filter(Boolean).join(', '))}`, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    const link = el('a', { href: URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })), download: `${ev.slug}.ics` });
    link.click(); setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  }

  function mapFrame(s) {
    const c = /(?:@|!3d|[?&]q=)(-?\d+\.\d+)(?:,|!4d)(-?\d+\.\d+)/.exec(s.maps_url || '');
    const query = c ? `${c[1]},${c[2]}` : [s.venue, s.address].filter(Boolean).join(', ');
    return query ? el('iframe', { class: 'video', src: 'https://maps.google.com/maps?' + new URLSearchParams({ q: query, z: 16, output: 'embed' }), title: 'Peta lokasi ' + (s.name || 'acara'), loading: 'lazy' }) : null;
  }

  function countdown() {
    const target = toDate(ev.event_datetime, ev.timezone);
    if (!target) return null;
    const cells = ['Hari', 'Jam', 'Menit', 'Detik'].map(l => { const b = el('strong', {}, '0'); return [b, el('div', {}, b, el('span', {}, l))]; });
    const box = el('div', { class: 'countdown' }, cells.map(c => c[1]));
    const tick = () => {
      let s = Math.max(0, Math.floor((target - Date.now()) / 1000));
      [86400, 3600, 60, 1].forEach((u, i) => { cells[i][0].textContent = Math.floor(s / u); s %= u; });
    };
    clearInterval(timer); tick(); timer = setInterval(tick, 1000);
    return box;
  }

  function embed(url) {
    const yt = /(?:youtube\.com\/(?:watch\?v=|live\/|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/.exec(url);
    const vm = /vimeo\.com\/(\d+)/.exec(url);
    const src = yt ? `https://www.youtube-nocookie.com/embed/${yt[1]}` : vm ? `https://player.vimeo.com/video/${vm[1]}` : '';
    return src ? el('iframe', { class: 'video', src, title: 'Video acara', loading: 'lazy', allowfullscreen: true, referrerpolicy: 'strict-origin-when-cross-origin' }) : null;
  }

  function lightbox(url) {
    const d = el('dialog', { class: 'lightbox', onclick: () => d.close(), onclose: () => d.remove() }, el('img', { src: url, alt: 'Foto galeri' }), el('button', { class: 'btn' }, 'Tutup'));
    document.body.append(d); d.showModal();
  }

  /* ---- Blok ---- */
  const builders = {
    hero: () => block('hero', '', el('div', { class: 'arch' },
      el('p', { class: 'eyebrow' }, ev.event_type), el('h1', {}, ev.title), ev.subtitle && el('p', {}, ev.subtitle),
      el('p', { class: 'date' }, formatDate(ev.event_datetime, ev.timezone, false)))),
    profile: () => {
      const c = ev.content;
      if (!c.greeting && !c.quote && !c.hosts?.length) return null;
      return block('profile', '', c.greeting && el('p', {}, c.greeting), c.quote && el('blockquote', {}, c.quote),
        el('div', { class: 'hosts' }, (c.hosts || []).map(h => el('article', {},
          safeUrl(h.photo) && el('img', { src: h.photo, alt: h.name, loading: 'lazy' }), el('h3', {}, h.name), el('p', { class: 'muted' }, h.role)))));
    },
    countdown: () => { const box = countdown(); return box && block('countdown', 'Menuju Hari Acara', box); },
    schedule: () => sessions().length ? block('schedule', 'Jadwal Acara', sessions().map(s => el('article', { class: 'card' },
      el('h3', {}, s.name || 'Acara'), el('p', {}, formatDate(s.start, ev.timezone)),
      s.venue && el('p', {}, el('strong', {}, s.venue)), s.address && el('p', { class: 'muted' }, s.address),
      ev.features.maps && mapFrame(s),
      el('div', { class: 'row' },
        ev.features.maps && safeUrl(s.maps_url) && el('a', { class: 'btn', href: s.maps_url, target: '_blank', rel: 'noopener' }, 'Buka di Google Maps'),
        ev.features.calendar && range(s) && el('button', { class: 'btn ghost', onclick: () => downloadIcs(s) }, 'Simpan (.ics)'),
        ev.features.calendar && range(s) && el('a', { class: 'btn ghost', href: googleLink(s), target: '_blank', rel: 'noopener' }, 'Google Calendar'))))) : null,
    rundown: () => ev.content.rundown?.length ? block('rundown', 'Susunan Acara', el('ol', { class: 'rundown' },
      ev.content.rundown.map(r => el('li', {}, el('time', {}, r.time), el('span', {}, r.title))))) : null,
    cohosts: () => ev.content.co_hosts?.length ? block('cohosts', 'Turut Mengundang', el('ul', { class: 'plain' }, ev.content.co_hosts.map(n => el('li', {}, n)))) : null,
    gallery: () => {
      const urls = (ev.content.gallery || []).filter(safeUrl);
      return ev.features.gallery && urls.length ? block('gallery', 'Galeri', el('div', { class: 'gallery' }, urls.map((u, i) =>
        el('button', { onclick: () => lightbox(u), 'aria-label': `Perbesar foto ${i + 1}` }, el('img', { src: u, alt: `Foto ${i + 1}`, loading: 'lazy' }))))) : null;
    },
    video: () => {
      const v = ev.features.video && safeUrl(ev.content.video_url), live = ev.features.livestream && safeUrl(ev.content.livestream_url);
      return v || live ? block('video', 'Video & Siaran Langsung', v && (embed(v) || el('a', { class: 'btn ghost', href: v, target: '_blank', rel: 'noopener' }, 'Tonton Video')),
        live && el('a', { class: 'btn', href: live, target: '_blank', rel: 'noopener' }, 'Tonton Live Streaming')) : null;
    },
    gift: () => {
      const c = ev.content;
      if (!ev.features.gift || (!c.gifts?.length && !c.gift_address)) return null;
      return block('gift', 'Amplop Digital & Kado',
        (c.gifts || []).map(g => el('article', { class: 'card' }, el('p', { class: 'muted' }, g.bank), el('p', { class: 'account' }, g.number), el('p', {}, 'a.n. ' + g.holder),
          el('button', { class: 'btn ghost', onclick: () => copy(g.number, 'Nomor disalin') }, 'Salin Nomor'))),
        c.gift_address && el('article', { class: 'card' }, el('p', { class: 'muted' }, 'Alamat kirim kado'), el('p', {}, c.gift_address),
          el('button', { class: 'btn ghost', onclick: () => copy(c.gift_address, 'Alamat disalin') }, 'Salin Alamat')));
    },
    rsvp: () => {
      if (!ev.features.rsvp) return null;
      if (!guest && !isDemo) return block('rsvp', 'Konfirmasi Kehadiran', el('p', { class: 'muted' }, 'Buka tautan undangan pribadi Anda untuk mengisi RSVP.'));
      const max = guest?.max_pax || 2;
      const pax = el('input', { type: 'number', name: 'pax', min: 1, max, value: Number(guest?.pax_count) || 1 });
      const status = el('select', { name: 'status', required: true }, [['', 'Pilih…'], ['hadir', 'Hadir'], ['tidak', 'Tidak hadir'], ['ragu', 'Masih ragu']].map(([v, t]) => el('option', { value: v }, t)));
      status.value = guest?.rsvp_status || '';
      return block('rsvp', 'Konfirmasi Kehadiran', el('form', { class: 'card', onsubmit: e => submit(e, 'rsvp', { status: status.value, pax: pax.value }, () => 'Terima kasih, konfirmasi tersimpan.') },
        el('label', {}, 'Kehadiran', status), el('label', {}, `Jumlah orang (maks. ${max})`, pax), honeypot(), el('button', { class: 'btn' }, 'Kirim Konfirmasi')));
    },
    qr: () => {
      if (!ev.features.qr || !(guest?.qr_token || isDemo)) return null;
      const holder = el('div', { class: 'qr' }, el('p', {}, 'Memuat QR…'));
      const token = guest?.qr_token || 'DEMO-QR';
      UD.loadScript('https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js').then(() => {
        const qr = qrcode(0, 'M'); qr.addData(token); qr.make();
        holder.replaceChildren(el('img', { src: qr.createDataURL(7, 16), alt: 'QR check-in ' + guestName() }));
      }).catch(() => holder.replaceChildren(el('p', {}, 'Kode check-in: ' + token)));
      return block('qr', 'QR Check-in', el('p', {}, 'Tunjukkan kode ini di meja penerima tamu.'), holder, el('p', {}, el('strong', {}, guestName())));
    },
    wishes: () => {
      if (!ev.features.wishes) return null;
      const list = el('div'), pager = el('div', { class: 'row' });
      const name = el('input', { name: 'name', required: true, maxlength: 80, value: guest?.name || (to ? guestName() : ''), readonly: !!guest });
      const msg = el('textarea', { name: 'message', required: true, maxlength: 500, rows: 3 });
      const node = block('wishes', 'Ucapan & Doa', el('form', { class: 'card', onsubmit: e => submit(e, 'wish', { name: name.value, message: msg.value, device }, r => { msg.value = ''; if (r.approved) loadWishes(list, pager, 1); return r.approved ? 'Ucapan terkirim.' : 'Ucapan terkirim, menunggu persetujuan.'; }) },
        el('label', {}, 'Nama', name), el('label', {}, 'Ucapan', msg), honeypot(), el('button', { class: 'btn' }, 'Kirim Ucapan')), list, pager);
      loadWishes(list, pager, 1);
      return node;
    },
    closing: () => block('closing', '', ev.content.closing && el('p', {}, ev.content.closing), el('h2', {}, ev.title))
  };

  const honeypot = () => el('input', { class: 'hp', name: 'website', tabindex: -1, autocomplete: 'off', 'aria-hidden': 'true' });

  async function submit(e, action, data, done) {
    e.preventDefault();
    const btn = e.target.querySelector('button');
    if (isDemo) return toast('Mode demo: data tidak disimpan');
    btn.disabled = true;
    try { toast(done(await Api.post(action, { ...data, slug, to, website: e.target.elements.website.value }))); }
    catch (err) { toast(err.message); }
    finally { btn.disabled = false; }
  }

  async function loadWishes(list, pager, page) {
    let r;
    if (isDemo) r = { page: 1, pages: 1, items: [{ guest_name: 'Budi', message: 'Selamat, semoga menjadi keluarga sakinah.', admin_reply: 'Terima kasih, Mas Budi!' }] };
    else try { r = await Api.get('wishes', { slug, page }); } catch (e) { list.textContent = e.message; return; }
    list.replaceChildren(...(r.items.length ? r.items.map(w => el('article', { class: 'wish' }, el('strong', {}, w.guest_name), el('p', {}, w.message),
      w.admin_reply && el('p', { class: 'reply' }, 'Balasan: ' + w.admin_reply))) : [el('p', { class: 'muted' }, 'Jadilah yang pertama mengirim ucapan.')]));
    pager.replaceChildren();
    if (r.pages > 1) pager.append(
      el('button', { class: 'btn ghost', disabled: r.page <= 1, onclick: () => loadWishes(list, pager, r.page - 1) }, 'Sebelumnya'),
      el('span', {}, `${r.page} / ${r.pages}`),
      el('button', { class: 'btn ghost', disabled: r.page >= r.pages, onclick: () => loadWishes(list, pager, r.page + 1) }, 'Berikutnya'));
  }

  /* ---- Auto-scroll & audio ---- */
  function setScroll(on) {
    scrolling = on; cancelAnimationFrame(frame);
    const b = $('#scroll-btn'); b.setAttribute('aria-pressed', String(on)); b.textContent = on ? 'Jeda Scroll' : 'Auto Scroll';
    let last = performance.now(), acc = 0;
    const step = now => {
      acc += Math.min(now - last, 100) * 0.04; last = now;
      const px = Math.floor(acc);
      if (px) { window.scrollBy({ top: px, behavior: 'instant' }); acc -= px; }
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2) return setScroll(false);
      frame = requestAnimationFrame(step);
    };
    if (on) frame = requestAnimationFrame(step);
  }
  ['wheel', 'touchstart'].forEach(t => addEventListener(t, e => { if (scrolling && !e.target.closest?.('.dock')) setScroll(false); }, { passive: true }));

  function render() {
    UD.applyTheme(ev.theme, isDemo ? q.get('theme') || '' : '');
    document.title = ev.title + ' — Undangan';
    $('#gate-type').textContent = ev.event_type;
    $('#gate-title').textContent = ev.title;
    $('#gate-name').textContent = guestName();
    app.replaceChildren(...ev.sections.filter(s => s.enabled && builders[s.id]).map(s => builders[s.id]()).filter(Boolean));
    UD.decorate(ev);
    $('#scroll-btn').hidden = !ev.features.autoscroll;
    $('#audio-btn').hidden = !(ev.features.audio && safeUrl(ev.audio_url));
  }

  function open() {
    gate.hidden = true; app.hidden = false; $('.dock').hidden = false; if ($('.tabbar')) $('.tabbar').hidden = false; document.body.classList.remove('locked');
    if (ev.features.audio && safeUrl(ev.audio_url) && !isPreview) {
      audio = audio || new Audio(ev.audio_url); audio.loop = true;
      audio.play().then(() => $('#audio-btn').setAttribute('aria-pressed', 'true')).catch(() => {});
    }
  }
  $('#open').onclick = open;
  $('#scroll-btn').onclick = () => setScroll(!scrolling);
  $('#audio-btn').onclick = () => {
    audio = audio || new Audio(ev.audio_url); audio.loop = true;
    const play = audio.paused;
    play ? audio.play().catch(() => toast('Audio tidak bisa diputar')) : audio.pause();
    $('#audio-btn').setAttribute('aria-pressed', String(play));
  };

  async function init() {
    try {
      if (isDemo) {
        ev = UD.demoEvent();
        const preset = UD.PRESETS.find(p => p.slug === q.get('theme'));
        if (preset) ev.theme = preset.theme;
        else if (q.get('theme') && Api.ready()) {
          const t = (await Api.get('themes')).find(x => x.slug === q.get('theme'));
          if (t) ev.theme = t.theme;
        }
        UD.nusantara.fillText(ev, q.get('agama'));
      } else {
        const r = await Api.get('event', { slug, to });
        ev = r.event; guest = r.guest;
      }
      render(); $('#open').disabled = false;
    } catch (e) {
      $('#gate-title').textContent = 'Undangan tidak tersedia';
      $('#gate-name').textContent = e.message;
    }
  }

  if (isPreview) {
    addEventListener('message', e => {
      if (e.origin !== location.origin || e.data?.type !== 'preview') return;
      ev = e.data.event; guest = null; render(); open();
    });
  }
  init().then(() => { if (isPreview) { open(); parent.postMessage({ type: 'preview-ready' }, location.origin); } });
})();
