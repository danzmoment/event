/* Tema interaktif "Ruang Kisah": sampul pintu, kamar bernuansa adat, benda yang bisa diketuk.
   Isi tiap jendela memakai blok undangan yang sama, jadi RSVP, ucapan, QR, dan kalender tetap berfungsi. */
(() => {
  const N = UD.nusantara, { el, $ } = UD;
  const P = 'var(--theme-primary)', S = 'var(--theme-secondary)', A = 'var(--theme-accent)';
  /* motif disimpan sebagai "ruang<adat>" agar lolos pemeriksaan backend */
  const adatOf = t => { const m = /^ruang([a-z]+)$/.exec(t?.motif || ''); return m && N.ADAT[m[1]] ? m[1] : ''; };
  const presets = Object.keys(N.ADAT).map(k => ({ slug: 'ruang-' + k, name: 'Ruang Kisah ' + N.ADAT[k][0], category: 'interaktif,adat,tradisi,keluarga', theme: { ...N.theme(k), motif: 'ruang' + k } }));
  N.presets.push(...presets);
  UD.PRESETS.push(...presets);

  const demo = UD.demoEvent;
  UD.demoEvent = () => {
    const d = demo();
    d.content.story = [
      { title: 'Awal Pertemuan', date: 'Januari 2024', text: 'Sebuah pertemuan sederhana menjadi awal perjalanan kami.' },
      { title: 'Menuju Pelaminan', date: 'Juni 2027', text: 'Dengan restu keluarga, kami memilih melangkah bersama.' }
    ];
    d.content.dress_code = [{ name: 'Akad Nikah', colors: 'Terakota #d9775a, Krem #efcf98, Hijau Sage #85ab91' }, { name: 'Resepsi', colors: 'Bata #c4684a, Karamel #cf9a62, Moka #86605a' }];
    return d;
  };

  /* ---- Gambar ---- */
  const svg = (vb, html, cls = '') => { const n = el('div', { class: cls }); n.innerHTML = `<svg viewBox="${vb}" aria-hidden="true">${html}</svg>`; return n; };
  const r = (x, y, w, h, fill, rx = 0, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" ${extra}/>`;
  const c = (x, y, rad, fill) => `<circle cx="${x}" cy="${y}" r="${rad}" fill="${fill}"/>`;
  const p = (d, fill, extra = '') => `<path d="${d}" fill="${fill}" ${extra}/>`;
  const l = (d, color, w = 2) => p(d, 'none', `stroke="${color}" stroke-width="${w}" stroke-linecap="round"`);
  const many = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
  const motif = (id, key, color, bg) => `<pattern id="${id}" width="20" height="20" patternUnits="userSpaceOnUse">${r(0, 0, 20, 20, bg)}<path d="${N.ADAT[key][5]}" transform="scale(.5)" fill="none" stroke="${color}" stroke-width="2.4"/></pattern>`;

  /* Sepasang mempelai dengan hiasan kepala sesuai adat */
  function couple(key, hijab) {
    const G = '#e6b93e', skin = '#f1c9a0', ink = '#3a2418';
    const face = x => c(x, 44, 17, skin) + c(x - 6, 45, 2.2, ink) + c(x + 6, 45, 2.2, ink) + l(`M${x - 5} 52q5 4 10 0`, ink, 1.6) + c(x - 10, 50, 2.6, '#ec9a8c') + c(x + 10, 50, 2.6, '#ec9a8c');
    const feathers = x => many(5, i => `<ellipse cx="${x}" cy="12" rx="4" ry="15" fill="${i % 2 ? '#f7f2e6' : '#2b1a10'}" transform="rotate(${(i - 2) * 26} ${x} 34)"/>`) + r(x - 18, 28, 36, 7, A, 3);
    const groomHat = x => {
      if (['dayak', 'papua'].includes(key)) return feathers(x);
      if (['jawa', 'walnut', 'sunda'].includes(key)) return p(`M${x - 19} 37Q${x - 18} 16 ${x} 18Q${x + 18} 16 ${x + 19} 37Q${x} 28 ${x - 19} 37Z`, '#4a2d18') + c(x + 17, 28, 5, '#4a2d18');
      if (['minang', 'palembang', 'melayu', 'aceh', 'banjar', 'bugis'].includes(key)) return p(`M${x - 19} 36L${x - 12} 20L${x + 4} 10L${x + 19} 36Q${x} 28 ${x - 19} 36Z`, P) + l(`M${x - 17} 34Q${x} 27 ${x + 17} 34`, G, 3);
      if (key === 'bali') return p(`M${x - 19} 36Q${x} 26 ${x + 19} 36L${x + 2} 30L${x} 13L${x - 5} 30Z`, '#fffaf0') + l(`M${x - 18} 35Q${x} 27 ${x + 18} 35`, G, 2);
      return p(`M${x - 17} 34V24Q${x} 15 ${x + 17} 24V34Q${x} 28 ${x - 17} 34Z`, key === 'tionghoa' ? '#b3121a' : '#1d1a1a') + (key === 'tionghoa' ? c(x, 17, 4, G) : l(`M${x - 16} 32Q${x} 27 ${x + 16} 32`, G, 2));
    };
    const fan = (x, n, len, spread) => many(n, i => { const a = (-90 - spread / 2 + spread * i / (n - 1)) * Math.PI / 180, X = x + Math.cos(a) * len, Y = 36 + Math.sin(a) * len; return l(`M${x} 36L${X} ${Y}`, G, 2) + c(X, Y, 3.2, i % 2 ? '#d8453a' : G); });
    const brideHat = x => {
      if (['dayak', 'papua'].includes(key)) return feathers(x);
      if (key === 'minang') return fan(x, 13, 31, 200) + fan(x, 9, 22, 180) + r(x - 18, 28, 36, 6, G, 3);
      if (['jawa', 'walnut'].includes(key)) return p(`M${x - 17} 38Q${x - 12} 25 ${x - 5} 32Q${x} 24 ${x + 5} 32Q${x + 12} 25 ${x + 17} 38Q${x + 16} 24 ${x} 23Q${x - 16} 24 ${x - 17} 38Z`, '#1d120c') + fan(x, 5, 24, 110) + many(5, i => c(x - 20, 46 + i * 7, 3, '#fffaf0'));
      if (key === 'batak') return r(x - 18, 27, 36, 8, '#8e1f19', 3) + many(6, i => c(x - 15 + i * 6, 31, 2, G));
      if (key === 'betawi') return fan(x, 7, 22, 150) + many(9, i => l(`M${x - 16 + i * 4} 32v${10 + (i === 0 || i === 8 ? 16 : 0)}`, G, 1.2));
      return p(`M${x - 19} 34L${x - 21} 15L${x - 10} 25L${x} 7L${x + 10} 25L${x + 21} 15L${x + 19} 34Q${x} 27 ${x - 19} 34Z`, key === 'tionghoa' ? '#b3121a' : G, `stroke="${G}" stroke-width="2"`) + c(x, 22, 3, '#d8453a');
    };
    const cloth = (x, bride) => p(`M${x - 13} 60H${x + 13}L${x + 20} 96H${x - 20}Z`, bride ? A : P) + l(`M${x} 61V95M${x - 12} 62L${x} 76L${x + 12} 62`, G, 2.4) +
      p(`M${x - 18} 96H${x + 18}L${x + 16} 128H${x - 16}Z`, `url(#kain${key})`) + r(x - 12, 128, 10, 6, ink, 3) + r(x + 2, 128, 10, 6, ink, 3);
    return `<defs>${motif('kain' + key, key, G, N.ADAT[key][1])}</defs>` + cloth(34, false) + cloth(86, true) +
      (hijab ? p('M64 44Q62 20 86 20Q110 20 108 44L112 76Q86 66 60 76Z', P) : p('M68 40Q68 24 86 24Q104 24 104 40L106 62H66Z', '#1d120c')) +
      face(34) + face(86) + groomHat(34) + brideHat(86);
  }

  const ICON = {
    gallery: () => r(8, 4, 64, 80, '#6b4326', 4) + r(15, 11, 50, 66, '#e9d4b8') + c(30, 36, 10, '#4a2c18') + c(52, 38, 10, '#4a2c18') + p('M17 77Q20 48 30 48Q40 48 42 77ZM38 77Q42 50 52 50Q62 50 64 77Z', '#4a2c18'),
    story: key => `<defs>${motif('amplop' + key, key, S, N.ADAT[key][1])}</defs>` + r(6, 20, 72, 52, `url(#amplop${key})`, 5, 'stroke="#fff" stroke-width="3"') + l('M8 23L42 50L76 23M8 70L32 44M76 70L52 44', S, 2.5) + c(42, 50, 7, A),
    date: () => p('M12 18H66L76 80H4Z', '#6b4326') + r(14, 16, 52, 58, '#fff8ea', 3) + r(14, 16, 52, 14, A, 3) + many(6, i => l(`M${20 + i * 8} 10v10`, '#3a2418', 3)) + many(20, i => r(20 + (i % 5) * 9, 36 + Math.floor(i / 5) * 9, 5, 5, i === 12 ? A : '#b9a086', 1)),
    rsvp: () => r(16, 4, 52, 80, '#6b4326', 8) + r(21, 12, 42, 62, '#fff8ea', 3) + `<text x="42" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#3a2418">RSVP</text>` + l('M28 46H56M28 55H56M28 64H46', '#b9a086', 3) + c(42, 79, 2.6, '#d8b98a'),
    gift: key => `<defs>${motif('kado' + key, key, S, N.ADAT[key][1])}</defs>` + r(12, 34, 60, 48, `url(#kado${key})`, 4) + r(7, 24, 70, 15, `url(#kado${key})`, 4, 'stroke="#0003"') + r(37, 24, 10, 58, S) + p('M42 24C24 2 12 18 28 24ZM42 24C60 2 72 18 56 24Z', S),
    dress: () => p('M28 8L10 20L18 34L26 29L16 78H68L58 29L66 34L74 20L56 8Q42 22 28 8Z', P) + l('M42 16V76M24 58H60', S, 3) + l('M31 10L42 24L53 10', S, 3),
    about: (key, hijab) => couple(key, hijab)
  };
  const icon = (id, key, hijab) => svg(id === 'about' ? '0 0 120 136' : '0 0 84 88', ICON[id](key, hijab), 'ikon');

  function door(key) {
    const leaf = x => `<g>${r(x, 66, 47, 124, '#b4602f')}${r(x + 8, 78, 31, 60, '#f6d9a8', 15)}${l(`M${x + 23} 84v48M${x + 12} 108h23`, '#b4602f', 2)}${r(x + 8, 146, 31, 34, 'none', 3, 'stroke="#8a4421" stroke-width="3"')}</g>`;
    return svg('0 0 300 200', `<defs>${motif('pintu' + key, key, S, N.ADAT[key][1])}</defs>` + r(0, 0, 300, 200, `url(#pintu${key})`) + r(0, 0, 300, 200, '#0005') +
      p('M92 190V66Q150 10 208 66V190Z', '#f4e2bd') + p('M102 190V68Q150 24 198 68V190Z', '#7a3a1c') + leaf(102.5) + leaf(150.5) + c(144, 140, 3.5, '#ffd766') + c(156, 140, 3.5, '#ffd766') +
      [52, 248].map(x => c(x, 88, 26, '#ffd76655') + r(x - 8, 74, 16, 24, '#ffe9a6', 4, 'stroke="#4a2d18" stroke-width="3"') + l(`M${x} 74v-10`, '#4a2d18', 3)).join('') +
      r(0, 188, 300, 12, '#4a2d18') + [34, 266].map(x => p(`M${x - 13} 168H${x + 13}L${x + 9} 190H${x - 9}Z`, '#a5532b') + many(7, i => c(x - 12 + i * 4, 163 - (i % 3) * 6, 5, i % 2 ? '#ffd34d' : '#3f7a3a'))).join(''), 'pintu');
  }

  function room(key) {
    const wood = '#6b3f22', dark = '#4a2a16';
    const curtain = (x, flip) => `<g class="tirai" style="transform-origin:${x}px 92px"><path d="M${x} 92h${48 * flip}q${-6 * flip} 70 ${-28 * flip} 118q${8 * flip} 40 ${12 * flip} 96h${-32 * flip}Z" fill="url(#kr${key})"/>${l(`M${x + 16 * flip} 94q${-4 * flip} 100 ${-2 * flip} 210`, '#0004', 3)}${r(Math.min(x, x + 26 * flip), 206, 26, 7, S, 3)}</g>`;
    return svg('0 0 360 640', `<defs>${motif('kr' + key, key, S, N.ADAT[key][1])}${motif('kp' + key, key, S, N.ADAT[key][3])}</defs>` +
      r(0, 0, 360, 470, 'color-mix(in srgb,var(--theme-primary) 22%,#f3dfc4)') + r(0, 0, 360, 40, 'color-mix(in srgb,var(--theme-primary) 55%,#d8b492)') + r(0, 40, 360, 12, dark) +
      r(0, 470, 360, 170, '#9a6236') + many(6, i => l(`M0 ${492 + i * 28}H360`, '#0003', 2)) + many(14, i => l(`M${(i * 97) % 360} ${470 + (i % 6) * 28}v28`, '#0003', 2)) +
      /* jendela dengan pemandangan rumah adat */
      r(118, 98, 128, 214, dark, 6) + r(126, 106, 112, 198, '#bfe3f2') + c(206, 140, 14, '#fff4c2') +
      `<g class="awan">${p('M140 136q4-14 18-8q10-10 20 2q14 0 10 10h-46q-8-1-2-4', '#fff')}</g>` +
      p('M126 250Q156 214 186 244Q212 220 238 246V304H126Z', '#8fb07a') + `<svg x="128" y="222" width="108" height="61" viewBox="0 -6 400 226">${N.house(key)}</svg>` + r(126, 283, 112, 21, '#6f9a5c') + l('M182 106V304', dark, 3) +
      curtain(104, 1) + curtain(260, -1) + r(94, 86, 176, 8, dark, 4) + c(94, 90, 7, S) + c(270, 90, 7, S) +
      /* rak, buku, cermin */
      r(0, 176, 66, 6, wood) + r(0, 262, 88, 258, wood) + many(4, row => r(6, 272 + row * 60, 76, 52, dark) + many(9, i => r(10 + i * 8, 284 + row * 60 + ((i * 7 + row) % 4) * 3, 7, 40 - ((i * 7 + row) % 4) * 3, [P, A, '#b8893f', '#35543f'][(i + row) % 4]))) +
      r(296, 300, 64, 196, wood, 28) + r(304, 310, 48, 176, '#cfe0e4', 22) + p('M312 340l16-10l16 10l-6 12l4 112h-28l4-112Z', P) + l('M328 352v108M316 424h24', S, 2.5) +
      /* meja, kursi, permadani, kucing */
      `<ellipse cx="180" cy="566" rx="156" ry="58" fill="url(#kp${key})" stroke="${S}" stroke-width="5"/><ellipse cx="180" cy="566" rx="112" ry="38" fill="none" stroke="${S}" stroke-width="2.5"/>` +
      r(100, 400, 188, 14, wood, 4) + r(108, 414, 172, 30, dark) + c(194, 429, 4, S) + r(110, 444, 10, 98, dark) + r(270, 444, 10, 98, dark) +
      l('M152 448v-66q32-14 64 0v66', wood, 9) + l('M184 378v66M152 470v92M216 470v92', wood, 8) + r(142, 458, 84, 20, A, 8) +
      `<g class="kucing"><ellipse cx="236" cy="566" rx="30" ry="17" fill="#d98b3e"/>${c(213, 566, 13, '#d98b3e')}${p('M203 558l2-14l9 10ZM214 553l8-10l3 14Z', '#d98b3e')}${l('M207 567q3 3 6 0M217 567q3 3 6 0', dark, 1.6)}${l('M262 568q10 14-22 14', '#c9772c', 8)}</g>`, 'gambar');
  }

  /* ---- Jendela pop-up ---- */
  const HOTSPOT = [ // id, label, kiri %, atas %, blok, keterangan
    ['about', 'Mempelai', 3, 13, ['profile', 'cohosts', 'closing'], 'Mengenal kami dan keluarga.'],
    ['gallery', 'Galeri', 73, 14, ['gallery', 'video'], 'Foto dan video momen kami.'],
    ['story', 'Cerita', 74, 31, ['story'], 'Perjalanan kami sampai hari ini.'],
    ['date', 'Acara', 28, 52, ['countdown', 'schedule', 'rundown'], 'Waktu, lokasi, dan susunan acara.'],
    ['rsvp', 'RSVP', 58, 55, ['rsvp', 'qr', 'wishes'], 'Konfirmasi hadir, QR, dan ucapan.'],
    ['dress', 'Dress Code', 4, 81, ['dress'], 'Warna busana yang disarankan.'],
    ['gift', 'Kado', 72, 80, ['gift'], 'Amplop digital dan alamat kado.']
  ];
  const block = (id, title, ...kids) => el('section', { class: 'block', id: 'b-' + id }, el('h2', {}, title), ...kids);
  const storyBlock = list => block('story', 'Cerita Kami', list.map(s => el('article', {}, el('h3', {}, s.title), el('p', { class: 'muted' }, s.date), el('p', {}, s.text))));
  const dressBlock = list => block('dress', 'Dress Code', list.map(d => el('div', {}, el('h3', {}, d.name),
    el('div', { class: 'warna' }, String(d.colors || '').split(',').map(x => {
      const hex = /#[0-9a-f]{6}/i.exec(x)?.[0], dot = el('i'); if (hex) dot.style.background = hex;
      return el('span', {}, dot, x.replace(hex || '', '').trim());
    })))));

  function popup(cls, ...kids) {
    const d = el('dialog', { class: 'kisah ' + cls }, el('button', { type: 'button', class: 'tutup', 'aria-label': 'Tutup', onclick: () => d.close() }, '✕'), el('div', { class: 'isi' }, ...kids));
    d.addEventListener('click', e => { if (e.target === d) d.close(); });
    return d;
  }
  const show = d => { if (d?.isConnected && !d.open) { d.showModal(); d.querySelector('.isi').scrollTop = 0; } };

  let intro;
  function build(ev, key) {
    const app = $('#app'), hijab = ev.theme.agama === 'islam', wedding = ev.event_type === 'Pernikahan';
    const blocks = Object.fromEntries([...app.querySelectorAll('.block')].map(n => [n.id.slice(2), n]));
    if (ev.content.story?.length) blocks.story = storyBlock(ev.content.story);
    if (ev.content.dress_code?.length) blocks.dress = dressBlock(ev.content.dress_code);
    const stage = el('div', { class: 'kamar' }), dialogs = [], menu = [];
    const photo = UD.safeUrl(ev.theme.ornament_url); // gambar kamar milik sendiri (9:16) bila diisi
    if (photo) stage.style.backgroundImage = `url("${photo}")`;
    else {
      const hanging = svg('0 0 400 190', N.hias(key), 'hiasan');
      stage.append(room(key), hanging);
    }
    for (const [id, name, x, y, ids, about] of HOTSPOT) {
      const parts = ids.map(i => blocks[i]).filter(Boolean);
      if (!parts.length || (id === 'about' && !blocks.profile && !blocks.cohosts && !blocks.closing)) continue;
      const label = !wedding && id === 'about' ? 'Profil' : name;
      const d = popup('k-' + id, icon(id, key, hijab), ...parts);
      dialogs.push(d);
      stage.append(el('button', { type: 'button', class: 'benda', style: `left:${x}%;top:${y}%`, onclick: () => show(d) }, icon(id, key, hijab), el('span', {}, label)));
      menu.push(el('button', { type: 'button', class: 'menu', onclick: () => { intro.close(); show(d); } }, icon(id, key, hijab), el('span', {}, el('strong', {}, label), about)));
    }
    intro = popup('k-menu', el('p', {}, 'Selamat datang. Ketuk benda di dalam ruangan untuk menjelajah.'), el('h2', { class: 'papan' }, ev.title), ...menu);
    stage.append(el('button', { type: 'button', class: 'info', 'aria-label': 'Daftar isi', onclick: () => show(intro) }, 'i'));
    app.replaceChildren(stage, ...dialogs, intro);
  }

  /* Notifikasi harus berada di dalam dialog agar tidak tertutup */
  const toast = UD.toast;
  UD.toast = msg => { toast(msg); const t = $('.toast'); (document.querySelector('dialog.kisah[open]') || document.body).append(t); };

  const base = UD.decorate;
  UD.decorate = ev => {
    base(ev);
    const key = adatOf(ev.theme), open = $('#open'), gate = $('#gate');
    document.documentElement.dataset.ruang = key;
    gate.querySelector('.pintu')?.remove();
    open.textContent = key ? 'Masuk' : 'Buka Undangan';
    if (!key) return;
    gate.querySelector('#gate-title').after(door(key));
    $('#scroll-btn').hidden = true;
    build(ev, key);
    if (!open.dataset.ruang) {
      open.dataset.ruang = '1';
      open.addEventListener('click', () => setTimeout(() => { if (document.documentElement.dataset.ruang) show(intro); }, 1900));
    }
  };
})();
