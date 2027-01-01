/* Util bersama: DOM aman, tema (CSS variables), data bawaan */
(() => {
  const UD = window.UD = {};
  UD.EVENT_TYPES = [
    ['Pernikahan', 'keluarga'], ['Khitanan', 'keluarga'], ['Aqiqah', 'keagamaan'], ['Ulang Tahun', 'keluarga'], ['Wisuda', 'formal'],
    ['Halal Bihalal / Bukber', 'keagamaan'], ['Tasyakuran', 'sosial'], ['Seminar / Grand Opening', 'formal'], ['Acara Adat / Custom', 'tradisi']
  ];
  UD.SECTIONS = { hero: 'Hero', profile: 'Profil', countdown: 'Hitung Mundur', schedule: 'Jadwal', rundown: 'Susunan Acara', cohosts: 'Turut Mengundang', gallery: 'Galeri', video: 'Video & Live', gift: 'Amplop & Kado', rsvp: 'RSVP', qr: 'QR Tamu', wishes: 'Ucapan', closing: 'Penutup' };
  UD.FEATURES = { rsvp: 'RSVP', maps: 'Google Maps', calendar: 'Simpan ke Kalender', gallery: 'Galeri Foto', video: 'Video', livestream: 'Live Streaming', autoscroll: 'Auto-Scroll', gift: 'Amplop & Kado', qr: 'QR Check-in', wishes: 'Buku Ucapan', reply: 'Balas Ucapan', audio: 'Musik Latar' };
  UD.FONTS = ['Playfair Display', 'Cormorant Garamond', 'DM Serif Display', 'Great Vibes', 'Lora', 'Inter', 'Poppins'];
  UD.COLORS = { primary_color: 'Utama', secondary_color: 'Sekunder', accent_color: 'Aksen', bg_color: 'Latar', surface_color: 'Kartu', text_color: 'Teks' };
  UD.TZ = { 'Asia/Jakarta': [7, 'WIB'], 'Asia/Makassar': [8, 'WITA'], 'Asia/Jayapura': [9, 'WIT'] };

  const T = (slug, name, category, p, s, a, bg, sf, tx, fh, fb, r) => ({ slug, name, category, theme: { primary_color: p, secondary_color: s, accent_color: a, bg_color: bg, surface_color: sf, text_color: tx, font_heading: fh, font_body: fb, radius_style: r, ornament_url: '' } });
  UD.PRESETS = [
    T('elegan-grey','Elegan-Grey','elegan,formal','#4a4e57','#8b909a','#b8976a','#f3f3f4','#ffffff','#25272c','Playfair Display','Inter','soft'),
    T('black-java','Black-Java','tradisi,gelap','#d4a95a','#8c6a34','#f0d79a','#15110d','#221b14','#f4ead8','Cormorant Garamond','Lora','none'),
    T('elegan-gold','Elegan-Gold','elegan,keagamaan','#9a7528','#c9a85c','#6f5215','#fbf7ee','#ffffff','#3a2f1b','Cormorant Garamond','Lora','round'),
    T('luxury-silver','Luxury-Silver','elegan,formal','#6b7785','#aab4c0','#3f4a58','#eef1f5','#ffffff','#1f2733','Playfair Display','Inter','soft'),
    T('blue-flowers','Blue-Flowers','floral,keluarga','#2f5d9b','#7fa6d9','#d98fa6','#f2f6fc','#ffffff','#1d2b45','Great Vibes','Lora','round'),
    T('botanical-nature','Botanical-Nature','floral,keagamaan,keluarga','#3f6b47','#8fae83','#b5793f','#f4f6ef','#ffffff','#233026','Cormorant Garamond','Lora','round'),
    T('editorial-minimal','Editorial-Minimal','modern,formal,sosial','#111111','#666666','#c2410c','#fafaf7','#ffffff','#141414','DM Serif Display','Inter','none'),
    T('dark-modern','Dark-Modern','modern,gelap,sosial','#7c9cff','#a78bfa','#34d399','#0d1017','#171c27','#e8ecf5','Poppins','Inter','pill')
  ];

  UD.$ = (s, root = document) => root.querySelector(s);
  /* el('div', {class:'x', onclick}, 'teks', child) — string selalu jadi text node (anti-XSS) */
  UD.el = (tag, attrs = {}, ...kids) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v === null || v === undefined || v === false) continue;
      if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
      else if (k === 'value') n.value = v;
      else n.setAttribute(k, v === true ? '' : v);
    }
    n.append(...kids.flat().filter(x => x !== null && x !== undefined && x !== false));
    return n;
  };
  UD.safeUrl = u => /^https:\/\/[^\s"'<>\\]+$/i.test(u || '') ? u : '';

  UD.applyTheme = (theme = {}, slug = '') => {
    const root = document.documentElement;
    Object.keys(UD.COLORS).forEach(k => {
      const v = theme[k], name = '--theme-' + k.replace('_color', '');
      /^#[0-9a-f]{6}$/i.test(v) ? root.style.setProperty(name, v) : root.style.removeProperty(name);
    });
    for (const [key, name] of [['font_heading', '--theme-font-heading'], ['font_body', '--theme-font-body']]) {
      if (UD.FONTS.includes(theme[key])) root.style.setProperty(name, `"${theme[key]}"`); else root.style.removeProperty(name);
    }
    root.dataset.radius = theme.radius_style || 'soft';
    root.dataset.theme = slug;
    const orn = UD.safeUrl(theme.ornament_url);
    root.style.setProperty('--theme-ornament', orn ? `url("${orn}")` : 'none');
  };

  UD.toDate = (local, tz) => {
    if (!local) return null;
    const off = (UD.TZ[tz] || UD.TZ['Asia/Jakarta'])[0];
    const d = new Date(`${local}:00+0${off}:00`);
    return isNaN(d) ? null : d;
  };
  UD.formatDate = (local, tz, withTime = true) => {
    const d = UD.toDate(local, tz);
    if (!d) return '';
    const zone = UD.TZ[tz] ? tz : 'Asia/Jakarta';
    const date = new Intl.DateTimeFormat('id-ID', { timeZone: zone, weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(d);
    return withTime ? `${date}, pukul ${local.slice(11, 16)} ${UD.TZ[zone][1]}` : date;
  };

  let toastTimer;
  UD.toast = msg => {
    let t = UD.$('.toast');
    if (!t) document.body.append(t = UD.el('div', { class: 'toast', role: 'status' }));
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
  };
  UD.copy = async (text, msg = 'Disalin') => {
    try { await navigator.clipboard.writeText(text); }
    catch { const a = UD.el('textarea', { value: text }); document.body.append(a); a.select(); document.execCommand('copy'); a.remove(); }
    UD.toast(msg);
  };
  UD.loadScript = src => new Promise((ok, no) => {
    if (UD.$(`script[src="${src}"]`)?.dataset.done) return ok();
    const s = UD.el('script', { src });
    s.onload = () => { s.dataset.done = 1; ok(); };
    s.onerror = () => { s.remove(); no(new Error('Gagal memuat pustaka.')); };
    document.head.append(s);
  });
  UD.store = {
    get: (k, s = 'localStorage') => { try { return window[s].getItem(k); } catch { return null; } },
    set: (k, v, s = 'localStorage') => { try { window[s].setItem(k, v); } catch {} }
  };

  UD.demoEvent = () => ({
    slug: 'demo', event_type: 'Pernikahan', title: 'Raka & Sinta', subtitle: 'Walimatul ‘Ursy', event_datetime: '2027-06-12T09:00', timezone: 'Asia/Jakarta', audio_url: '',
    theme: UD.PRESETS[2].theme,
    sections: Object.keys(UD.SECTIONS).map(id => ({ id, enabled: true })),
    features: Object.fromEntries(Object.keys(UD.FEATURES).map(f => [f, true])),
    content: {
      greeting: 'Dengan memohon rahmat dan ridha Allah SWT, kami mengundang Bapak/Ibu/Saudara/i untuk hadir di hari bahagia kami.',
      quote: '', closing: 'Merupakan kehormatan bagi kami apabila Anda berkenan hadir dan memberi doa restu.',
      hosts: [{ name: 'Raka Pratama', role: 'Putra dari Bapak Hadi & Ibu Ratna', photo: '' }, { name: 'Sinta Maharani', role: 'Putri dari Bapak Surya & Ibu Dewi', photo: '' }],
      sessions: [
        { name: 'Akad Nikah', start: '2027-06-12T09:00', end: '2027-06-12T10:30', venue: 'Masjid Raya', address: 'Jl. Contoh No. 1', maps_url: 'https://maps.google.com' },
        { name: 'Resepsi', start: '2027-06-12T11:00', end: '2027-06-12T14:00', venue: 'Gedung Serbaguna', address: 'Jl. Contoh No. 2', maps_url: 'https://maps.google.com' }
      ],
      rundown: [{ time: '09.00', title: 'Akad nikah' }, { time: '11.00', title: 'Resepsi & ramah tamah' }],
      co_hosts: ['Keluarga Besar H. Ahmad', 'Keluarga Besar Bapak Suwarno'], gallery: [], video_url: '', livestream_url: '',
      gifts: [{ bank: 'Bank Contoh', number: '1234567890', holder: 'Sinta Maharani' }], gift_address: 'Jl. Contoh No. 2 (a.n. Sinta)'
    }
  });
})();
