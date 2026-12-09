  // ------------------------------------------------------------------ looks: SHELL layout, app icons, folder icons
  // S.theme.layout: 'paper' (default) | 'shell'  — SHELL's ledger layout: mono everything, a mono header block, a thin stacked clock.
  // S.theme.icons:  'off' (default) | 'color' | 'tint'  — small app icons beside names on Home.
  // S.theme.ficons: 'off' (default) | 'filled' | 'line' — a generic icon beside each folder's name; each folder keeps its own {g, c}.
  const FICONS = {
    coin: '<circle cx="12" cy="12" r="7"/><path d="M14.5 9.5c-.5-.8-1.4-1.2-2.5-1.2-1.4 0-2.5.7-2.5 1.8 0 2.6 5 1.4 5 4 0 1.1-1.1 1.9-2.5 1.9-1.2 0-2.2-.5-2.6-1.4M12 6.8v1.5M12 15.8v1.4"/>',
    heart: '<path d="M12 18.5s-6.5-4-6.5-8.6A3.4 3.4 0 0 1 12 8.2a3.4 3.4 0 0 1 6.5 1.7c0 4.6-6.5 8.6-6.5 8.6z"/>',
    people: '<circle cx="9" cy="9.5" r="2.6"/><path d="M4.5 18c.4-2.6 2.2-4 4.5-4s4.1 1.4 4.5 4"/><circle cx="16" cy="9" r="2.2"/><path d="M15.5 13.2c2 0 3.6 1.2 4 3.8"/>',
    spark: '<path d="M12 4.5c.6 4 2.9 6.4 7 7-4.1.6-6.4 3-7 7-.6-4-2.9-6.4-7-7 4.1-.6 6.4-3 7-7z"/>',
    phones: '<path d="M5.5 13.5v-1a6.5 6.5 0 0 1 13 0v1"/><rect x="4.5" y="13.5" width="3.5" height="5" rx="1.2"/><rect x="16" y="13.5" width="3.5" height="5" rx="1.2"/>',
    film: '<rect x="4.5" y="5.5" width="15" height="13" rx="2"/><path d="M8.5 5.5v13M15.5 5.5v13M4.5 9.5h4M4.5 14.5h4M15.5 9.5h4M15.5 14.5h4"/>',
    brief: '<rect x="4.5" y="8" width="15" height="10.5" rx="2"/><path d="M9.5 8V6.5a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1V8M4.5 12.5h15"/>',
    shield: '<path d="M12 4.5 18.5 7v4.5c0 3.8-2.8 6.4-6.5 7.5-3.7-1.1-6.5-3.7-6.5-7.5V7z"/>',
    cart: '<path d="M4.5 5.5h2l1.6 9h9l1.5-6.5H7.4"/><circle cx="9.5" cy="18" r="1.1"/><circle cx="16" cy="18" r="1.1"/>',
    plane: '<path d="M10.5 13.5 5 12l1-1.5 5 .3 3.6-4.2a1.3 1.3 0 0 1 1.9 1.8L12.4 12l.4 5-1.5 1-1.6-5.4z"/>',
    game: '<rect x="4.5" y="8" width="15" height="9" rx="4.5"/><path d="M8.5 11v3M7 12.5h3"/><circle cx="15.5" cy="12.5" r=".8"/>',
    book: '<path d="M5.5 6.5c2.3-.9 4.6-.9 6.5.5v11c-1.9-1.4-4.2-1.4-6.5-.5zM18.5 6.5c-2.3-.9-4.6-.9-6.5.5v11c1.9-1.4 4.2-1.4 6.5-.5z"/>',
    pulse: '<path d="M4.5 12.5h3.5l2-4.5 3.5 8 2-3.5h4"/>',
    leaf: '<path d="M6 18c0-7 4.5-11.5 12-12-.4 7.5-5 12-12 12zM6 18l6-6"/>',
    home: '<path d="M5.5 11 12 5.5l6.5 5.5v7.5h-4.5v-4.5h-4v4.5H5.5z"/>',
    cup: '<path d="M6 9.5h10v4.5a4 4 0 0 1-4 4h-2a4 4 0 0 1-4-4zM16 11h1.2a2 2 0 0 1 0 4H16M9 4.5v2.5M12 4.5v2.5"/>',
    star: '<path d="m12 5 2.1 4.4 4.8.6-3.5 3.3.9 4.7L12 15.8 7.7 18l.9-4.7-3.5-3.3 4.8-.6z"/>',
    tool: '<path d="M14.5 5.5a3.5 3.5 0 0 0-3.8 4.6L5.5 15.3a1.6 1.6 0 0 0 2.2 2.2l5.2-5.2a3.5 3.5 0 0 0 4.6-3.8l-2 2-2-.5-.5-2z"/>',
    cal: '<rect x="5" y="6" width="14" height="13" rx="2"/><path d="M5 10h14M9 4.5v3M15 4.5v3"/>',
    bolt: '<path d="M13 4.5 6.5 13H12l-1 6.5L17.5 11H12z"/>',
    chat: '<path d="M5 6.5A1.5 1.5 0 0 1 6.5 5h11A1.5 1.5 0 0 1 19 6.5v8a1.5 1.5 0 0 1-1.5 1.5H10l-3.5 3v-3A1.5 1.5 0 0 1 5 14.5z"/>',
    cam: '<rect x="4.5" y="7.5" width="15" height="11" rx="2.5"/><circle cx="12" cy="13" r="3"/><path d="M9 7.5 10 5.5h4l1 2"/>',
    note: '<path d="M10 17V7l8-1.5v10"/><circle cx="8" cy="17" r="2"/><circle cx="16" cy="15.5" r="2"/>',
    globe: '<circle cx="12" cy="12" r="7"/><path d="M5 12h14M12 5c2.2 2.4 2.2 11.6 0 14M12 5c-2.2 2.4-2.2 11.6 0 14"/>'
  };
  const FPAL = [['Clay', '#C4551F'], ['Coral', '#E5484D'], ['Pink', '#D6409F'], ['Grape', '#8E4EC6'], ['Indigo', '#3E63DD'], ['Sky', '#0090FF'],
    ['Teal', '#12A594'], ['Green', '#30A46C'], ['Lime', '#7DA82B'], ['Amber', '#E2A336'], ['Brown', '#8F6E4E'], ['Ink', '']];   // Ink = the theme's text color
  const FGUESS = [[/financ|bank|money|pay|budget/, 'coin', '#30A46C'], [/dat|love/, 'heart', '#E5484D'], [/social|friend/, 'people', '#3E63DD'], [/\bai\b|^ai$|bot|gpt/, 'spark', '#C4551F'],
    [/audio|music|podcast|sound/, 'phones', '#8E4EC6'], [/media|video|photo|watch|tv/, 'film', '#D6409F'], [/work|office|job/, 'brief', '#8F6E4E'], [/proton|secur|privacy|vault/, 'shield', '#3E63DD'],
    [/shop|store|buy/, 'cart', '#E2A336'], [/travel|trip|fly/, 'plane', '#0090FF'], [/game|play/, 'game', '#8E4EC6'], [/read|book|news/, 'book', '#8F6E4E'], [/health|fit|gym/, 'pulse', '#E5484D'],
    [/home|house/, 'home', '#12A594'], [/food|eat|coffee/, 'cup', '#8F6E4E'], [/tool|util/, 'tool', '#3A3936'], [/cal|plan/, 'cal', '#0090FF'], [/chat|message/, 'chat', '#0090FF']];
  function folderIconOf(f) {
    if (f.icon && FICONS[f.icon.g]) return f.icon;
    const n = String(f.name || '').toLowerCase(), hit = FGUESS.find((x) => x[0].test(n));
    if (hit) return { g: hit[1], c: hit[2] };
    let h = 0; for (const ch of n) h = (h * 31 + ch.charCodeAt(0)) % 997;
    return { g: 'star', c: FPAL[h % 11][1] };
  }
  function ficonHTML(ic, size, style) {
    const col = ic.c || 'var(--ink)', g = FICONS[ic.g] || FICONS.star;
    if (style === 'line') return '<span class="ficon line" aria-hidden="true" style="width:' + size + 'px;height:' + size + 'px"><svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="stroke:' + col + '">' + g + '</svg></span>';
    const s = Math.round(size * 0.7);
    return '<span class="ficon" aria-hidden="true" style="width:' + size + 'px;height:' + size + 'px;border-radius:' + Math.round(size * 0.3) + 'px;background:' + col + '"><svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="stroke:' + (ic.c ? '#FFFFFF' : 'var(--bg)') + '">' + g + '</svg></span>';
  }
  const folderIcon = (f, size) => (S.theme.ficons === 'filled' || S.theme.ficons === 'line' ? ficonHTML(folderIconOf(f), size || 22, S.theme.ficons) : '');

  // Small app icons on Home. Tinted = the real icon redrawn in the theme's two colors (an SVG duotone filter).
  const homeIcon = (key) => {
    if (S.theme.icons !== 'color' && S.theme.icons !== 'tint') return '';
    const a = byKey.get(key) || { label: '?' };
    return '<span class="hic' + (S.theme.icons === 'tint' ? ' tint' : '') + '">' + appIcon(a) + '</span>';
  };
  function updateDuo(c) {
    const lo = rgbOf(c.ink), mid = rgbOf(mix(c.ink, c.bg, 0.55)), hi = rgbOf(c.bg);
    ['R', 'G', 'B'].forEach((ch, i) => { const f = document.getElementById('duo' + ch); if (f) f.setAttribute('tableValues', [lo[i], lo[i], mid[i], hi[i]].map((v) => (v / 255).toFixed(3)).join(' ')); });
  }

  // Layouts: 'paper' | 'shell' | 'maison'. Picking Maison the first time over the default Paper color also picks Maison's cream.
  function setLayout(l) {
    const patch = { layout: l };
    if (l === 'maison' && S.theme.color === 'paper' && !S.theme.auto) patch.color = 'maison';
    if (l !== 'maison' && S.theme.color === 'maison') patch.color = 'paper';
    // Big update arranges Home as the labelled icon grid with the dock
    if (l === 'big') Object.assign(patch, { view: 'grid', org: 'dock', gnames: true });
    setTheme(patch); renderHome();
  }
  // Maison (jere.ing's front door): a top row of page links, a serif clock, the date as a headline.
  const DAYF = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const MONF = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const nth = (n) => n + (n % 100 >= 11 && n % 100 <= 13 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');
  function maisonDate(d) {
    const L = S.theme.live;
    const wx = S.theme.wx === 'real' && L && L.code >= 0
      ? (L.temp != null ? L.temp + '°, ' : '') + esc(String(WX_TEXT[L.code] || 'weather').toLowerCase()) + ' in Reston.'
      : MONF[d.getMonth()] + ' in Reston.';
    return DAYF[d.getDay()] + ', <em>the ' + nth(d.getDate()) + '.</em><br>' + wx;
  }
  function goMaison(w) {
    if (w === 'cal') { setOver(''); goPage(-1); }
    else if (w === 'fold') { setOver(''); goPage(1); }
    else setOver(w === 'now' ? 'now' : 'search');
  }

  function applyLayout() {
    const on = S.theme.layout === 'shell';
    $('#app').classList.toggle('ledger', on);
    $('#app').classList.toggle('maison', S.theme.layout === 'maison');
    $('#app').classList.toggle('big', S.theme.layout === 'big');
    if (on && !document.getElementById('font-ledgerclock')) {
      const l = document.createElement('link'); l.id = 'font-ledgerclock'; l.rel = 'stylesheet';
      l.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@100&display=swap'; document.head.appendChild(l);
    }
  }
  function ledgerHead(d) {
    const two = (n) => String(n).padStart(2, '0');
    const today = (EVENTS || []).filter((e) => { const t = new Date(e.start); return t.toDateString() === d.toDateString(); }).length;
    const waiting = (NOTIFS || []).length;
    const L = S.theme.live, wx = S.theme.wx === 'real' && L && L.code >= 0 ? '<p>' + (L.temp != null ? L.temp + '°' : '--') + ' / ' + esc(WX_TEXT[L.code] || 'Weather') + '</p>' : '';
    return '<p>Paper [Home]</p><p>' + DN[d.getDay()] + ' ' + d.getDate() + ' ' + MN[d.getMonth()] + '</p><p class="gap">' + two(today) + ' / Today</p><p>' + two(waiting) + ' / Waiting</p>' + wx;
  }

  // Hold a folder → Icon
  let ficonFolder = -1;
  function openFolderIcon(i) {
    ficonFolder = i; sheetKind = 'ficon';
    if (S.theme.ficons !== 'filled' && S.theme.ficons !== 'line') { S.theme.ficons = 'filled'; save(); renderFolders(); }
    const f = S.folders[i];
    openSheet('<div class="fihead"><span id="fiPrev"></span><div><h2 style="margin:0">' + esc(f.name) + '</h2><p class="hint" style="margin:2px 0 0">Folder icon</p></div></div>' +
      '<div class="grp"><p class="mono">Style · every folder</p><div class="seg3"><button class="btn sm" data-fis="filled">Filled</button><button class="btn sm" data-fis="line">Line</button><button class="btn sm" data-fis="off">None</button></div></div>' +
      '<div class="grp"><p class="mono">Color</p><div class="fpal">' + FPAL.map(([n, c]) => '<button class="fsw" data-fic="' + n + '" aria-label="' + n + '" style="background:' + (c || 'var(--ink)') + '"></button>').join('') + '</div></div>' +
      '<div class="grp"><p class="mono">Icon</p><div class="fgrid">' + Object.keys(FICONS).map((g) => '<button class="fg" data-fig="' + g + '" aria-label="' + g + '"></button>').join('') + '</div></div>');
    markFolderIcon();
  }
  function markFolderIcon() {
    if (sheetKind !== 'ficon' || !S.folders[ficonFolder]) return;
    const ic = folderIconOf(S.folders[ficonFolder]), style = S.theme.ficons === 'line' ? 'line' : 'filled';
    $('#fiPrev').innerHTML = ficonHTML(ic, 48, style);
    document.querySelectorAll('#sbody [data-fis]').forEach((b) => b.classList.toggle('on', b.dataset.fis === (S.theme.ficons || 'off')));
    document.querySelectorAll('#sbody [data-fic]').forEach((b) => { const c = (FPAL.find((p) => p[0] === b.dataset.fic) || [])[1]; b.classList.toggle('on', (c || '') === (ic.c || '')); });
    document.querySelectorAll('#sbody [data-fig]').forEach((b) => { b.innerHTML = ficonHTML({ g: b.dataset.fig, c: ic.c }, 30, style); b.classList.toggle('on', b.dataset.fig === ic.g); });
  }
  function setFolderIcon(patch) {
    const f = S.folders[ficonFolder]; if (!f) return;
    f.icon = Object.assign({}, folderIconOf(f), patch); save(); renderFolders(); markFolderIcon(); haptic('tick');
  }

  // ------------------------------------------------------------------ Big update (0.15.0)
  // A labelled 3-column grid at the thumb with the next thing under the date, all folders on one screen,
  // the week as one list, Now with names, Reply and switches, search that sits on the keyboard.
  const isBig = () => S.theme.layout === 'big';
  function batteryPct() { const b = J(call('battery'), {}); return b && b.pct != null ? b.pct + '%' + (b.charging ? ' charging' : '') : ''; }
  function wxShort() { const L = S.theme.live; return S.theme.wx === 'real' && L && L.code >= 0 ? (L.temp != null ? L.temp + '° ' : '') + String(WX_TEXT[L.code] || '').toLowerCase() : ''; }
  function bigStatus(d) { return [DN[d.getDay()] + ' ' + d.getDate() + ' ' + MN[d.getMonth()], wxShort(), batteryPct()].filter(Boolean).join(' · '); }
  function whenShort(e) {
    const s = new Date(e.start), dd = Math.round((dayStart(s) - dayStart(new Date())) / 864e5);
    const day = dd === 0 ? 'Today' : dd === 1 ? 'Tomorrow' : DN[s.getDay()];
    return day + ' ' + (e.allDay ? 'all day' : hm(s));
  }
  function inText(ms) {
    const m = Math.round(ms / 6e4);
    if (m < 1) return 'now'; if (m < 60) return 'in ' + m + ' min';
    const h = Math.round(m / 60); if (h < 36) return 'in ' + h + ' h';
    return 'in ' + Math.round(h / 24) + ' days';
  }
  function renderNext() {
    const bn = $('#bnext');
    const ev = isBig() && S.theme.bnext !== false ? nextEvent() : null;
    const soon = ev && ev.start - Date.now() < 7 * 864e5;
    bn.hidden = !soon;
    if (soon) {
      bn.innerHTML = '<i style="background:' + esc(ev.color || 'var(--acc)') + '"></i><span class="bt">' + esc(ev.title || '(No title)') + '</span><span class="mono">' + esc(ev.start <= Date.now() ? 'Now · until ' + hm(new Date(ev.end)) : whenShort(ev)) + '</span>';
      bn.setAttribute('aria-label', 'Next: ' + (ev.title || '') + ', ' + whenShort(ev) + '. Open the calendar');
    }
  }
  // folders: your order, with the private ones (Finance, Dating) last
  const PRIVATE = /^(finance|dating)$/i;
  function bigFolderOrder(list) { return list.map((f, i) => [f, i]).sort((a, b) => (PRIVATE.test(a[0].name) - PRIVATE.test(b[0].name)) || (a[1] - b[1])); }
  function bigFolders(list) {
    const tint = S.theme.icons === 'tint' ? ' tint' : '';
    return bigFolderOrder(list).map(([f, i]) => {
      const apps = byUse(f.keys.map((k) => byKey.get(k)).filter(Boolean));
      const show = apps.slice(0, apps.length > 4 ? 3 : 4), more = apps.length - show.length;
      return '<button class="btile" data-tile="' + i + '" data-label="' + esc(f.name) + '" data-hold="' + (f.auto ? '' : 'folder:' + i) + '">' +
        '<span class="bh">' + folderIcon(f, 18) + '<span>' + esc(f.name) + '</span></span>' +
        '<span class="bmini' + tint + '">' + (apps.length ? show.map((a) => appIcon(a)).join('') + (more > 0 ? '<span class="tm more">+' + more + '</span>' : '') : '<span class="bempty">Empty</span>') + '</span></button>';
    }).join('');
  }
  function bigCal() {
    const today = dayStart(new Date()), out = [], nx = nextEvent();
    if (nx) out.push('<button class="bnextcard" data-ev="' + esc(nx.id) + '"><span class="mono">' + esc(nx.start <= Date.now() ? 'Now · until ' + hm(new Date(nx.end)) : 'Next · ' + inText(nx.start - Date.now())) + '</span>' +
      '<span class="bt">' + esc(nx.title || '(No title)') + '</span><span class="mono bwhen">' + esc(whenShort(nx)) + '</span></button>');
    for (let i = 0; i < 7; i++) {
      const d0 = today + i * 864e5, d1 = d0 + 864e5, d = new Date(d0);
      const evs = EVENTS.filter((e) => e.start < d1 && e.end > d0 && (!e.allDay || e.start >= d0 || i === 0));
      const label = (i === 0 ? 'Today · ' : i === 1 ? 'Tomorrow · ' : '') + DN[d.getDay()] + ' ' + d.getDate();
      out.push('<div class="bday"><div class="bdh"><span class="mono">' + label + '</span>' + (evs.length ? '' : '<button class="badd" data-addday="' + d0 + '">Free · <b>Add</b></button>') + '</div>' +
        evs.map((e) => {
          const t = e.allDay ? 'All day' : (e.start < d0 ? '…' : hm(new Date(e.start)));
          return '<button class="bev" data-ev="' + esc(e.id) + '"><span class="t">' + t + '</span><i style="background:' + esc(e.color || 'var(--line2)') + '"></i><span class="n"><span class="nt">' + esc(e.title || '(No title)') + '</span>' +
            (e.loc ? '<span class="nl">' + esc(e.loc) + '</span>' : '') + '</span></button>';
        }).join('') + '</div>');
    }
    return out.join('');
  }
  function addEventOn(day) {
    let s;
    if (day) { s = new Date(+day); s.setHours(9, 0, 0, 0); }
    if (!s || s.getTime() < Date.now()) { s = new Date(); s.setMinutes(0, 0, 0); s.setHours(s.getHours() + 1); }
    call('newEvent', '', s.getTime(), s.getTime() + 36e5, false);
  }
  // Now: switches instead of app shortcuts
  const BIGDOCK = [
    ['torch', 'Torch', DI('M9 3h6v4l-2 3v11h-2V10L9 7z')],
    ['silent', 'Silent', DI('M18 9a6 6 0 0 0-10.6-3.9 M6 9c0 6-3 8-3 8h13 M10.5 20a1.8 1.8 0 0 0 3 0 M4 4l16 16')],
    ['timer', 'Timer', DI('M12 21a8 8 0 1 0 0-16a8 8 0 1 0 0 16 M12 9v4l2.5 1.5 M9.5 2.5h5')],
    ['camera', 'Camera', DI('M4 8h3l2-3h6l2 3h3v11H4z M8.5 13a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0-7 0')],
    ['settings', 'Settings', DI('M4 8h10 M18 8h2 M4 16h2 M10 16h10 M14 8a2 2 0 1 0 4 0a2 2 0 1 0-4 0 M6 16a2 2 0 1 0 4 0a2 2 0 1 0-4 0')]
  ];
  function bigSwitch(k) {
    if (k === 'torch') { const on = !S.torch; if (call('torch', on)) { S.torch = on; save(); haptic('tap'); renderNow(); } else toast('Couldn’t reach the torch'); return true; }
    if (k === 'silent') {
      const p = J(call('perms'), {});
      if (!p.dnd) { toast('Allow Do Not Disturb for Paper first'); call('askPerm', 'dnd'); return true; }
      const on = !S.dnd; if (call('setDnd', on)) { S.dnd = on; save(); haptic('tap'); toast(on ? 'Silent on' : 'Silent off'); renderNow(); } return true;
    }
    if (k === 'timer') { timerSheet(); return true; }
    return false;
  }
  function timerSheet() {
    sheetKind = 'timer';
    openSheet('<h2>Timer</h2><div class="btimer">' + [1, 3, 5, 10, 15, 20, 25, 30, 45, 60].map((m) => '<button class="btn" data-timer="' + m * 60 + '">' + m + ' min</button>').join('') + '</div>' +
      '<p class="hint">Or type “timer 12” in search.</p>');
  }
  function startTimer(sec) {
    closeSheet();
    const label = sec % 3600 === 0 ? sec / 3600 + ' h' : sec % 60 === 0 ? sec / 60 + ' min' : sec + ' s';
    toast(call('timer', sec, 'Paper') ? 'Timer · ' + label : 'No clock app took the timer');
  }
  function timerResult(ql) {
    const m = ql.match(/^timer\s*(\d+)\s*(s|sec|secs|seconds|m|min|mins|minutes|h|hr|hrs|hours)?$/);
    if (!m) return null;
    const n = +m[1], u = (m[2] || 'm').charAt(0); if (!n) return null;
    const sec = u === 's' ? n : u === 'h' ? n * 3600 : n * 60;
    return { n: 'Timer · ' + n + (u === 's' ? ' s' : u === 'h' ? ' h' : ' min'), w: 'Clock', f: () => startTimer(sec) };
  }
  // search: the empty state, built to sit just above the keyboard
  function bigSearchEmpty() {
    const sug = suggested(), rec = (S.recent || []).slice(0, 3);
    const chips = ['Timer', 'Torch', S.theme.gnames ? 'Hide names' : 'Show names', S.jere ? 'Plain mode' : 'Jere mode', 'Themes', 'Fun stuff'];
    return (rec.length ? '<section class="glass card"><span class="mono">Recent</span>' + rec.map((r, i) => '<button class="row" data-recent="' + i + '"><span class="rl">' + rowIcon(r) + '<span class="l">' + esc(r.n) + '</span></span><span class="r mono">' + esc(r.w) + '</span></button>').join('') + '</section>' : '') +
      (sug.length ? '<section class="glass card"><span class="mono">Suggested</span><div class="bsug' + (S.theme.icons === 'tint' ? ' tint' : '') + '">' + sug.map((a) => '<button class="fi" data-open="' + esc(a.key) + '" data-label="' + esc(a.label) + '">' + appIcon(a) + '<span class="fil">' + esc(shortName(a.label)) + '</span></button>').join('') + '</div></section>' : '') +
      '<section class="glass card"><span class="mono">Try</span><div class="bchips">' + chips.map((c) => '<button class="bchip" data-cmd="' + esc(c) + '">' + esc(c.toLowerCase()) + '</button>').join('') + '</div></section>';
  }
  function runCmd(name) {
    const c = COMMANDS.find((x) => x[0] === name); if (!c) return;
    remember({ n: c[0], w: c[1], cmd: c[0] }); setOver(''); $('#q').value = ''; setTimeout(c[2], 60);
  }
  // settings: what needs you first, then the look, then the rest; updates are one line
  function openSettingsBig() {
    const info = J(call('updateInfo'), {}), p = J(call('perms'), {});
    const MISS = [['notif', 'notif', 'Notifications are off, so Now can’t show messages or music.'], ['calendar', 'calendar', 'Calendar is off, so the calendar and next-up are empty.'], ['isHome', 'home', 'Paper isn’t your home app yet.']];
    const miss = MISS.find(([k]) => !p[k]);
    const perm = (k, label, name) => '<div class="kv"><span class="k">' + label + '</span>' + (p[k] ? '<span class="v">On</span>' : '<button class="btn sm" data-perm="' + name + '">Turn on</button>') + '</div>';
    const tile = (k, v, act) => '<button class="blk" data-act="' + act + '"><span class="mono">' + k + '</span><span class="bv">' + esc(v) + '</span></button>';
    const LAYN = { paper: 'Paper', big: 'Big update', maison: 'Maison', shell: 'SHELL' };
    const status = [UPD.page, UPD.app].filter(Boolean).join(' · ');
    sheetKind = 'settings';
    openSheet('<h2>Settings</h2>' +
      (miss ? '<div class="bban"><span>' + miss[2] + '</span><button class="btn sm solid" data-perm="' + miss[1] + '">Turn on</button></div>' : '') +
      '<div class="grp"><p class="mono">Look</p><div class="blook">' +
        tile('Theme', (themeColor() || {}).n || 'Paper', 'themes') + tile('Layout', LAYN[S.theme.layout] || 'Paper', 'themes') +
        tile('App names', S.theme.gnames ? 'On' : 'Off', 'gnames') + tile('Next up', S.theme.bnext === false ? 'Off' : 'On', 'bnext') + '</div></div>' +
      '<div class="grp"><p class="mono">Home and folders</p>' +
        '<button class="pick" data-act="edithome">Edit home apps<span class="mono">›</span></button><button class="pick" data-act="newfold">New folder<span class="mono">›</span></button><button class="pick" data-act="reseed">Re-sort folders<span class="mono">›</span></button></div>' +
      '<div class="grp"><p class="mono">Glitchy?</p><button class="pick" data-act="restart">Restart Paper<span class="mono">↻</span></button><p class="hint" style="margin-top:6px">Reloads Paper and its icons. Settings, layout and folders stay.</p></div>' +
      '<div class="grp"><p class="mono">Mode</p><div class="seg"><button class="btn' + (S.jere ? ' on' : '') + '" data-mode="1">Jere mode</button><button class="btn' + (S.jere ? '' : ' on') + '" data-mode="0">Plain</button></div></div>' +
      '<div class="grp"><p class="mono">Access</p>' + perm('isHome', 'Home app', 'home') + perm('calendar', 'Calendar', 'calendar') + perm('notif', 'Notifications', 'notif') + perm('dnd', 'Do Not Disturb', 'dnd') + '</div>' +
      '<div class="grp"><div class="bupd"><span class="mono">Page ' + esc(PAGE_VERSION) + (info.onLive ? ' (GitHub)' : '') + ' · app ' + esc(info.app || call('version') || '?') + '</span><button class="btn sm" data-act="check">Check</button></div>' +
        (UPD.avail || info.onLive ? '<div class="btnrow">' + (UPD.avail ? '<button class="btn sm solid" data-act="install">Install app ' + esc(UPD.avail) + '</button>' : '') + (info.onLive ? '<button class="btn sm" data-act="resetpage">Use the built-in page</button>' : '') + '</div>' : '') +
        '<p class="status" id="updStatus">' + esc(status) + '</p></div>' +
      '<div class="grp"><p class="mono">Gestures</p><p class="hint" style="margin-top:0">Swipe right: calendar. Swipe left: folders. Swipe down: search. Swipe up: Now. Tap the next-up line for the calendar. Hold an app or a folder for options; hold the clock for this sheet.</p></div>');
  }
