/* Tema adat (tampilan) dan teks agama. Keduanya dipilih terpisah agar bisa dikombinasikan. */
(() => {
  // slug: [nama, utama, emas/aksen terang, aksen gelap, latar, motif SVG 40x40]
  const ADAT = {
    walnut: ['Jawa Walnut', '#4a3426', '#b9935a', '#6b4a22', '#efe6d8', 'M20 6C26 14 30 20 20 34C10 20 14 14 20 6M0 20h6M34 20h6'],
    minang: ['Minangkabau', '#52101a', '#d4a24c', '#7a4e12', '#f3eee2', 'M0 40L20 8L40 40M10 40L20 24L30 40'],
    jawa: ['Jawa', '#3b2618', '#c9a45c', '#6e4a1e', '#f4ecdc', 'M20 2Q30 12 20 20Q10 12 20 2M20 38Q30 28 20 20Q10 28 20 38M2 20Q12 10 20 20Q12 30 2 20M38 20Q28 10 20 20Q28 30 38 20'],
    sunda: ['Sunda', '#24503f', '#c8b273', '#5c4d1c', '#f3f5ec', 'M0 30Q10 10 20 30T40 30M0 14Q10 -6 20 14T40 14'],
    betawi: ['Betawi', '#0f5a57', '#f0b43c', '#a33b20', '#fff6e6', 'M0 0L10 14L20 0L30 14L40 0M10 24a4 4 0 1 0 .1 0M30 24a4 4 0 1 0 .1 0'],
    batak: ['Batak', '#1c1414', '#d8453a', '#8e1f19', '#f5efe6', 'M0 20L10 10L20 20L30 10L40 20M0 30L10 20L20 30L30 20L40 30'],
    bali: ['Bali', '#5a1e14', '#e0ac3a', '#80550a', '#faf0da', 'M20 4L26 14L36 20L26 26L20 36L14 26L4 20L14 14ZM20 14a6 6 0 1 0 .1 0'],
    bugis: ['Bugis–Makassar', '#3f1650', '#d9b15a', '#765410', '#f6f0f7', 'M0 0L40 40M40 0L0 40M20 0V40M0 20H40'],
    melayu: ['Melayu', '#0d4a38', '#dbb64d', '#6f5608', '#f5f3e4', 'M20 4L24 16L36 20L24 24L20 36L16 24L4 20L16 16Z'],
    aceh: ['Aceh', '#181b18', '#d9ab2b', '#7c1d24', '#f7f1df', 'M20 2L38 20L20 38L2 20ZM20 12L28 20L20 28L12 20Z'],
    palembang: ['Palembang', '#6d1230', '#e4bc5e', '#7c5a0c', '#fbf0e6', 'M20 6a7 7 0 1 0 .1 0M20 20a7 7 0 1 0 .1 0M6 13a7 7 0 1 0 .1 0M34 13a7 7 0 1 0 .1 0'],
    banjar: ['Banjar', '#5b1746', '#d7b255', '#735300', '#f8eff2', 'M0 20Q20 0 40 20Q20 40 0 20M20 10V30'],
    dayak: ['Dayak', '#14231c', '#e0a526', '#8a2d13', '#f4ecd9', 'M20 20C20 8 36 8 36 20C36 30 26 30 26 22M20 20C20 32 4 32 4 20C4 10 14 10 14 18'],
    ambon: ['Ambon–Maluku', '#103a5c', '#d8b466', '#73560f', '#eef4f6', 'M0 20a10 10 0 0 1 20 0a10 10 0 0 1 20 0M0 40a10 10 0 0 1 20 0a10 10 0 0 1 20 0'],
    papua: ['Papua', '#33170e', '#e08a2c', '#8a4308', '#f6ead8', 'M20 2V38M20 10L8 4M20 10L32 4M20 22L6 16M20 22L34 16M20 34L10 28M20 34L30 28'],
    tionghoa: ['Tionghoa', '#8c0f12', '#eec15a', '#805b00', '#fff4e4', 'M4 4H36V36H12V12H28V28H20V20']
  };
  // [nama, sebutan nikah, salam buka, salam tutup, sambutan, sumber kutipan]
  const AGAMA = {
    umum: ['Umum / Lintas Agama', 'Resepsi Pernikahan', 'Salam sejahtera bagi kita semua', 'Hormat kami', 'Dengan penuh sukacita, kami mengundang Bapak/Ibu/Saudara/i untuk hadir di acara kami.', ''],
    islam: ['Islam', 'Walimatul ‘Ursy', 'Assalamu’alaikum Warahmatullahi Wabarakatuh', 'Wassalamu’alaikum Warahmatullahi Wabarakatuh', 'Dengan memohon rahmat dan ridha Allah SWT, kami mengundang Bapak/Ibu/Saudara/i untuk hadir di acara kami.', 'QS. Ar-Rum: 21'],
    kristen: ['Kristen Protestan', 'Pemberkatan Nikah', 'Salam sejahtera dalam kasih Tuhan Yesus Kristus', 'Tuhan Yesus memberkati', 'Dengan penuh syukur atas kasih karunia Tuhan, kami mengundang Bapak/Ibu/Saudara/i untuk hadir di acara kami.', 'Matius 19:6'],
    katolik: ['Katolik', 'Sakramen Perkawinan', 'Salam damai dalam kasih Kristus', 'Berkah Dalem', 'Dengan penuh syukur atas berkat Tuhan, kami mengundang Bapak/Ibu/Saudara/i untuk hadir di acara kami.', 'Matius 19:6'],
    hindu: ['Hindu', 'Pawiwahan', 'Om Swastiastu', 'Om Santih, Santih, Santih, Om', 'Atas asung kertha wara nugraha Ida Sang Hyang Widhi Wasa, kami mengundang Bapak/Ibu/Saudara/i untuk hadir di acara kami.', ''],
    buddha: ['Buddha', 'Pemberkahan Pernikahan', 'Namo Buddhaya', 'Sadhu, sadhu, sadhu', 'Dengan berkah Sang Tiratana, kami mengundang Bapak/Ibu/Saudara/i untuk hadir di acara kami.', ''],
    khonghucu: ['Khonghucu', 'Li Yuan Pernikahan', 'Wei De Dong Tian', 'Xian You Yi De', 'Dengan rahmat Tian Yang Maha Esa, kami mengundang Bapak/Ibu/Saudara/i untuk hadir di acara kami.', '']
  };
  const theme = (slug, agama = '') => { const [, p, s, a, bg] = ADAT[slug]; return { primary_color: p, secondary_color: s, accent_color: a, bg_color: bg, surface_color: '#fffdf8', text_color: '#2b1d18', font_heading: 'Great Vibes', font_body: 'Lora', radius_style: 'soft', ornament_url: '', motif: slug, agama }; };
  const presets = Object.keys(ADAT).map(slug => ({ slug: 'adat-' + slug, name: 'Adat ' + ADAT[slug][0], category: 'tradisi,adat,keluarga', theme: theme(slug) }));
  Object.keys(ADAT).forEach(k => presets.push({ slug: 'ruang-' + k, name: 'Interaktif ' + ADAT[k][0], category: 'tradisi,adat,keluarga', theme: { ...theme(k), motif: 'ruang' + k } }));
  UD.PRESETS.push(...presets);

  const base = UD.applyTheme;
  UD.applyTheme = (t = {}, slug = '') => {
    base(t, slug);
    const key = (t.motif || '').replace(/^ruang/, ''), root = document.documentElement, m = ADAT[key];
    root.dataset.mode = m && key !== t.motif ? 'ruang' : '';
    root.dataset.layout = m ? 'nusantara' : '';
    root.dataset.motif = key;
    const svg = m && `<svg xmlns='http://www.w3.org/2000/svg' width='40' height='40'><path d='${m[5]}' fill='none' stroke='${t.secondary_color || m[2]}' stroke-width='1.5'/></svg>`;
    root.style.setProperty('--motif', m ? `url("data:image/svg+xml,${encodeURIComponent(svg)}")` : 'none');
  };

  const fillText = (ev, key) => {
    const a = AGAMA[key]; if (!a) return;
    ev.theme = { ...ev.theme, agama: key };
    ev.content.greeting = a[4];
    ev.content.quote = ev.event_type === 'Pernikahan' ? a[5] : '';
    if (ev.event_type === 'Pernikahan') ev.subtitle = a[1];
  };

  UD.nusantara = { ADAT, AGAMA, theme, presets, fillText };

  /* Foto galeri masuk dari luar, bergantian kiri dan kanan */
  let watcher;
  const slideGallery = app => {
    watcher?.disconnect();
    const section = app.querySelector('#b-gallery');
    if (!section || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    section.style.overflow = 'hidden';
    const photos = [...section.querySelectorAll('.gallery button')];
    watcher = new IntersectionObserver(entries => entries.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      watcher.unobserve(target);
      const side = photos.indexOf(target) % 2 ? 1 : -1;
      target.style.opacity = '';
      target.animate([
        { opacity: 0, transform: `translateX(${side * 110}%) rotate(${side * 8}deg)` },
        { opacity: 1, transform: 'none' }
      ], { duration: 1200, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' });
    }), { threshold: .15 });
    photos.forEach(p => { p.style.opacity = '0'; watcher.observe(p); });
  };

  /* Nuansa video: tirai, gulir otomatis, kelopak jatuh, isi muncul bergantian */
  let reveal;
  const cinema = app => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const { el, $ } = UD, open = $('#open');
    reveal?.disconnect();
    if ('IntersectionObserver' in window) {
      reveal = new IntersectionObserver(entries => entries.filter(e => e.isIntersecting).forEach(({ target }, i) => {
        reveal.unobserve(target);
        target.style.opacity = '';
        target.animate([{ opacity: 0, transform: 'translateY(40px) scale(.94)' }, { opacity: 1, transform: 'none' }], { duration: 1100, delay: i * 250, easing: 'ease-out', fill: 'backwards' });
      }), { threshold: .1 });
      app.querySelectorAll('.block:not(#b-gallery) > *').forEach(n => { n.style.opacity = '0'; reveal.observe(n); });
    }
    if (open.dataset.cinema) return;
    open.dataset.cinema = '1';
    open.addEventListener('click', () => {
      const curtain = el('div', { class: 'curtain', 'aria-hidden': 'true' }, el('i'), el('i'));
      const petals = el('div', { class: 'petals', 'aria-hidden': 'true' }, Array.from({ length: 14 }, (_, i) =>
        el('i', { style: `left:${(i * 73) % 100}%;animation-delay:-${(i * 1.7) % 11}s;animation-duration:${9 + i % 5}s` })));
      document.body.append(curtain, petals);
      setTimeout(() => curtain.remove(), 1900);
      setTimeout(() => {
        const b = $('#scroll-btn');
        if (!b.hidden && b.getAttribute('aria-pressed') !== 'true') b.click();
      }, 2800);
    });
  };

  /* Tema interaktif: rumah adat, tiap tombol membuka satu bagian undangan */
  const ATAP = {
    minang: 'M10 30Q45 105 100 90Q125 85 140 45Q150 80 160 80T180 45Q195 85 220 90Q275 105 310 30Q295 120 270 130H50Q25 120 10 30',
    jawa: 'M20 130L90 95H115L135 40H185L205 95H230L300 130Z', sunda: 'M20 130L160 45L300 130ZM160 45L135 20M160 45L185 20',
    batak: 'M25 25Q160 125 295 10L270 130H50Z', bali: 'M105 40L160 15L215 40ZM80 82L160 48L240 82ZM40 130L160 90L280 130Z',
    bugis: 'M40 130L160 25L280 130ZM112 68H208M92 86H228', limas: 'M20 130L100 60H220L300 130Z', papua: 'M50 130Q60 25 160 25T270 130Z',
    dayak: 'M5 130L40 70H280L315 130ZM40 70L15 40M280 70L305 40', tionghoa: 'M10 100Q60 105 80 55H240Q260 105 310 100L290 130H30Z'
  };
  const SAMA = { betawi: 'limas', aceh: 'bugis', melayu: 'limas', palembang: 'limas', banjar: 'bugis', ambon: 'limas', walnut: 'jawa' };
  const LABEL = { hero: ['💌', 'Undangan'], profile: ['👫', 'Mempelai'], schedule: ['📅', 'Acara'], gallery: ['🖼️', 'Galeri'], rsvp: ['✍️', 'RSVP'], gift: ['🎁', 'Hadiah'], story: ['📖', 'Cerita'], wishes: ['💬', 'Ucapan'], countdown: ['⏳', 'Hitung Mundur'], qr: ['🔳', 'QR'], closing: ['🙏', 'Penutup'] };
  /* Latar bergambar per adat. Posisi tombol [kiri %, atas %] di atas gambar */
  const LATAR = { minang: { src: 'css/kamar-minang.jpg', pos: [[83, 43], [50, 35], [28, 60], [83, 74], [50, 89]] } };
  // [nama, ikon (path SVG 24x24), bagian yang digabung]
  const MENU = [
    ['Mempelai', 'M12 20C-4 10 6-1 12 7C18-1 28 10 12 20Z', ['hero', 'profile', 'story']],
    ['Acara', 'M4 6H20V20H4ZM4 11H20M8 3V8M16 3V8', ['schedule', 'countdown', 'qr']],
    ['Galeri', 'M3 5H21V19H3ZM3 17L9 11L14 16L17 13L21 17', ['gallery', 'video']],
    ['Hadiah', 'M4 10H20V20H4ZM3 7H21V10H3ZM12 7V20M12 7C5 7 7 1 12 7C17 1 19 7 12 7', ['gift']],
    ['Ucapan', 'M3 5H21V19H3ZM3 6L12 13L21 6', ['rsvp', 'wishes', 'closing']]
  ];
  const room = app => {
    const { el } = UD, key = document.documentElement.dataset.motif, bg = LATAR[key];
    const groups = MENU.map(() => el('div', { class: 'isi' }));
    app.querySelectorAll('.block').forEach(b => {
      const i = MENU.findIndex(m => m[2].includes(b.id.replace('b-', '')));
      groups[i < 0 ? 1 : i].append(b);
    });
    const panel = el('div', { class: 'panel' }, groups);
    const close = el('button', { type: 'button', class: 'tutup', 'aria-label': 'Tutup' }, '✕');
    const shade = el('div', { class: 'shade' });
    close.onclick = shade.onclick = () => app.classList.remove('popup');
    const spots = MENU.map(([name, path], i) => {
      if (!groups[i].children.length) return null;
      const medal = el('span', { class: 'medali' });
      medal.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`;
      const gambar = key === 'minang' && ['mempelai', 'acara', 'galeri', 'hadiah', 'rsvp'][i];
      const btn = el('button', { type: 'button', style: `animation-delay:-${i * .7}s`, onclick: () => { groups.forEach(g => g.classList.toggle('aktif', g === groups[i])); app.classList.add('popup'); panel.scrollTop = 0; } }, gambar ? el('img', { src: `css/tombol-${gambar}.webp`, alt: name }) : [medal, el('span', { class: 'pita' }, name)]);
      if (gambar) btn.classList.add('stiker');
      if (bg) { btn.style.left = bg.pos[i][0] + '%'; btn.style.top = bg.pos[i][1] + '%'; }
      return btn;
    });
    const title = el('h2', {}, document.querySelector('#gate h1')?.textContent || ''), menu = el('div', { class: 'spots' }, spots);
    const house = el('div', { class: 'rumah' });
    house.innerHTML = `<svg viewBox="0 0 320 240" aria-hidden="true"><path class="badan" d="M55 130H265V215H55Z"/><path class="atap" d="${ATAP[SAMA[key] || key]}"/><path class="pintu" d="M138 215V160Q160 140 182 160V215ZM45 215h230v10H45Z"/></svg>`;
    app.prepend(bg
      ? el('div', { class: 'ruang gambar' }, el('div', { class: 'adegan' }, el('img', { src: bg.src, alt: '' }), title, menu))
      : el('div', { class: 'ruang' }, title, house, menu));
    app.append(shade, panel, close);
  };

  /* Dipanggil setelah undangan dirender */
  UD.decorate = ev => {
    const { el, $, safeUrl } = UD, app = $('#app'), gate = $('#gate');
    document.querySelector('.tabbar')?.remove();
    const on = document.documentElement.dataset.layout === 'nusantara';
    const a = AGAMA[ev.theme.agama];
    if (a) {
      $('#b-profile')?.prepend(el('p', { class: 'salam' }, a[2]));
      $('#b-closing')?.append(el('p', { class: 'salam' }, a[3]));
    }
    const cover = on && ev.features.gallery && safeUrl(ev.content.gallery?.[0]);
    gate.classList.toggle('photo', !!cover);
    gate.style.setProperty('--cover', cover ? `url("${cover}")` : 'none');
    if (!document.querySelector('.wa')) {
      const pesan = 'Halo, saya ingin memesan undangan online.';
      document.body.append(el('a', { class: 'wa', href: 'https://wa.me/6285975123673?text=' + encodeURIComponent(pesan), target: '_blank', rel: 'noopener', 'aria-label': 'Chat WhatsApp' }, 'WA'));
    }
    slideGallery(app);
    cinema(app);
    if (!on) return;
    app.querySelectorAll('#b-schedule .card').forEach(card => {
      const name = card.querySelector('h3').textContent;
      const s = (ev.content.sessions || []).find(x => (x.name || 'Acara') === name);
      const d = s && UD.toDate(s.start, ev.timezone);
      if (!d) return;
      const f = o => new Intl.DateTimeFormat('id-ID', { timeZone: ev.timezone, ...o }).format(d);
      card.classList.add('datecard');
      card.prepend(el('div', { class: 'bigdate' }, el('strong', {}, f({ day: '2-digit' })), el('span', {}, f({ month: 'long', year: 'numeric' }))), el('span', { class: 'side', 'aria-hidden': 'true' }, name));
    });
    if (document.documentElement.dataset.mode === 'ruang') return room(app);
    const links = [['hero', 'Awal'], ['profile', 'Mempelai'], ['schedule', 'Acara'], ['gallery', 'Galeri'], ['rsvp', 'RSVP'], ['qr', 'QR']]
      .filter(([id]) => $('#b-' + id)).map(([id, t]) => el('button', { type: 'button', onclick: () => $('#b-' + id).scrollIntoView() }, ev.event_type !== 'Pernikahan' && id === 'profile' ? 'Profil' : t));
    const bar = el('nav', { class: 'tabbar' }, links);
    bar.hidden = app.hidden;
    document.body.append(bar);
  };
})();
