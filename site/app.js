// TOUCHLINE 27 — 10 Slaytlık Etkileşimli Hikaye Motoru (00' → 90'):
// Sürekli kaydırma enterpolasyonu, canlı saha tuvali, 3D eğilen sinema çerçevesi,
// hikaye adımı değiştirici (auto-cycle + klavye), TR/EN dil, cihaz algılama, forma duvarı, lig akışı, 4K lightbox.
(() => {
  const DL = {
    base: 'https://github.com/burakkayadev/touchline27-releases/releases/latest/download/',
    files: { windows: 'TOUCHLINE27-Setup.exe', linux: 'TOUCHLINE27-linux-x64.tar.gz', apk: 'TOUCHLINE27-match-demo-android.apk' },
    sizes: { windows: '400 MB', linux: '403 MB', apk: '16 MB' },
  };
  // Boyutlar yayın betiğinde GitHub'dan alınıp sayfadaki statik satırlara yazılır; buradaki değerler yalnızca yedek
  document.querySelectorAll('[data-dl-size]').forEach((el) => {
    const m = el.textContent.match(/·\s*([^·]+)$/);
    if (m) DL.sizes[el.dataset.dlSize] = m[1].trim();
  });

  const EN = {
    'nav.top': 'TOUCHLINE 27, back to top', 'nav.sections': 'Sections', 'nav.kickoff': 'Kick-off',
    'nav.match': 'Matchday', 'nav.career': 'Career', 'nav.transfer': 'Transfers', 'nav.players': 'Players',
    'nav.modes': 'Modes', 'nav.club': 'Club', 'nav.leagues': 'Leagues', 'nav.platforms': 'Platforms', 'nav.fulltime': 'Full time',
    'ui.skip': 'Skip to play and downloads', 'ui.close': 'Close', 'ui.zoom': 'View 4K',
    'ui.prev': 'Previous slide', 'ui.next': 'Next slide', 'ui.hud': 'Slide controls',
    'ui.pause': 'Pause automatic changes', 'ui.resume': 'Resume automatic changes',
    'plat.verify': 'File checksums and the Windows warning',
    'foot.l3': 'Not an officially licensed product; not affiliated with any club, league, federation or broadcaster. Names, crests and logos are trademarks of their owners.',
    'foot.nav': 'Site information', 'foot.privacy': 'Privacy', 'foot.contact': 'Contact', 'foot.credits': 'Credits and licences',
    'cta.play': 'Play in your browser', 'cta.platforms': 'Download for desktop',
    'hero.kicker': '2026/27 SEASON · KICK-OFF', 'hero.scroll': 'Scroll the story',
    'hero.sub': 'A free football manager game you play in your browser. Pick your club and own the season. 41 leagues, 736 clubs and 19,965 real players, in this season\'s kits.',
    'hero.alt': 'Realistic 3D players in Galatasaray, Fenerbahçe, Beşiktaş, Arsenal, Real Madrid, Barcelona and Liverpool kits',
    'match.kicker': 'CHAPTER 01 · LIVE 3D MATCH', 'match.title': 'Matchday, broadcast style',
    'match.lead': 'Watch the match live in your club\'s own stadium: stands that grow with capacity, crisp stadium shadows under the floodlights, and a slow-motion replay after every goal. The league scoreboard, broadcaster badge and live fitness are on screen; substitutions and tactical calls stay in your hands while the game runs.',
    'match.b1t': 'TV broadcast camera', 'match.b1d': 'League-themed scoreboard, red card markers, stoppage time and live stamina bars.',
    'match.p2': 'While the match runs, drag and drop players in the squad panel or click two players to swap them; switch to one of ten preset formations and undo before you confirm. On the pitch, players dribble according to their attributes and try volleys, half-volleys and bicycle kicks.',
    'match.b2t': 'Goal replay', 'match.b3t': 'Pre-match studio',
    'match.alt1': '3D match: TV camera, scoreboard and player bars', 'match.alt2': 'Goal replay: low angle from behind the goal, full stands under the floodlights',
    'match.cap2': 'After a goal the last few seconds play again from another angle, in slow motion. Press R to replay the last 8 seconds.',
    'match.alt3': 'Pre-match: fixture strip, starting XI, game plan, opponent analysis and 3D kit preview',
    'match.cap3': 'Starting XI, a game plan drawn on the pitch, opponent analysis and a 3D kit choice on one screen.',
    'career.kicker': 'CHAPTER 02 · CHOOSE YOUR CLUB', 'career.title': 'Your career starts in a stadium',
    'career.lead': 'As you pick a league, its biggest stadium fills the screen. Pick a club and you are in its own ground, in front of its crest and current kit: board target, difficulty, squad-strength rank and star players at a glance.',
    'career.b1t': 'League stage', 'career.b2t': 'Club & board target',
    'career.alt1': 'League selection: stadium, logo, club and player counts', 'career.cap1': '41 leagues, 21 countries. The league you hover over takes the stage.',
    'career.alt2': 'Club selection: stadium, crest, difficulty, budget and star player cards', 'career.cap2': 'Browse clubs with the arrow keys, or roll the dice for a random one.',
    'kpi.leagues': 'Active leagues', 'kpi.countries': 'Countries',
    'transfer.kicker': 'CHAPTER 03 · TRANSFERS & FINANCES', 'transfer.title': 'Transfer centre: every euro accounted for',
    'transfer.lead': 'Filter players by pool, position, age, ability, value and wage; add the ones you like to your shortlist and build your own offer. The finances screen shows your balance, income, spending and upcoming payments at a glance.',
    'transfer.b1t': 'Transfer centre & contracts', 'transfer.b1d': 'Mini-pitch position filter, shortlist, instalment offers and contract talks.',
    'transfer.b2t': 'Finances & budget balance',
    'transfer.alt1': 'Transfer centre: filter panel, position picker on a mini pitch and player list',
    'transfer.alt2': 'Finances: balance trend, season income and spending',
    'transfer.cap2': 'Balance trend, income and spending split, budget balance and commitments.',
    'transfer.terms': 'Deal terms',
    'terms.t1': 'Four instalments', 'terms.d1': 'Pay part of the fee up front; the rest goes in instalments every eight weeks.',
    'terms.t2': 'Conditional bonus', 'terms.d2': 'The bonus you promise the selling club is paid once the player makes 15 appearances in a season.',
    'terms.t3': 'Loans and options', 'terms.d3': 'Wages are split between the two clubs by the agreed share; trigger a purchase option anytime.',
    'terms.t4': 'Budget balance', 'terms.d4': 'Every euro moved out of weekly wages lands in the transfer budget 52 times over, and vice versa.',
    'players.kicker': 'HALF-TIME · REAL DATA & KITS', 'players.title': 'Real players, current kits',
    'players.p1': 'Squads come from every club\'s 2026/27 list. Portraits are collected from official club sites and open sources; a photo that fails the single-face check is not used.',
    'players.p2': 'Kits are each club\'s and national team\'s current home design. In the 3D match a player wears the kit\'s body, sleeve, shorts and sock colours and pattern, with his own number on the back.',
    'players.p3': 'Player cards now come with a large portrait. Hover or press a single key for a quick look, and compare two players side by side in your squad.',
    'players.kits': 'Current home kits',
    'facts.clubs': 'Clubs', 'facts.kits': 'Real kits', 'facts.players': 'Players', 'facts.nations': 'National teams',
    'modes.kicker': 'CHAPTER 05 · GAME MODES', 'modes.title': 'More football beyond the career',
    'modes.lead': 'Career brings Manager Career, Real Manager, From Scratch, Player Career, Scenarios, Create Your Club and Chairman Mode. Quick Play features club & national Tournaments (World Cup & Euro), Draft and Dream Team; Online brings Play with a Friend.',
    'modes.b1t': 'Draft', 'modes.b2t': 'Dream Team & Tournament', 'modes.b3t': 'Play with a Friend',
    'modes.alt1': 'Draft: pitch, captain and five candidate cards', 'modes.cap1': 'Five candidates for the captain and every position; players who share a club, league or nation raise your chemistry.',
    'modes.alt2': 'Dream Team: ready-made squads and pitch preview', 'modes.cap2': 'Challenge Legends XIs, build your own dream eleven, or play World Cup & Euro tournaments with 69 national teams.',
    'modes.alt3': 'Play with a Friend: same computer or room code; match, draft and career', 'modes.cap3': 'A live match, a draft duel or a two-manager career on one device or via room code.',
    'club.kicker': 'CHAPTER 06 · CLUB MANAGEMENT', 'club.title': 'Run the club',
    'club.lead': 'Arrange the squad by drag and drop; a player out of position loses attributes according to fit. In training you see how close each player is to his next jump, his weekly efficiency and the peak he can reach; a slow decline sets in after 30.',
    'club.alt1': 'Squad pitch: rating, position, portrait and fitness cards', 'club.cap1': 'Squad and formation',
    'club.b1d': 'Drag-and-drop starting XI, natural position fit and live fitness.',
    'club.alt3': 'Stadium screen: capacity, stand cross-section and expansion options', 'club.cap3': 'Stadium', 'club.b2d': 'Expand the stands to raise capacity and gate income. As the ground grows, so does the 3D stadium in matches.',
    'club.alt4': 'Main menu: continue career, modes and open on your phone', 'club.cap4': 'Main menu',
    'club.b3d': 'Your club\'s stadium turns live under the night lights. One-click access to Career, Quick Play and Online mode groups.',
    'leagues.kicker': 'CHAPTER 07 · WORLD PYRAMID', 'leagues.title': '41 leagues, two pyramids',
    'leagues.lead': 'The Süper Lig and its lower tiers, Europe\'s big leagues and their second and third tiers, Switzerland, Denmark, Poland, Greece, Austria, Belgium, Scotland, Saudi Arabia, Brazil, MLS, Argentina, Mexico, Japan and eight women\'s leagues including the NWSL. National team offers arrive during international breaks; you can manage your country without leaving your club.',
    'pyr.men': 'Men\'s leagues', 'pyr.menDesc': 'Two- and three-tier promotion/relegation pyramids, domestic cups and Europe.',
    'pyr.women': 'Women\'s leagues', 'pyr.womenDesc': 'Separate pyramid, WSL–WSL 2 movement, NWSL playoffs and Women\'s Champions League.',
    'pyr.nations': 'National teams', 'pyr.nationsDesc': 'Manage international offers during breaks without leaving your club.',
    'plat.kicker': 'CHAPTER 08 · DOWNLOAD OR PLAY NOW', 'plat.title': 'Play on any screen',
    'plat.lead': 'Download the desktop app, or open the game in your browser with nothing to install. Your career is saved on your device, and moves to another one with a save file or through the cloud.',
    'plat.note': 'The desktop versions run offline. On a phone the game opens with its full layout in landscape. On a computer the game opens full screen and can also be played with a gamepad or keyboard alone.',
    'qr.alt': 'QR code for the play-in-browser link', 'qr.title': 'Open on your phone',
    'qr.text': 'Scan it with your phone camera and the game opens in the browser. Move your career over with a save file or through the cloud.',
    'final.kick': 'Kick-off, 2026/27', 'final.title': 'The season starts now',
    'final.lead': 'No install. Open it in your browser and pick your club. Your career is saved on this device and can be backed up to the cloud.',
    'foot.l1': 'TOUCHLINE 27, 2026/27 season. A personal, non-commercial fan project.',
    'foot.l2': 'Player models: Microsoft Rocketbox (MIT). Kit drawings: Wikipedia and Wikimedia Commons contributors (CC BY-SA). Club, league and broadcaster logos belong to their owners.',
  };

  const P = {
    tr: {
      you: 'Bu cihaz', play: 'Oyna', download: 'İndir', soon: 'Yakında', instant: 'Anında', installer: 'Kurulum (.exe)',
      web: ['Tarayıcı', 'Kurulum yok', 'Chrome, Edge, Safari ve Firefox\'un güncel sürümlerinde tam oyun.'],
      windows: ['Windows', 'Masaüstü uygulaması', 'Windows 10/11, 64 bit. Kurulumu çalıştır; masaüstü kısayolu eklenir. Çevrimdışı çalışır.'],
      linux: ['Linux', 'Masaüstü uygulaması', 'x64. Arşivi aç, klasördeki touchline27 dosyasını çalıştır.'],
      mac: ['macOS', 'Tarayıcıda', 'Safari veya Chrome\'da tam oyun. Safari\'de Dosya › Dock\'a Ekle ile uygulama gibi açılır.'],
      ios: ['iPhone ve iPad', 'Ana ekran uygulaması', 'Safari\'de aç, Paylaş › Ana Ekrana Ekle. Tam ekran ve yatay oynanır.'],
      android: ['Android', 'Uygulama olarak yükle', 'Chrome\'da aç, menüden Uygulamayı yükle. Tam ekran ve yatay oynanır.'],
      apk: '3D maç demosu (APK)',
      hint: { ios: 'Telefonu yan çevir. Tam ekran için Safari\'de Paylaş › Ana Ekrana Ekle.', android: 'Telefonu yan çevir. Tam ekran için Chrome menüsünden Uygulamayı yükle.', windows: 'Windows için çevrimdışı masaüstü sürümü de var.', linux: 'Linux için çevrimdışı masaüstü sürümü de var.' },
      mobilePlay: 'Hemen oyna', mobileHow: 'Ana ekrana ekle',
    },
    en: {
      you: 'Your device', play: 'Play', download: 'Download', soon: 'Coming soon', instant: 'Instant', installer: 'Installer (.exe)',
      web: ['Browser', 'No install', 'The full game in current Chrome, Edge, Safari and Firefox.'],
      windows: ['Windows', 'Desktop app', 'Windows 10/11, 64-bit. Run the installer; desktop shortcuts included. Works offline.'],
      linux: ['Linux', 'Desktop app', 'x64. Extract the archive and run touchline27.'],
      mac: ['macOS', 'In the browser', 'The full game in Safari or Chrome. In Safari, File › Add to Dock opens it like an app.'],
      ios: ['iPhone and iPad', 'Home Screen app', 'Open in Safari, then Share › Add to Home Screen. Plays full screen in landscape.'],
      android: ['Android', 'Install as an app', 'Open in Chrome and choose Install app from the menu. Plays full screen in landscape.'],
      apk: '3D match demo (APK)',
      hint: { ios: 'Turn your phone sideways. For full screen, tap Share › Add to Home Screen in Safari.', android: 'Turn your phone sideways. For full screen, choose Install app in the Chrome menu.', windows: 'There is also an offline desktop version for Windows.', linux: 'There is also an offline desktop version for Linux.' },
      mobilePlay: 'Play now', mobileHow: 'Add to Home Screen',
    },
  };

  const GLYPH = {
    web: '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="12"/><path d="M4 16h24M16 4c4 4 4 20 0 24M16 4c-4 4-4 20 0 24"/></svg>',
    windows: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 7.5l9.5-1.4v9.4H5zM16.5 5.8L27 4.3v11.2H16.5zM5 17.5h9.5v9.4L5 25.5zM16.5 17.5H27v11.2l-10.5-1.5z" class="fill"/></svg>',
    linux: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 4c-3 0-4.5 2.6-4.5 6 0 2-.8 3.3-2.3 5.4C7.4 17.9 6 20.6 6.6 23c.7 2.6 3.4 3.5 5.2 2.4 1.2.8 2.6 1.1 4.2 1.1s3-.3 4.2-1.1c1.8 1.1 4.5.2 5.2-2.4.6-2.4-.8-5.1-2.6-7.6C21.3 13.3 20.5 12 20.5 10 20.5 6.6 19 4 16 4z"/><circle cx="14" cy="10" r="1" class="fill"/><circle cx="18" cy="10" r="1" class="fill"/></svg>',
    mac: '<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="5" y="6" width="22" height="15" rx="2"/><path d="M12 26h8M16 21v5"/></svg>',
    ios: '<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="10" y="3.5" width="12" height="25" rx="2.6"/><path d="M14.5 25.2h3"/></svg>',
    android: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M8 14a8 8 0 0 1 16 0v1H8z"/><path d="M8 17h16v8a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2zM11 7.5L9.5 5M21 7.5L22.5 5"/></svg>',
  };

  const ua = navigator.userAgent || '';
  const tp = navigator.maxTouchPoints || 0;
  const OS = /iPhone|iPod|iPad/.test(ua) || (/Macintosh/.test(ua) && tp > 1) ? 'ios'
    : /Android/i.test(ua) ? 'android'
      : /Windows/i.test(ua) ? 'windows'
        : /Mac OS X|Macintosh/.test(ua) ? 'mac'
          : /Linux|X11|CrOS/i.test(ua) ? 'linux' : 'web';
  const MOBILE = OS === 'ios' || OS === 'android';
  const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Hareket durdurma tercihi (WCAG 2.2.2): kalıcı, tüm otomatik geçişleri ve lig şeridini durdurur
  const MOTION_KEY = 'tl27_site_motion';
  let motionPaused = false;
  try { motionPaused = localStorage.getItem(MOTION_KEY) === 'paused'; } catch { /* */ }
  const motionBtn = document.getElementById('motion-toggle');
  function applyMotion() {
    document.documentElement.classList.toggle('motion-paused', motionPaused);
    if (!motionBtn) return;
    motionBtn.setAttribute('aria-pressed', String(motionPaused));
    const tr = motionPaused ? 'Otomatik geçişleri başlat' : 'Otomatik geçişleri durdur';
    const en = motionPaused ? 'Resume automatic changes' : 'Pause automatic changes';
    motionBtn.setAttribute('aria-label', lang === 'en' ? en : tr);
    motionBtn.title = motionBtn.getAttribute('aria-label');
  }
  if (motionBtn) {
    motionBtn.hidden = REDUCED; // azaltılmış harekette zaten hiçbir şey kendiliğinden değişmez
    motionBtn.addEventListener('click', () => {
      motionPaused = !motionPaused;
      try { localStorage.setItem(MOTION_KEY, motionPaused ? 'paused' : 'on'); } catch { /* */ }
      applyMotion();
    });
  }

  const KEY = 'tl27_site_lang';
  let lang = 'tr';
  try { lang = localStorage.getItem(KEY) || (/^tr\b/i.test(navigator.language || '') ? 'tr' : 'en'); } catch { lang = 'tr'; }
  if (lang !== 'tr' && lang !== 'en') lang = 'tr';

  const playHref = document.querySelector('[data-play]')?.getAttribute('href') || './oyna/';
  const dlUrl = (k) => (DL.base ? DL.base.replace(/\/?$/, '/') + DL.files[k] : '');
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // ——— Platform satırları
  function renderPlatforms() {
    const list = document.getElementById('plat-list');
    if (!list) return;
    const t = P[lang];
    const order = ['web', 'windows', 'linux', 'mac', 'ios', 'android'].sort((a, b) => (b === OS) - (a === OS));
    list.innerHTML = order.map((k) => {
      const [name, what, detail] = t[k];
      const isDl = k === 'windows' || k === 'linux';
      const url = isDl ? dlUrl(k) : '';
      const size = isDl && DL.sizes[k] ? ` · ${esc(DL.sizes[k])}` : '';
      const meta = isDl ? `${k === 'windows' ? t.installer : '.tar.gz'}${size}` : t.instant;
      const action = isDl
        ? (url ? `<a class="btn primary" href="${esc(url)}" download>${t.download}</a>` : `<span class="btn soon" aria-disabled="true">${t.soon}</span>`)
        : `<a class="btn ${k === OS ? 'primary' : 'ghost'}" href="${esc(playHref)}">${t.play}</a>`;
      const apk = k === 'android' && dlUrl('apk') ? `<a class="plat-sub" href="${esc(dlUrl('apk'))}" download>${t.apk}${DL.sizes.apk ? ` · ${esc(DL.sizes.apk)}` : ''}</a>` : '';
      return `<li class="plat-row ${k === OS ? 'you' : ''}" data-os="${k}">
        <span class="plat-glyph">${GLYPH[k]}</span>
        <span class="plat-name"><b>${esc(name)}</b>${k === OS ? `<em>${t.you}</em>` : ''}</span>
        <span class="plat-what"><b>${esc(what)}</b><small>${esc(detail)}</small>${apk}</span>
        <span class="plat-meta">${meta}</span>
        <span class="plat-act">${action}</span>
      </li>`;
    }).join('');
  }

  // ——— Forma duvarı (36 kulüp = 9x4 / 6x6 / 4x9 simetrik ızgara) ve kesintisiz lig şeridi
  const KITS = ['gs', 'fb', 'bjk', 'ts', 'eng_arsenal', 'eng_liverpool', 'eng_chelsea', 'eng_manchester', 'eng_manchester_united', 'eng_aston_villa',
    'esp_real_madrid', 'esp_barcelona', 'esp_atletico_madrid', 'esp_sevilla', 'esp_villarreal', 'ita_juventus', 'ita_napoli', 'ita_roma', 'ger_munich', 'ger_dortmund', 'ger_leverkusen',
    'fra_marseille', 'fra_lyon', 'ned_ajax', 'ned_psv', 'ned_feyenoord', 'por_benfica', 'por_porto', 'sco_celtic', 'sco_rangers', 'ksa_al_nassr', 'ksa_al_hilal',
    'engw_arsenal', 'engw_chelsea', 'usaw_gotham_fc', 'usaw_portland_thorns_fc'];
  const LEAGUES = [
    ['trendyol-super-lig.svg', 'Trendyol Süper Lig'], ['premier-league.svg', 'Premier League'], ['laliga.svg', 'LaLiga'], ['serie-a.svg', 'Serie A'],
    ['bundesliga.svg', 'Bundesliga'], ['ligue-1.svg', 'Ligue 1'], ['eredivisie.png', 'Eredivisie'], ['primeira-liga.svg', 'Liga Portugal'],
    ['saudi-pro-league.svg', 'Saudi Pro League'], ['belgian-pro-league.png', 'Pro League'], ['scottish-premiership.svg', 'Scottish Premiership'],
    ['super-league-greece.svg', 'Super League Greece'], ['austrian-bundesliga.svg', 'Austrian Bundesliga'],
    ['wsl.svg', "Women's Super League"], ['liga-f.svg', 'Liga F'], ['frauen-bundesliga.svg', 'Frauen-Bundesliga'], ['nwsl.svg', 'NWSL'],
  ];
  const wall = document.getElementById('kit-wall');
  if (wall) {
    for (const k of KITS) {
      const f = document.createElement('figure');
      const img = document.createElement('img');
      img.src = `./assets/kits/${k}.webp`; img.alt = ''; img.decoding = 'async'; img.width = 64; img.height = 108;
      f.appendChild(img); wall.appendChild(f);
    }
  }
  const row = document.getElementById('league-row');
  if (row) {
    // Kesintisiz kayan şerit için iki kopya
    for (let pass = 0; pass < 2; pass++) {
      for (const [file, name] of LEAGUES) {
        const s = document.createElement('span');
        if (pass === 1) s.setAttribute('aria-hidden', 'true');
        const img = document.createElement('img');
        img.src = `./assets/leagues/${file}`; img.alt = pass === 0 ? name : ''; img.title = name; img.decoding = 'async';
        s.appendChild(img); row.appendChild(s);
      }
    }
  }

  // ——— 4K Lightbox
  const lb = document.getElementById('lightbox');
  if (lb) {
    const big = lb.querySelector('img');
    const close = () => { lb.hidden = true; big.src = ''; };
    document.querySelectorAll('.shot img').forEach((img) => {
      img.addEventListener('click', () => {
        const hi = (img.getAttribute('srcset') || '').split(',').map((x) => x.trim().split(' ')[0]).pop() || img.src;
        big.src = hi; big.alt = img.alt; lb.hidden = false;
      });
    });
    lb.addEventListener('click', (e) => { if (e.target === lb || e.target.tagName === 'BUTTON') close(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !lb.hidden) close(); });
  }

  // ——— Etkileşimli Hikaye Adımları (Beat Switcher) + Auto-Cycle
  const galleries = new Map();
  document.querySelectorAll('[data-beats]').forEach((list) => {
    const key = list.dataset.beats;
    const frameWrap = document.querySelector(`[data-gallery="${key}"]`);
    if (!frameWrap) return;
    const btns = [...list.querySelectorAll('.beat')];
    const frames = [...frameWrap.querySelectorAll('.shot')];
    const slideEl = list.closest('section[data-slide]');
    const slideIdx = Number(slideEl?.dataset.slide ?? -1);
    const state = { idx: 0, timer: null, manualPause: false, slideIdx, list, btns, frames };

    const setBeat = (nextIdx, userInitiated = false) => {
      const n = ((nextIdx % btns.length) + btns.length) % btns.length;
      const prev = state.idx;
      state.idx = n;
      btns.forEach((b, i) => {
        const on = i === n;
        b.classList.remove('on');
        if (on) { void b.offsetWidth; b.classList.add('on'); }
        b.setAttribute('aria-selected', String(on));
      });
      frames.forEach((f, i) => {
        f.classList.toggle('prev', i === prev && i !== n);
        f.classList.toggle('active', i === n);
      });
      state.cap();
      if (userInitiated) {
        clearInterval(state.timer);
        state.timer = null;
        if (!REDUCED) startCycle();
      }
    };
    // Alt yazı bandı: aktif adımın başlığı kareye yayın grafiği gibi yazılır
    state.cap = () => {
      const t = btns[state.idx]?.querySelector('b')?.textContent || '';
      frameWrap.dataset.cap = t;
      frameWrap.dataset.no = String(state.idx + 1).padStart(2, '0');
    };
    const startCycle = () => {
      clearInterval(state.timer);
      if (REDUCED || deckMode || btns.length < 2) return;
      state.timer = setInterval(() => {
        if (!deckMode && !state.manualPause && !motionPaused && activeSlide === state.slideIdx && lb?.hidden !== false) {
          setBeat(state.idx + 1, false);
        }
      }, 6000);
    };

    btns.forEach((b, i) => b.addEventListener('click', () => (deckMode ? goBeat(slideIdx, i) : setBeat(i, true))));
    state.cap();
    const pauseOn = () => { state.manualPause = true; list.classList.add('paused'); };
    const pauseOff = () => { state.manualPause = false; list.classList.remove('paused'); };
    list.addEventListener('mouseenter', pauseOn);
    list.addEventListener('mouseleave', pauseOff);
    frameWrap.addEventListener('mouseenter', pauseOn);
    frameWrap.addEventListener('mouseleave', pauseOff);

    state.setBeat = setBeat;
    state.startCycle = startCycle;
    galleries.set(slideIdx, state);
  });

  // ——— 3D Perspektif Kart Eğimi + Işık Yansıması
  if (!MOBILE && !REDUCED) {
    document.querySelectorAll('.tilt-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        const rx = (0.5 - py) * 6.5;
        const ry = (px - 0.5) * 8;
        card.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
        card.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
        card.style.transform = `perspective(1200px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale3d(1.01,1.01,1.01)`;
      });
      card.addEventListener('pointerleave', () => { card.style.transform = ''; });
    });
  }

  // ——— Sayaç Animasyonu (Slayt 03 ve 05)
  const counted = new WeakSet();
  function animateCounts(slideEl) {
    if (!slideEl || counted.has(slideEl)) return;
    counted.add(slideEl);
    if (REDUCED) return;
    slideEl.querySelectorAll('[data-count]').forEach((el) => {
      const target = Number(el.dataset.count);
      if (!Number.isFinite(target)) return;
      const start = performance.now();
      const dur = 580;
      const tick = (now) => {
        const t = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - t, 3);
        const val = Math.round(target * eased);
        el.textContent = el.hasAttribute('data-num')
          ? val.toLocaleString(lang === 'en' ? 'en-GB' : 'tr-TR')
          : String(val);
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }

  // ——— 10 Slaytlık Kaydırma & Geçiş Motoru
  const slides = [...document.querySelectorAll('.deck > section[data-slide]')];
  const anchors = [...document.querySelectorAll('.scroll-runway .anchor')];
  const nav = document.getElementById('nav');
  const navLinks = [...document.querySelectorAll('.nav-links a[data-jump]')];
  const marksEl = document.getElementById('rail-marks');
  const railFill = document.getElementById('rail-fill');
  const railClock = document.getElementById('rail-clock');
  const topFill = document.getElementById('top-fill');
  const hudIdx = document.getElementById('hud-idx');
  const btnPrev = document.getElementById('btn-prev');
  const btnNext = document.getElementById('btn-next');
  const finalEl = slides[slides.length - 1];
  const TOTAL = slides.length;
  const MINS = slides.map((s) => Number(s.dataset.min || 0));

  let activeSlide = 0;
  let targetPos = 0;
  let currentPos = 0;
  let deckMode = false;
  let mouseNX = 0.5;
  let mouseNY = 0.5;
  let slideTopsM = null;

  const isDeckViewport = () => !REDUCED && window.innerWidth > 960 && window.innerHeight >= 670;

  // Sabit sahnede her bölümün içeriği ekrana sığmalı: sığmayan içerik orantılı küçültülür (zoom);
  // %80'in altına inmek gerekirse sahne modu bırakılır ve sayfa normal akışla okunur (içerik asla kırpılmaz)
  const FIT_MIN = 0.8;
  const fitEls = slides.map((s) => s.querySelector(':scope > .slide-grid, :scope > .leagues-stage, :scope > .plat-stage'));
  function fitSlides() {
    fitEls.forEach((el) => { if (el) el.style.zoom = ''; });
    if (!document.documentElement.classList.contains('deck-mode')) return true;
    let ok = true;
    slides.forEach((s, i) => {
      const el = fitEls[i];
      if (!el) return;
      const cs = getComputedStyle(s);
      const avail = s.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
      const z0 = parseFloat(getComputedStyle(el).zoom) || 1;
      el.style.zoom = '1';
      const natural = el.offsetHeight;
      const fit = Math.min(z0, natural > 0 ? avail / natural : z0);
      if (fit < FIT_MIN) ok = false;
      el.style.zoom = fit < z0 - 0.001 ? fit.toFixed(3) : '';
    });
    if (!ok) fitEls.forEach((el) => { if (el) el.style.zoom = ''; });
    return ok;
  }

  function syncMode() {
    deckMode = isDeckViewport();
    document.documentElement.classList.toggle('deck-mode', deckMode);
    if (deckMode && !fitSlides()) {
      deckMode = false;
      document.documentElement.classList.remove('deck-mode');
    }
    if (!deckMode) {
      slides.forEach((s) => {
        s.style.removeProperty('--d');
        s.style.removeProperty('--abs');
        s.classList.add('is-visible');
      });
    }
    slideTopsM = null;
    updateTargetFromScroll();
    if (!deckMode) slides.forEach((s, i) => s.classList.toggle('is-active', i === activeSlide));
    syncReveal();
  }

  // Kaydırma düzeni: her slaytın bir "bekleme" payı (adımlar kaydırmayla ilerler) ve bir geçiş payı (1 ekran) vardır.
  const HOLD = slides.map((s, i) => {
    if (i === TOTAL - 1) return 0;
    const n = s.querySelector('[data-beats]')?.querySelectorAll('.beat').length || 0;
    return n > 1 ? 0.34 * n : (i === 0 ? 0.1 : 0.12);
  });
  const TOPS = [];
  HOLD.reduce((acc, h, i) => { TOPS[i] = acc; return acc + h + 1; }, 0);
  const HOLDP = slides.map(() => 0);
  anchors.forEach((a, i) => { a.style.height = `${(HOLD[i] + 1) * 100}vh`; });
  const slideTop = (i) => TOPS[Math.max(0, Math.min(TOTAL - 1, i))] * window.innerHeight;

  // Beat'e git: masaüstünde ilgili kaydırma konumuna, mobilde doğrudan adıma
  function goBeat(slideIdx, k) {
    const g = galleries.get(slideIdx);
    if (!g) return;
    const n = g.btns.length;
    const kk = ((k % n) + n) % n;
    if (!deckMode) { g.setBeat(kk, true); return; }
    const y = slideTop(slideIdx) + ((kk + 0.5) / n) * HOLD[slideIdx] * window.innerHeight;
    window.scrollTo({ top: y, behavior: REDUCED ? 'auto' : 'smooth' });
  }

  function jumpToSlide(index) {
    const idx = Math.max(0, Math.min(TOTAL - 1, index));
    if (deckMode) {
      window.scrollTo({ top: slideTop(idx), behavior: REDUCED ? 'auto' : 'smooth' });
    } else {
      slides[idx]?.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth', block: 'start' });
    }
  }

  document.querySelectorAll('[data-jump]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      jumpToSlide(Number(el.dataset.jump));
    });
  });
  // Bölüm çapaları (#mac-gunu, #platformlar...) kaydırma pistindedir; akış modunda pist gizli olduğundan
  // çapa bağlantıları ve adres çubuğundaki #çapa ilgili bölüme yönlendirilir (atlama bağlantısı dahil)
  const anchorIdx = new Map(anchors.map((a, i) => [a.id, i]));
  document.addEventListener('click', (e) => {
    const a = e.target.closest?.('a[href^="#"]');
    if (!a || a.hasAttribute('data-jump') || a.hasAttribute('data-rail-jump')) return;
    const idx = anchorIdx.get(a.getAttribute('href').slice(1));
    if (idx == null) return;
    e.preventDefault();
    jumpToSlide(idx);
    const target = slides[idx]?.querySelector('h1, h2');
    if (target) { target.setAttribute('tabindex', '-1'); target.focus({ preventScroll: true }); }
  });
  // Görseller/yazı tipleri yüklenirken bölüm konumu kayabilir: kullanıcı kaydırana kadar (en çok 4 sn) hedefte tutulur
  let hashPin = null;
  const unpin = () => { hashPin = null; };
  ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach((t) => window.addEventListener(t, unpin, { passive: true }));
  const pinScroll = () => { if (hashPin != null && !deckMode) slides[hashPin]?.scrollIntoView({ behavior: 'instant', block: 'start' }); };
  const syncHash = () => {
    const idx = anchorIdx.get(decodeURIComponent(location.hash.slice(1)));
    if (idx == null || deckMode) return;
    hashPin = idx;
    pinScroll();
    setTimeout(unpin, 4000);
  };
  window.addEventListener('hashchange', syncHash);
  btnPrev?.addEventListener('click', () => jumpToSlide(activeSlide - 1));
  btnNext?.addEventListener('click', () => jumpToSlide(activeSlide + 1));

  // Klavye kısayolları: ↑/↓ slayt değiştirir, ←/→ aktif slayttaki ekran görüntüsünü çevirir
  document.addEventListener('keydown', (e) => {
    if (!deckMode || (lb && !lb.hidden)) return;
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
    if (e.key === 'ArrowDown' || e.key === 'PageDown' || (e.key === ' ' && !e.shiftKey)) {
      e.preventDefault(); jumpToSlide(activeSlide + 1);
    } else if (e.key === 'ArrowUp' || e.key === 'PageUp' || (e.key === ' ' && e.shiftKey)) {
      e.preventDefault(); jumpToSlide(activeSlide - 1);
    } else if (e.key === 'Home') {
      e.preventDefault(); jumpToSlide(0);
    } else if (e.key === 'End') {
      e.preventDefault(); jumpToSlide(TOTAL - 1);
    } else if (e.key === 'ArrowRight' && galleries.has(activeSlide)) {
      e.preventDefault();
      const g = galleries.get(activeSlide);
      goBeat(activeSlide, g.idx + 1);
    } else if (e.key === 'ArrowLeft' && galleries.has(activeSlide)) {
      e.preventDefault();
      const g = galleries.get(activeSlide);
      goBeat(activeSlide, g.idx - 1);
    }
  });

  // Taç çizgisi durakları (00' → 90')
  const TR_MARK = {
    'nav.kickoff': 'Başlama', 'nav.match': 'Maç günü', 'nav.career': 'Kariyer', 'nav.transfer': 'Transfer',
    'nav.players': 'Oyuncular', 'nav.modes': 'Modlar', 'nav.club': 'Kulüp', 'nav.leagues': 'Ligler',
    'nav.platforms': 'Platformlar', 'nav.fulltime': 'Bitiş',
  };
  function buildMarks() {
    if (!marksEl) return;
    marksEl.innerHTML = slides.map((s, i) => {
      const key = s.dataset.mark;
      const label = lang === 'en' ? (EN[key] || TR_MARK[key]) : TR_MARK[key];
      const pct = (i / (TOTAL - 1)) * 100;
      return `<li data-top="${pct}"><a href="#${anchors[i]?.id || 'top'}" data-rail-jump="${i}" tabindex="-1"><b></b><span>${String(s.dataset.min).padStart(2, '0')}'<em>${esc(label)}</em></span></a></li>`;
    }).join('');
    marksEl.querySelectorAll('li[data-top]').forEach((li) => { li.style.top = `${li.dataset.top}%`; });
    marksEl.querySelectorAll('[data-rail-jump]').forEach((a) => {
      a.addEventListener('click', (e) => { e.preventDefault(); jumpToSlide(Number(a.dataset.railJump)); });
    });
    updateUIForSlide(activeSlide, currentPos / (TOTAL - 1));
  }

  function updateUIForSlide(idx, progress01) {
    const clamped = Math.max(0, Math.min(1, progress01));
    if (railFill) railFill.style.transform = `scaleY(${clamped})`;
    if (topFill) topFill.style.transform = `scaleX(${clamped})`;
    if (railClock) {
      let minute;
      if (Math.abs(targetPos - currentPos) < 0.08) {
        minute = MINS[idx];
      } else {
        const lo = Math.floor(Math.max(0, Math.min(TOTAL - 1, currentPos)));
        const hi = Math.min(TOTAL - 1, lo + 1);
        const frac = Math.max(0, currentPos - lo);
        minute = Math.round(MINS[lo] + (MINS[hi] - MINS[lo]) * frac);
      }
      railClock.textContent = `${String(minute).padStart(2, '0')}'`;
    }
    if (hudIdx) hudIdx.textContent = String(idx + 1).padStart(2, '0');
    if (btnPrev) btnPrev.disabled = idx <= 0;
    if (btnNext) btnNext.disabled = idx >= TOTAL - 1;
    nav?.classList.toggle('solid', clamped > 0.04 || window.scrollY > 40);
    navLinks.forEach((a) => a.classList.toggle('on', Number(a.dataset.jump) === idx));
    if (marksEl) {
      [...marksEl.children].forEach((li, i) => {
        li.classList.toggle('done', i < idx);
        li.classList.toggle('now', i === idx);
      });
    }
  }

  function onSlideEntered(idx) {
    if (idx === TOTAL - 1) finalEl?.classList.add('lit');
    animateCounts(slides[idx]);
    const g = galleries.get(idx);
    if (g) g.startCycle();
  }

  function updateTargetFromScroll() {
    if (deckMode) {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const v = (window.scrollY / maxScroll) * TOPS[TOTAL - 1];
      let i = TOTAL - 1;
      while (i > 0 && TOPS[i] > v) i--;
      const local = v - TOPS[i];
      targetPos = Math.max(0, Math.min(TOTAL - 1, i + (i < TOTAL - 1 ? Math.max(0, Math.min(1, local - HOLD[i])) : 0)));
      for (let j = 0; j < TOTAL; j++) HOLDP[j] = HOLD[j] ? Math.max(0, Math.min(1, (v - TOPS[j]) / HOLD[j])) : 0;
      // Beat adımı kaydırma konumundan türer; tüm galeriler kendi HOLDP değerine göre senkron tutulur (geri kaydırmada takılma olmaz)
      for (const [si, g] of galleries) {
        if (!HOLD[si]) continue;
        const hp = HOLDP[si];
        const n = g.btns.length;
        const raw = hp * n;
        const k = Math.min(n - 1, Math.floor(raw));
        if (k !== g.idx) g.setBeat(k, false);
        g.list.style.setProperty('--bp', (hp >= 1 ? 1 : raw - k).toFixed(3));
      }
    } else {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pr = Math.max(0, Math.min(1, window.scrollY / max));
      targetPos = pr * (TOTAL - 1);
      currentPos = targetPos;
      // Dar görünüm: bölüm üst kenarları önbellekten okunur (kaydırma sırasında zorlanmış yerleşim hesabı yok)
      if (!slideTopsM) slideTopsM = slides.map((s) => s.getBoundingClientRect().top + window.scrollY);
      const probe = window.scrollY + window.innerHeight * 0.4;
      let now = 0;
      slideTopsM.forEach((t, i) => { if (t <= probe) now = i; });
      if (window.scrollY >= max - 2) now = TOTAL - 1;
      if (now !== activeSlide) {
        slides[activeSlide]?.classList.remove('is-active');
        activeSlide = now;
        slides[now].classList.add('is-active');
        onSlideEntered(now);
      }
      updateUIForSlide(activeSlide, pr);
    }
  }

  // ——— Canlı Saha & Atmosfer Tuvali (60fps, bölüme göre şekil değiştirir)
  const canvas = document.getElementById('pitch-canvas');
  const ctx = canvas?.getContext('2d');
  let cw = 0; let ch = 0;
  const motes = Array.from({ length: 42 }, (_, i) => ({
    x: ((i * 73) % 100) / 100,
    y: ((i * 41) % 100) / 100,
    r: 0.9 + (i % 4) * 0.45,
    vx: (((i % 7) - 3) * 0.00004),
    vy: -0.00008 - (i % 5) * 0.00003,
    a: 0.14 + (i % 5) * 0.07,
  }));

  function resizeCanvas() {
    if (!canvas || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    cw = window.innerWidth;
    ch = window.innerHeight;
    canvas.width = Math.round(cw * dpr);
    canvas.height = Math.round(ch * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function drawPitchScene(t) {
    if (!ctx || !cw || !ch) return;
    ctx.clearRect(0, 0, cw, ch);
    const p = currentPos; // 0..9
    const mx = (mouseNX - 0.5) * 28;
    const my = (mouseNY - 0.5) * 18;

    // 1) İnce perspektif tebeşir saha geometrisi (kaydırdıkça kamera açısı değişir)
    const cx = cw * (0.5 + Math.sin(p * 0.65) * 0.08) + mx * 0.5;
    const cy = ch * (0.54 + Math.cos(p * 0.55) * 0.06) + my * 0.4;
    const rot = (p * 0.11 - 0.15) + mx * 0.0008;
    const scale = 1 + Math.sin(p * 0.9) * 0.08;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);
    ctx.scale(scale, scale * 0.62);

    const pw = Math.min(cw * 0.88, 1080);
    const ph = pw * 0.64;
    ctx.strokeStyle = 'rgba(244, 241, 234, 0.055)';
    ctx.lineWidth = 1.4;
    ctx.strokeRect(-pw / 2, -ph / 2, pw, ph);
    // Orta çizgi ve santra dairesi
    ctx.beginPath();
    ctx.moveTo(0, -ph / 2); ctx.lineTo(0, ph / 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, ph * 0.19, 0, Math.PI * 2);
    ctx.stroke();
    // Ceza sahaları
    const boxW = pw * 0.16; const boxH = ph * 0.56;
    ctx.strokeRect(-pw / 2, -boxH / 2, boxW, boxH);
    ctx.strokeRect(pw / 2 - boxW, -boxH / 2, boxW, boxH);

    // 2) Bölüm 1-7 arasında canlı pas üçgenleri / taktik top izi
    const tacticAlpha = Math.max(0, 1 - Math.abs(p - 3.5) / 4.2) * 0.22;
    if (tacticAlpha > 0.01) {
      const nodes = [
        [-pw * 0.28, -ph * 0.18],
        [-pw * 0.06, ph * 0.14],
        [pw * 0.14, -ph * 0.12],
        [pw * 0.34, ph * 0.08],
      ];
      ctx.strokeStyle = `rgba(207, 175, 120, ${tacticAlpha.toFixed(3)})`;
      ctx.setLineDash([6, 8]);
      ctx.lineDashOffset = -t * 0.03;
      ctx.beginPath();
      nodes.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
      ctx.stroke();
      ctx.setLineDash([]);
      // Hareketli taktik top
      const seg = ((t * 0.00028) % 1) * (nodes.length - 1);
      const si = Math.floor(seg);
      const sf = seg - si;
      const a = nodes[si]; const b = nodes[Math.min(nodes.length - 1, si + 1)];
      const bx = a[0] + (b[0] - a[0]) * sf;
      const by = a[1] + (b[1] - a[1]) * sf;
      ctx.fillStyle = `rgba(244, 241, 234, ${(tacticAlpha * 2.4).toFixed(3)})`;
      ctx.beginPath(); ctx.arc(bx, by, 4.5, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();

    // 3) Stadyum ışığında süzülen sıcak toz parçacıkları
    const warmBoost = p > 8 ? 1.55 : 1;
    for (const m of motes) {
      if (!REDUCED) {
        m.x = (m.x + m.vx + 1) % 1;
        m.y = (m.y + m.vy + 1) % 1;
      }
      const x = m.x * cw + mx * (m.r * 0.35);
      const y = m.y * ch + my * (m.r * 0.35);
      ctx.fillStyle = p > 7.5
        ? `rgba(255, 240, 200, ${(m.a * warmBoost).toFixed(3)})`
        : `rgba(244, 241, 234, ${(m.a * 0.8).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(x, y, m.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // ——— Ana 60fps Animasyon Döngüsü
  function frame(now) {
    if (deckMode) {
      const diff = targetPos - currentPos;
      if (Math.abs(diff) > 0.0005) currentPos += diff * 0.16;
      else currentPos = targetPos;

      const nearest = Math.max(0, Math.min(TOTAL - 1, Math.round(currentPos)));
      if (nearest !== activeSlide) {
        activeSlide = nearest;
        onSlideEntered(nearest);
      }

      for (let i = 0; i < TOTAL; i++) {
        const d = i - currentPos;
        const abs = Math.abs(d);
        const s = slides[i];
        const vis = abs < 1.15;
        s.classList.toggle('is-visible', vis);
        s.classList.toggle('is-active', i === activeSlide);
        if (vis) {
          s.style.setProperty('--d', d.toFixed(4));
          s.style.setProperty('--abs', abs.toFixed(4));
          s.style.setProperty('--hp', HOLDP[i].toFixed(4));
        }
      }
      updateUIForSlide(activeSlide, currentPos / (TOTAL - 1));
    }

    drawPitchScene(now);
    if (!REDUCED) requestAnimationFrame(frame);
  }

  // Mobil görünüm için final sahnesini ve sayaçları izle
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((ents) => ents.forEach((e) => {
      if (!deckMode && e.isIntersecting) {
        const idx = Number(e.target.dataset.slide);
        onSlideEntered(idx);
      }
    }), { threshold: 0.3 });
    slides.forEach((s) => io.observe(s));
  }

  // Mobil / dar görünüm: öğeler görünür alana girdikçe bir kez yumuşakça belirir (yalnız opacity + transform)
  const RV_SEL = '.story-col > *, .visual-col, .leagues-head > *, .pillar, .plat-row';
  let rvIO = null;
  function syncReveal() {
    const want = !deckMode && !REDUCED && 'IntersectionObserver' in window;
    document.documentElement.classList.toggle('reveal-m', want);
    if (!want) { rvIO?.disconnect(); rvIO = null; return; }
    if (rvIO) return;
    rvIO = new IntersectionObserver((ents) => ents.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('rv-in'); rvIO.unobserve(e.target); }
    }), { rootMargin: '0px 0px -10% 0px', threshold: 0.06 });
    document.querySelectorAll(RV_SEL).forEach((el) => { if (!el.classList.contains('rv-in')) rvIO.observe(el); });
  }

  // ——— TR / EN Dil Uygulaması
  function applyLang() {
    document.documentElement.lang = lang;
    const swap = (el, key, set, get) => {
      if (el.dataset.trSaved == null) el.dataset.trSaved = get();
      set(lang === 'en' && EN[key] != null ? EN[key] : el.dataset.trSaved);
    };
    document.querySelectorAll('[data-i18n]').forEach((el) => swap(el, el.dataset.i18n, (v) => { el.textContent = v; }, () => el.textContent));
    document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
      if (el.dataset.trAlt == null) el.dataset.trAlt = el.alt;
      el.alt = lang === 'en' && EN[el.dataset.i18nAlt] ? EN[el.dataset.i18nAlt] : el.dataset.trAlt;
    });
    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      if (el.dataset.trAria == null) el.dataset.trAria = el.getAttribute('aria-label') || '';
      el.setAttribute('aria-label', lang === 'en' && EN[el.dataset.i18nAria] ? EN[el.dataset.i18nAria] : el.dataset.trAria);
    });
    const n = document.querySelector('[data-num]');
    if (n) n.textContent = Number(n.dataset.num).toLocaleString(lang === 'en' ? 'en-GB' : 'tr-TR');
    document.querySelectorAll('.lang button').forEach((b) => {
      b.classList.toggle('on', b.dataset.lang === lang);
      b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
    });
    const t = P[lang];
    if (MOBILE) {
      document.querySelectorAll('.hero-cta [data-play], .final [data-play]').forEach((a) => { a.textContent = t.mobilePlay; });
      const sec = document.querySelector('.hero-cta a[href="#platformlar"]');
      if (sec) sec.textContent = t.mobileHow;
    }
    const hint = document.getElementById('hero-device');
    const h = t.hint[OS];
    if (hint) { hint.hidden = !h || ((OS === 'windows' || OS === 'linux') && !DL.base); hint.textContent = h || ''; }
    renderPlatforms();
    buildMarks();
    galleries.forEach((g) => g.cap());
    applyMotion();
    if (typeof syncMode === 'function' && slides.length) syncMode();
  }

  document.querySelectorAll('.lang button').forEach((b) => b.addEventListener('click', () => {
    lang = b.dataset.lang;
    try { localStorage.setItem(KEY, lang); } catch { /* */ }
    applyLang();
  }));

  window.addEventListener('pointermove', (e) => {
    mouseNX = e.clientX / Math.max(1, window.innerWidth);
    mouseNY = e.clientY / Math.max(1, window.innerHeight);
  }, { passive: true });
  window.addEventListener('scroll', updateTargetFromScroll, { passive: true });
  window.addEventListener('resize', () => { resizeCanvas(); syncMode(); });
  // Görseller/yazı tipleri yüklenince ya da metin dili değişince dar görünümde bölüm konumları yeniden ölçülür
  if ('ResizeObserver' in window) {
    const deckEl = document.getElementById('deck');
    if (deckEl) new ResizeObserver(() => { slideTopsM = null; pinScroll(); if (!deckMode) updateTargetFromScroll(); }).observe(deckEl);
  }

  document.documentElement.classList.toggle('is-mobile', MOBILE);
  const qr = document.getElementById('plat-qr');
  if (qr) qr.hidden = MOBILE;

  resizeCanvas();
  applyLang();
  syncMode();
  document.fonts?.ready.then(() => syncMode());
  syncHash();
  window.addEventListener('load', () => { syncMode(); pinScroll(); });
  onSlideEntered(0);
  if (REDUCED) drawPitchScene(0);
  else requestAnimationFrame(frame);
})();
