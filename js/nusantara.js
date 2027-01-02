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
  UD.PRESETS.push(...presets);

  const base = UD.applyTheme;
  UD.applyTheme = (t = {}, slug = '') => {
    base(t, slug);
    const root = document.documentElement, m = ADAT[t.motif];
    root.dataset.layout = m ? 'nusantara' : '';
    root.dataset.motif = t.motif || '';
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
    const links = [['hero', 'Awal'], ['profile', 'Mempelai'], ['schedule', 'Acara'], ['gallery', 'Galeri'], ['rsvp', 'RSVP'], ['qr', 'QR']]
      .filter(([id]) => $('#b-' + id)).map(([id, t]) => el('button', { type: 'button', onclick: () => $('#b-' + id).scrollIntoView() }, ev.event_type !== 'Pernikahan' && id === 'profile' ? 'Profil' : t));
    const bar = el('nav', { class: 'tabbar' }, links);
    bar.hidden = app.hidden;
    document.body.append(bar);
  };
})();

/* Latar berornamen: rumah adat, hiasan gantung, dan bunga yang bergerak sesuai motif adat */
(() => {
  const P = 'var(--theme-primary)', S = 'var(--theme-secondary)', A = 'var(--theme-accent)';
  const path = (d, fill = P, extra = '') => `<path d="${d}" fill="${fill}" ${extra}/>`;
  const line = (d, color = S, w = 3) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>`;
  const rect = (x, y, w, h, fill = P) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`;
  const dot = (x, y, r, fill = S) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
  const many = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
  /* dinding, jendela, dan tiang panggung */
  const body = (x, w, y, h = 38, stilt = 22) => rect(x, y, w, h) +
    many(Math.floor(w / 34), i => rect(x + 12 + i * 34, y + 9, 13, h - 16, S)) +
    rect(x - 6, y + h, w + 12, 5, S) + many(Math.floor(w / 40) + 1, i => rect(x + 3 + i * ((w - 12) / Math.floor(w / 40)), y + h + 5, 6, stilt));

  /* ---- Rumah / bangunan adat (bidang 400 x 220, dasar di y = 220) ---- */
  const joglo = () => path('M40 152L110 118H290L360 152Z') + path('M122 118L164 54H236L278 118Z') +
    line('M164 54Q200 40 236 54', S, 5) + line('M46 152H354M126 118H274') + body(82, 236, 156, 40, 19);
  const HOUSE = {
    walnut: joglo,
    jawa: joglo,
    minang: () => path('M14 34C58 120 118 118 140 56C150 102 178 104 200 14C222 104 250 102 260 56C282 118 342 120 386 34C372 112 340 150 330 156H70C60 150 28 112 14 34Z') +
      line('M60 132Q130 150 200 124Q270 150 340 132') + line('M80 148H320') + body(78, 244, 156),
    sunda: () => path('M30 148L86 120L200 62L314 120L370 148Z') + line('M200 62L172 26M200 62L228 26', P, 8) +
      line('M36 147L86 120L200 64L314 120L364 147') + body(86, 228, 150, 42),
    betawi: () => path('M36 140L88 112L128 70H272L312 112L364 140Z') + line('M128 70H272', S, 5) +
      many(22, i => path(`M${52 + i * 13.5} 140l6.7 14 6.8-14z`, i % 2 ? S : A)) + body(72, 256, 154, 40, 20),
    batak: () => path('M22 20Q96 118 210 110Q318 104 380 44L338 156H74Z') + line('M26 24Q96 116 210 108Q316 102 376 48', S, 5) +
      line('M76 140H340M92 154L200 112L322 154') + body(90, 232, 156),
    bali: () => [false, true].map(flip => `<g${flip ? ' transform="matrix(-1 0 0 1 400 0)"' : ''}>` +
      path('M182 220V18L168 44H156V70H140V98H122V128H102V160H80V192H62V220Z') +
      line('M156 70H182M140 98H182M122 128H182M102 160H182M80 192H182') + dot(168, 40, 6) + '</g>').join(''),
    bugis: () => path('M48 142L200 42L352 142Z') + line('M48 142L200 42L352 142', S, 5) +
      line('M94 112H306M126 91H274M158 70H242') + line('M200 42L186 18M200 42L214 18', P, 6) + body(80, 240, 144, 40, 34),
    melayu: () => path('M40 148Q120 128 142 66Q200 92 258 66Q280 128 360 148Z') + line('M142 66L122 36M142 66L168 44M258 66L278 36M258 66L232 44', P, 7) +
      line('M144 70Q200 96 256 70') + line('M52 146H348') + body(76, 248, 150, 40, 28),
    aceh: () => path('M52 136L200 40L348 136Z') + path('M128 122L200 76L272 122Z', S) + path('M156 122L200 94L244 122Z', A) +
      line('M200 40V16', P, 7) + dot(200, 14, 6) + body(66, 268, 136, 36, 44),
    palembang: () => path('M30 152L96 108H128L162 58H238L272 108H304L370 152Z') +
      many(9, i => path(`M${164 + i * 8} 58l4-14 4 14z`, S)) + line('M96 108H304', S, 5) + line('M30 152L16 130M370 152L384 130', P, 7) + body(74, 252, 154, 38, 24),
    banjar: () => path('M24 154L120 124H280L376 154Z') + path('M122 138L200 10L278 138Z') + line('M122 138L200 10L278 138', S, 4) +
      line('M200 10L184 -2M200 10L216 -2', P, 5) + body(82, 236, 152, 38, 26),
    dayak: () => path('M22 130L62 74H338L378 130Z') + line('M62 74Q36 66 34 34Q48 56 74 62M338 74Q364 66 366 34Q352 56 326 62', S, 6) +
      many(17, i => path(`M${40 + i * 19} 130l9.5-16 9.5 16z`, i % 2 ? A : S)) + body(34, 332, 130, 42, 44),
    ambon: () => path('M30 138L150 58H250L370 138Z') + line('M150 58H250', S, 6) + line('M36 136H364') +
      rect(44, 138, 312, 10) + many(9, i => rect(54 + i * 35.5, 148, 9, 60)) + rect(34, 206, 332, 14, S),
    papua: () => [[104, 1], [292, .82]].map(([x, k]) => `<g transform="translate(${x} 220) scale(${k})">` +
      path('M-88-66C-82-172 82-172 88-66Z') + line('M-60-80Q-40-132 0-142Q40-132 60-80M-30-76Q-20-112 0-118Q20-112 30-76') +
      rect(-68, -66, 136, 66, A) + many(9, i => rect(-66 + i * 16, -66, 3, 66, P)) + rect(-16, -44, 32, 44, P) + '</g>').join(''),
    tionghoa: () => path('M104 78Q140 72 152 40H248Q260 72 296 78Q250 92 200 88Q150 92 104 78Z') +
      path('M44 138Q94 130 112 96H288Q306 130 356 138Q280 154 200 150Q120 154 44 138Z') + line('M150 40Q200 52 250 40', S, 5) +
      line('M46 138Q120 154 200 150Q280 154 354 138') + rect(126, 88, 148, 16, A) +
      many(4, i => rect(88 + i * 70, 148, 14, 72)) + rect(72, 148, 256, 12, S)
  };

  /* ---- Bunga sudut ---- */
  const flower = (x, y, r, petals, fill, center) => `<g transform="translate(${x} ${y})"><g class="putar">` +
    many(petals, i => `<ellipse cx="0" cy="${-r * .55}" rx="${r * (petals > 5 ? .22 : .4)}" ry="${r * .55}" fill="${fill}" stroke="${S}" stroke-width=".8" transform="rotate(${i * 360 / petals})"/>`) +
    dot(0, 0, r * .22, center) + '</g></g>';
  const leaf = (x, y, deg, s = 1, fill = P) => `<path transform="translate(${x} ${y}) rotate(${deg}) scale(${s})" d="M0 0Q16-18 46 0Q16 18 0 0Z" fill="${fill}"/>`;
  /* [jumlah kelopak, warna kelopak, warna inti] */
  const BUNGA = {
    walnut: [8, S, A], jawa: [6, '#fffaf0', S], minang: [8, A, S], sunda: [5, '#fffaf0', S], betawi: [6, A, S], batak: [4, A, '#fff'],
    bali: [5, '#fffaf0', '#f2b21b'], bugis: [6, A, S], melayu: [5, S, A], aceh: [8, A, S], palembang: [8, A, S], banjar: [6, S, A],
    dayak: [4, A, S], ambon: [5, '#fffaf0', A], papua: [12, S, P], tionghoa: [5, '#d6455a', '#ffd76a']
  };
  const corner = key => {
    const [n, fill, core] = BUNGA[key];
    return `<svg viewBox="0 0 150 150">${[[8, 128, -62, 1.6], [24, 132, -30, 1.7], [40, 142, -6, 1.5], [10, 100, -88, 1.3]].map(l => leaf(...l)).join('')}` +
      flower(44, 108, 34, n, fill, core) + flower(92, 128, 22, n, A, S) + flower(20, 66, 18, n, fill, core) + '</svg>';
  };

  /* ---- Hiasan gantung di atas ---- */
  const strand = (x, len, inner) => `<g class="gantung" style="animation-delay:-${(x % 47) / 10}s;transform-origin:${x}px 0">${line(`M${x} 0V${len}`, S, 1.5)}${inner}</g>`;
  const XS = [14, 38, 64, 336, 362, 386], LEN = [112, 78, 48, 52, 86, 120];
  const hang = fn => XS.map((x, i) => strand(x, LEN[i], fn(x, LEN[i], i))).join('');
  const GANTUNG = {
    daun: () => hang((x, n) => many(Math.floor(n / 15), i => leaf(x, 12 + i * 15, i % 2 ? 40 : 140, .55))),
    janur: () => hang((x, n) => many(Math.floor(n / 9), i => line(`M${x} ${8 + i * 9}q${i % 2 ? 14 : -14} 6 ${i % 2 ? 18 : -18} 24`, '#b9a63a', 3)) + dot(x, n, 4, S)),
    melati: () => hang((x, n) => many(Math.floor(n / 10), i => dot(x, 8 + i * 10, 4, '#fffaf0')) + path(`M${x - 6} ${n}h12l-6 16z`, A)),
    lampion: () => hang((x, n) => `<ellipse cx="${x}" cy="${n + 14}" rx="13" ry="16" fill="#c8161d" stroke="#eec15a" stroke-width="2"/>` +
      line(`M${x} ${n - 1}v30M${x - 7} ${n + 3}q-5 11 0 22M${x + 7} ${n + 3}q5 11 0 22`, '#eec15a', 1) + rect(x - 6, n + 29, 12, 4, '#eec15a') + line(`M${x} ${n + 33}v14`, '#eec15a', 3)),
    manggar: () => hang((x, n) => many(10, i => { const c = ['#e23b3b', '#f0b43c', '#1c9c6b', '#e4578f'][i % 4], a = i * Math.PI / 5; return line(`M${x} ${n}l${Math.cos(a) * 17} ${Math.sin(a) * 17}`, c, 2) + dot(x + Math.cos(a) * 17, n + Math.sin(a) * 17, 3, c); })),
    bintang: () => hang((x, n) => many(Math.floor(n / 26), i => path(`M${x} ${14 + i * 26}l6 8-6 8-6-8z`, S)) + path(`M${x} ${n - 4}l10 12-10 12-10-12z`, A) + dot(x, n + 28, 3)),
    bulu: () => hang((x, n) => many(Math.floor(n / 18), i => dot(x, 10 + i * 18, 4, i % 2 ? A : S)) +
      path(`M${x} ${n}q16 24 0 52q-16-28 0-52z`, '#f7f2e6') + path(`M${x} ${n + 34}q6 8 0 18q-6-10 0-18z`, '#16110d') + line(`M${x} ${n}v50`, A, 1.2)),
    ulos: () => hang((x, n) => ['#8e1f19', '#f5efe6', '#1c1414'].map((c, i) => line(`M${x - 5 + i * 5} 0V${n}`, c, 5)).join('') + many(3, i => line(`M${x - 5 + i * 5} ${n}v16`, S, 1.5)))
  };
  const HIAS = { walnut: 'melati', jawa: 'melati', minang: 'daun', sunda: 'daun', betawi: 'manggar', batak: 'ulos', bali: 'janur', bugis: 'bintang', melayu: 'bintang', aceh: 'bintang', palembang: 'bintang', banjar: 'melati', dayak: 'bulu', ambon: 'daun', papua: 'bulu', tionghoa: 'lampion' };

  const div = (cls, html) => { const n = UD.el('div', { class: cls }); n.innerHTML = html; return n; }; // hanya SVG konstan di file ini
  const scene = key => UD.el('div', { class: 'scene', 'aria-hidden': 'true' },
    div('gantungan', `<svg viewBox="0 0 400 190" preserveAspectRatio="xMidYMin meet">${GANTUNG[HIAS[key]]()}</svg>`),
    div('rumah', `<svg viewBox="0 -6 400 226">${HOUSE[key]()}</svg>`),
    div('bunga kiri', corner(key)), div('bunga kanan', corner(key)));
  const frame = () => div('bingkai', '<svg viewBox="0 0 300 400" preserveAspectRatio="none">' +
    ['M150 4C166 30 196 20 214 40C238 30 262 40 266 66C296 70 296 102 284 116V368Q262 374 266 396H34Q38 374 16 368V116C4 102 4 70 34 66C38 40 62 30 86 40C104 20 134 30 150 4Z']
      .map(d => `<path d="${d}" fill="var(--theme-surface)" fill-opacity=".93" stroke="${P}" stroke-width="3" vector-effect="non-scaling-stroke"/>`).join('') + '</svg>');

  Object.assign(UD.nusantara, { house: k => HOUSE[k](), hias: k => GANTUNG[HIAS[k]]() });

  const base = UD.decorate;
  UD.decorate = ev => {
    base(ev); // animasi muncul dipasang lebih dulu, supaya ornamen tidak ikut disembunyikan
    const key = ev.theme.motif, on = Object.prototype.hasOwnProperty.call(HOUSE, key);
    document.querySelectorAll('.scene,.bingkai').forEach(n => n.remove());
    document.documentElement.dataset.scene = on ? key : '';
    if (!on) return;
    for (const box of [UD.$('#gate'), UD.$('#b-hero')]) {
      if (!box) continue;
      box.querySelector('.arch').append(frame());
      box.append(scene(key));
    }
  };
})();
