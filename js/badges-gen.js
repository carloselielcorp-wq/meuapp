// Gerador dos emblemas em pixel art (24x24). Se existir uma imagem sua em
// emblemas/<serie>-<nivel>.png, ela aparece por cima e substitui o desenho.
class Gen {
  icons() {
    if (this._icons) return this._icons;
    this._icons = {
      chat: [['.aaaaaaaaaa.', 'aawaaaaaaaab', 'awaaaaaaaaab', 'aaaaaaaaaaab', 'aawwawwawwab', 'aaaaaaaaaaab', 'aaaaaaaaaaab', '.abbbbbbbbb.', '..ab........', '..b.........'], { a: '#4FC3F7', b: '#0288D1', w: '#FFFFFF' }],
      people: [['.....hh.....', '.hh.hssh.hh.', 'hssh.ss.hssh', '.ss.bbbb.ss.', 'aaaabbbbcccc', 'aaaabbbbcccc', 'aaaabbbbcccc'], { h: '#5D4037', s: '#FFCC80', a: '#EF5350', b: '#42A5F5', c: '#66BB6A' }],
      clipboard: [['...mmmmmm...', '.bbmwwwwmbb.', '.bwwwwwwwwb.', '.bwcwggggwb.', '.bccwwwwwwb.', '.bwwwwwwwwb.', '.bwcwggggwb.', '.bccwwwwwwb.', '.bwwwwwwwwb.', '.bddddddddb.', '..bbbbbbbb..'], { b: '#A1887F', d: '#6D4C41', m: '#CFD8DC', w: '#FFFFFF', c: '#43A047', g: '#90A4AE' }],
      book: [['rrrrrrrrrrw.', 'rryyyyyyyrww', 'rrrrrrrrrrww', 'rryyyyyrrrww', 'rrrrrrrrrrww', 'rrrrrrrrrrww', 'rrrrrrrrrrww', 'rrrrrrrrrrww', 'ddddddddddww', '.wwwwwwwwww.'], { r: '#E53935', d: '#8E1B1B', w: '#FFF8E1', y: '#FFCA28' }],
      megaphone: [['.........r..', '.......rrr..', '.....rrrrr..', 'gg.rrrrrrr.w', 'ggrrrrrrrr.w', 'ggrrrrrrrr..', 'gg.rrrrrrr.w', '.d...rrrrr..', '.d.....rrr..', '.dd......r..'], { r: '#E53935', d: '#5D4037', w: '#FFFFFF', g: '#90A4AE' }],
      handshake: [['aa........bb', 'aaas....tbbb', 'aasssstttbbb', '.asssstttbb.', '..ssstttt...', '...sstttt...', '....stt.....'], { s: '#FFCC80', t: '#C68642', a: '#42A5F5', b: '#EF5350' }],
      rocket: [['.....ww.....', '....wwww....', '....wccw....', '...wwccww...', '...wwwwww...', '...wwwwww...', '..rwwwwwwr..', '.rrwwwwwwrr.', '.rr.oyyo.rr.', '.....oo.....'], { w: '#ECEFF1', c: '#4FC3F7', r: '#E53935', o: '#FF9800', y: '#FFEB3B' }],
      gift: [['...yy..yy...', '..y..yy..y..', 'rrrrryyrrrrr', 'rrrrryyrrrrr', 'yyyyyyyyyyyy', 'drrrryyrrrrd', 'drrrryyrrrrd', 'drrrryyrrrrd', 'drrrryyrrrrd', 'dddddyyddddd'], { r: '#E53935', d: '#9E1B1B', y: '#FFCA28' }],
      receipt: [['.wwwwwwwww..', '.wggggggww..', '.wwwwwwwww..', '.wggggwwww..', '.wwwwwwwww..', '.wgggggggw..', '.wwwwwwwcc..', '.wggwwwccc..', '.wwcwcccw...', '.wwccccww...', '.w.wcw.w.w..'], { w: '#FFFFFF', g: '#90A4AE', c: '#43A047' }],
      folder: [['ffff........', 'ffffff......', 'fwwwwwwwwww.', 'fwggggggwww.', 'oooooooooooo', 'offffffffffo', 'offffffffffo', 'offffffffffo', 'offffffffffo', '.oooooooooo.'], { f: '#FFB300', o: '#E07800', w: '#FFFFFF', g: '#90A4AE' }],
      stamp: [['....hhhh....', '...hhhhhh...', '...hhhhhh...', '....dddd....', '.....ww.....', '.....ww.....', '..bbbbbbbb..', '.bbbbbbbbbb.', '.iiiiiiiiii.'], { h: '#E53935', d: '#9E1B1B', w: '#A1887F', b: '#5D4037', i: '#3D7BEA' }],
      bars: [['..........aa', '..........aa', '.......bb.aa', '.......bb.aa', '....cc.bb.aa', '....cc.bb.aa', '.dd.cc.bb.aa', '.dd.cc.bb.aa', '.dd.cc.bb.aa', 'gggggggggggg'], { a: '#26C281', b: '#42A5F5', c: '#FFCA28', d: '#EF5350', g: '#B0BEC5' }],
      register: [['.dddddd.....', '.dccccd.....', '.dddddd.....', '...gg.......', 'gggggggggggg', 'gwgwgwgggggg', 'gggggggggggg', 'gwgwgwgggggg', 'hhhhhhhhhhhh', 'hhhhwwwwhhhh', 'hhhhhhhhhhhh'], { d: '#263238', c: '#76FF03', g: '#26A69A', w: '#E0F2F1', h: '#00796B' }],
      piggy: [['.....yy.....', '.....yy.....', '..pqpqqppp..', '.pppppppppp.', 'ppeppppppppp', 'qqppppppppp.', 'qqpppppppppq', '.pppppppppp.', '..pp....pp..'], { p: '#F48FB1', q: '#C2185B', e: '#263238', y: '#FFCA28' }],
      coin: [['...yyyyyy...', '.yyyyyyyyyy.', '.yywyyyyyyo.', 'yywyyooyyyoo', 'yyyyooooyyoo', 'yyyyyooyyyoo', 'yyyyyooyyyoo', 'yyyyooooyyoo', '.yyyyyyyyoo.', '.yyyyyyyyoo.', '...oooooo...'], { y: '#FFCA28', o: '#E08A00', w: '#FFF8E1' }],
      scale: [['.....gg.....', 'gggggggggggg', '.o...gg...o.', 'o.o..gg..o.o', 'ooo..gg..ooo', '.....gg.....', '.....gg.....', '....gggg....', '..bbbbbbbb..'], { g: '#FFCA28', o: '#C99A2E', b: '#8D6E63' }],
      store: [['.rrwwrrwwrr.', 'rrwwrrwwrrww', 'hhhhhhhhhhhh', 'yyyyyyyyyyyy', 'yccyyddyyccy', 'yccyyddyyccy', 'yyyyyddyyyyy', 'yyyyyddyyyyy', 'gggggggggggg'], { r: '#E53935', w: '#FFFFFF', h: '#B71C1C', y: '#FFE0B2', c: '#81D4FA', d: '#795548', g: '#9E9E9E' }],
      key: [['.gggg.......', 'gg..gg......', 'g....ggggggo', 'gg..gg..g.go', '.gggg...g.go'], { g: '#FFC107', o: '#E08A00' }],
      chefhat: [['...ww..ww...', '..wwwwwwwww.', '.wwwwwwwwwww', '.wwwwwwwwwww', '..wwwwwwwww.', '...wwwwwww..', '...wgwgwgw..', '...wwwwwww..', '...ggggggg..'], { w: '#FFFFFF', g: '#B0BEC5' }],
      box: [['..bbbbbbbb..', '.bbbbttbbbb.', 'dddddttddddd', 'bbbbbttbbbbb', 'bbbbbttbbbbb', 'bbbbbbbbbbbb', 'bwwwbbbbbbbb', 'bwwwbbbbbbbb', 'bbbbbbbbbbbb', 'dddddddddddd'], { b: '#C8A165', d: '#8D6E44', t: '#F0E0B8', w: '#FFFFFF' }],
      smiley: [['.....yy.....', '....yyyy....', 'yyyyyyyyyyyy', '.yyeyyyyeyo.', '..yeyyyyeo..', '..yyyyyyyo..', '..yyeyyeyo..', '.yyyyeeyyyo.', '.yyyo..yyyo.', 'yyo......yyo'], { y: '#FFD54F', o: '#FFA000', e: '#5D4037' }],
      heart: [['.rrr....rrr.', 'rpprr..rrrrr', 'rpprrrrrrrrd', 'rprrrrrrrrrd', 'rrrrrrrrrrrd', '.rrrrrrrrrd.', '..rrrrrrrd..', '...rrrrrd...', '....rrrd....', '.....rd.....'], { r: '#E53935', p: '#FF8A80', d: '#B71C1C' }],
      magnifier: [['.mmmmmm.....', 'mwwggggm....', 'mwgggggm....', 'mggggggm....', 'mggggggm....', 'mggggggm....', '.mmmmmmhh...', '.......hhh..', '........hhh.', '.........hhh'], { m: '#90A4AE', w: '#FFFFFF', g: '#81D4FA', h: '#6D4C41' }],
      plate: [['m.m.......m.', 'm.m..ggg..m.', 'mmm.gwwwg.m.', '.m.gwwwwwgmm', '.m.gwwwwwgmm', '.m.gwwwwwg.m', '.m..gwwwg..m', '.m...ggg...m'], { m: '#B0BEC5', w: '#FFFFFF', g: '#CFD8DC' }],
      truck: [['rrrrrrr.....', 'rrrrrrr.dd..', 'rrrrrrr.dcd.', 'rrrrrrrddddd', 'rrrrrrrddddd', 'gggggggggggg', '.ee.....ee..', '.ee.....ee..'], { r: '#E53935', d: '#9E1B1B', c: '#81D4FA', e: '#263238', g: '#9E9E9E' }],
      wrench: [['.......mmm..', '......mm.mm.', '......m...m.', '.....mm..mm.', '....mmmmmn..', '...mmmmnn...', '..mmmnn.....', '.hhhn.......', 'hhhh........', 'hhh.........', '.h..........'], { m: '#CFD8DC', n: '#90A4AE', h: '#E53935' }],
      broom: [['.....hh.....', '.....hh.....', '.....hh.....', '.....hh.....', '.....hh.....', '...rrrrrr...', '..ssssssss..', '.ssossossss.', '.sossossoss.', 'ssossossosss', 's.s.s.s.s.s.'], { h: '#A1887F', r: '#E53935', s: '#FFCA28', o: '#D89A00' }],
      scroll: [['qqqqqqqqqq..', 'qppppppppq..', '.pggggggp...', '.pppppppp...', '.pgggggpp...', '.pppppppp...', '.pggggppprr.', '.ppppppprrrr', 'qqqqqqqqqrr.', 'qppppppppqr.'], { p: '#FFE0B2', q: '#D7A86E', r: '#E53935', g: '#A1887F' }],
      gear: [['.....gg.....', '..g..gg..g..', '.gggggggggg.', '..gggddggg..', '.gggd..dggg.', 'gggd....dggg', 'gggd....dggg', '.gggd..dggg.', '..gggddggg..', '.gggggggggg.', '..g..gg..g..', '.....gg.....'], { g: '#B0BEC5', d: '#78909C' }],
      lamp: [['...yyyyyy...', '..yywyyyyy..', '.yywyyyyyyy.', '.yyyyyyyyyo.', '.yyyyyyyyyo.', '..yyyyyyyo..', '...yyyyyo...', '....gggg....', '....dddd....', '....gggg....', '.....dd.....'], { y: '#FFEB3B', o: '#FFC107', w: '#FFFDE7', g: '#B0BEC5', d: '#607D8B' }],
      calendar: [['..m.....m...', 'rrmrrrrrmrrr', 'rrrrrrrrrrrr', 'wwwwwwwwwwww', 'wgwgwgwgwgww', 'wwwwwwwwwwww', 'wgwgwccwgwww', 'wwwwwccwwwww', 'wgwgwgwgwgww', 'wwwwwwwwwwww'], { m: '#B0BEC5', r: '#E53935', w: '#FFFFFF', g: '#B0BEC5', c: '#43A047' }],
      globe: [['....bbbb....', '..bbggbbbb..', '.bgggggbbbb.', '.bbgggbbbgb.', 'bbbbggbbgggb', 'bbbbbbbbgggb', 'bbbbbbbbbggb', '.bbggbbbbbb.', '.bgggbbbbbb.', '..bbgbbbbb..', '....bbbb....'], { b: '#42A5F5', g: '#66BB6A' }],
      coffee: [['..s..s......', '...s..s.....', '..s..s......', 'wwwwwwww....', 'wccccccwww..', 'wwwwwwwww.w.', 'wwwwwwwww.w.', 'wwwwwwwwww..', '.wwwwwwg....', 'gggggggggg..'], { w: '#FFFFFF', g: '#CFD8DC', c: '#6D4C41', s: '#B0BEC5' }],
      hourglass: [['ffffffffffff', '.gggggggggg.', '.gssssssssg.', '..gssssssg..', '...gssssg...', '....gssg....', '....gsgg....', '...gggsgg...', '..ggggsggg..', '.gggsssssgg.', '.gssssssssg.', 'ffffffffffff'], { f: '#8D6E63', g: '#E3F2FD', s: '#FFCA28' }],
      trophy: [['..yyyyyyyy..', 'y.ywyyyyyo.y', 'y.ywyyyyyo.y', '.yywyyyyyoy.', '..yyyyyyyo..', '...yyyyyo...', '.....yo.....', '.....yo.....', '....yyyo....', '..bbbbbbbb..', '..bbyyyybb..', '.bbbbbbbbbb.'], { y: '#FFCA28', o: '#E08A00', w: '#FFF8E1', b: '#8D6E63' }],
      crown: [['y....yy....y', 'yy..yyyy..yy', 'yyy.yyyy.yyy', 'yyyyyyyyyyyy', 'yrryyccyyggy', 'yrryyccyyggy', 'yyyyyyyyyyyy', 'oooooooooooo'], { y: '#FFCA28', o: '#E08A00', r: '#E53935', c: '#29B6F6', g: '#66BB6A' }],
      fire: [['....r.......', '...rr.......', '...rrr...r..', '..rrorr..rr.', '..roorr.rrr.', '.rrooorrror.', '.rooyyoooorr', 'rrooyyyyoorr', 'rooyyyyyyoor', 'rooyyyyyyoor', '.rooyyyyoor.', '..rrooooorr.'], { r: '#E53935', o: '#FF9800', y: '#FFEB3B' }],
      sun: [['.....o......', '.o...o...o..', '..o.....o...', '....yyyy....', '...yyyyyy...', 'oo.ywyyyy.oo', '...yyyyyy...', '....yyyy....', '..o.....o...', '.o...o...o..', '.....o......'], { y: '#FFEB3B', o: '#FF9800', w: '#FFFDE7' }],
      bolt: [['......yyyy..', '.....yyyy...', '....yyyy....', '...yyyy.....', '..yyyyyyyy..', '.yyyyyyyyo..', '....yyyo....', '...yyyo.....', '..yyyo......', '.yyo........', 'yo..........'], { y: '#FFEB3B', o: '#FFA000' }],
      clock: [['...rrrrrr...', '.rrwwwwwwrr.', '.rwwwwewwwr.', 'rwwwwwewwwwr', 'rwwwwwewwwwr', 'rwwwwweeeewr', 'rwwwwwwwwwwr', 'rwwwwwwwwwwr', '.rwwwwwwwwr.', '.rrwwwwwwrr.', '...rrrrrr...'], { r: '#E53935', w: '#FFFFFF', e: '#263238' }]
    };
    return this._icons;
  }
  frame(t) {
    this._fr = this._fr || {};
    if (this._fr[t]) return this._fr[t];
    const N = 24;
    const G = [];
    for (let y = 0; y < N; y++) { G.push([]); for (let x = 0; x < N; x++) G[y].push('.'); }
    const set = (x, y, c) => { if (x >= 0 && y >= 0 && x < N && y < N) G[y][x] = c; };
    let inside;
    let cx = 12, cy = 12;
    if (t === 0) {
      const r = 3.5;
      inside = (x, y) => {
        if (x < 1 || y < 1 || x > 22 || y > 22) return false;
        const px = x + 0.5, py = y + 0.5;
        const qx = Math.min(Math.max(px, 1 + r), 23 - r), qy = Math.min(Math.max(py, 1 + r), 23 - r);
        return (px - qx) * (px - qx) + (py - qy) * (py - qy) <= r * r + 0.01;
      };
    } else if (t === 1) {
      cy = 11;
      inside = (x, y) => { const dx = x + 0.5 - 12, dy = y + 0.5 - 11; return dx * dx + dy * dy <= 104; };
      for (let y = 14; y < N; y++) [4, 16].forEach((x0) => {
        for (let x = x0; x < x0 + 4; x++) {
          if (y === 23 && (x === x0 + 1 || x === x0 + 2)) continue;
          set(x, y, x === x0 || x === x0 + 3 ? 'S' : 'R');
        }
      });
    } else if (t === 2) {
      cy = 10;
      inside = (x, y) => { if (y < 1 || y > 22) return false; if (y <= 12) return x >= 3 && x <= 20; return Math.abs(x + 0.5 - 12) <= 8.5 - (y - 12) * 0.86; };
      [[2, 8], [1, 9], [2, 9], [1, 10], [0, 11], [1, 11], [0, 12], [1, 12], [1, 13], [0, 14], [1, 14], [1, 15], [2, 15], [1, 16], [2, 16], [2, 17], [3, 17], [3, 18], [4, 19], [4, 20], [5, 20], [5, 21]].forEach(([x, y], i) => {
        const c = i % 3 === 0 ? 'M' : 'L';
        set(x, y, c); set(23 - x, y, c);
      });
    } else if (t === 3) {
      inside = (x, y) => { const dx = Math.abs(x + 0.5 - 12), dy = Math.abs(y + 0.5 - 12.5); return dx <= 8.7 && dy + dx * 0.577 <= 10.6; };
      [[3, 8], [2, 9], [1, 10], [0, 11], [0, 12], [0, 13], [1, 14], [2, 15]].forEach(([x0, y]) => {
        for (let x = x0; x <= 4; x++) { const c = y % 2 === 0 ? 'V' : 'W'; set(x, y, c); set(23 - x, y, c); }
      });
    } else {
      cy = 14;
      inside = (x, y) => { const dx = x + 0.5 - 12, dy = y + 0.5 - 14; return dx * dx + dy * dy <= 74; };
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
        const dx = x + 0.5 - 12, dy = y + 0.5 - 14;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d > 8.6 && d <= 11.8) {
          const k = (((Math.atan2(dy, dx) / (Math.PI / 4)) % 1) + 1) % 1;
          if (k < 0.2 || k > 0.8) set(x, y, d > 10.5 ? 'O' : 'Y');
        }
      }
    }
    const inner = (x, y) => {
      for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) { if (Math.abs(i) + Math.abs(j) > 2) continue; if (!inside(x + i, y + j)) return false; }
      return true;
    };
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      if (!inside(x, y)) continue;
      if (inner(x, y)) {
        const edge = !inner(x - 1, y) || !inner(x, y - 1);
        const tt = (x + y - cx - cy) / 18;
        G[y][x] = edge ? 'H' : tt < -0.4 ? 'G' : tt > 0.45 ? 'H' : 'F';
      } else {
        G[y][x] = (!inside(x - 1, y) || !inside(x, y - 1)) ? 'B' : (!inside(x + 1, y) || !inside(x, y + 1)) ? 'C' : 'A';
      }
    }
    if (t === 3) {
      [[11, 0, 'Z'], [12, 0, 'X'], [10, 1, 'Z'], [11, 1, 'Z'], [12, 1, 'X'], [13, 1, 'X'], [10, 2, 'X'], [11, 2, 'X'], [12, 2, 'X'], [13, 2, 'X'], [11, 3, 'X'], [12, 3, 'X']].forEach(([x, y, c]) => set(x, y, c));
    }
    if (t === 4) {
      ['Y....YY....Y', 'YY..YYYY..YY', 'YYY.YYYY.YYY', 'YYYYYYYYYYYY', 'YXYYYZZYYYXY', 'OOOOOOOOOOOO'].forEach((row, y) => {
        for (let i = 0; i < row.length; i++) if (row[i] !== '.') set(6 + i, y, row[i]);
      });
      [[2, 2], [1, 3], [2, 3], [3, 3], [2, 4], [21, 2], [20, 3], [21, 3], [22, 3], [21, 4]].forEach(([x, y]) => set(x, y, 'Y'));
    }
    this._fr[t] = { G, cx, cy };
    return this._fr[t];
  }
  badge(icon, si, t, locked) {
    const key = icon + si + '_' + t + (locked ? 'L' : '');
    this._bc = this._bc || {};
    if (this._bc[key]) return this._bc[key];
    const N = 24;
    const fr = this.frame(t);
    const G = fr.G.map((r) => r.slice());
    const ic = this.icons()[icon];
    const map = ic[0];
    let minx = 99, maxx = -1;
    map.forEach((r) => { for (let x = 0; x < r.length; x++) if (r[x] !== '.') { minx = Math.min(minx, x); maxx = Math.max(maxx, x); } });
    const left = Math.round(fr.cx - (maxx - minx + 1) / 2) - minx;
    const top = Math.round(fr.cy - map.length / 2);
    const isIc = [];
    for (let y = 0; y < N; y++) { isIc.push([]); for (let x = 0; x < N; x++) isIc[y].push(false); }
    map.forEach((r, y) => { for (let x = 0; x < r.length; x++) if (r[x] !== '.') { const gx = x + left, gy = y + top; if (gx >= 0 && gy >= 0 && gx < N && gy < N) { G[gy][gx] = r[x]; isIc[gy][gx] = true; } } });
    const ic4 = (x, y) => x >= 0 && y >= 0 && x < N && y < N && isIc[y][x];
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      if (!isIc[y][x] && G[y][x] !== '.' && (ic4(x - 1, y) || ic4(x + 1, y) || ic4(x, y - 1) || ic4(x, y + 1))) G[y][x] = 'k';
    }
    const filled = (x, y) => x >= 0 && y >= 0 && x < N && y < N && G[y][x] !== '.' && G[y][x] !== 'K';
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      if (G[y][x] === '.' && (filled(x - 1, y) || filled(x + 1, y) || filled(x, y - 1) || filled(x, y + 1))) G[y][x] = 'K';
    }
    const TM = [['#C47F3F', '#EBB077', '#7A4A1E'], ['#AEB8C6', '#EEF2F6', '#68748A'], ['#F2B630', '#FFE08A', '#A8740C'], ['#2DB36A', '#8BE8B0', '#1B6E42'], ['#8B5CF6', '#C9B2FF', '#4C2A9E']];
    const FIELDS = [['#2B3A67', '#3E5291', '#1E2A4A'], ['#1F6F78', '#2A9AA6', '#154E54'], ['#7B2338', '#A3344F', '#561726'], ['#2E6B3A', '#3F8F4E', '#1F4A28'], ['#5B3A7A', '#7A51A3', '#3F2856'], ['#2F6DB8', '#4C8BD6', '#22508A'], ['#9A4E2A', '#BF6A3E', '#6E371D'], ['#4A5568', '#647089', '#343C4A'], ['#155E8C', '#1F7DB8', '#0E4263'], ['#2F8F74', '#46B393', '#216652']];
    const f = FIELDS[(si * 3 + t * 7) % 10];
    const m = TM[t];
    const P = {
      K: '#14171F', k: '#14171F', A: m[0], B: m[1], C: m[2], F: f[0], G: f[1], H: f[2],
      R: '#E53935', S: '#9E1B1B', L: '#43A047', M: '#2E7D32', W: '#FFFFFF', V: '#C5D0DC',
      X: t === 3 ? '#E53935' : '#29B6F6', Z: t === 3 ? '#FF9A9E' : '#B3E5FC', Y: '#FFD54F', O: '#FFA000'
    };
    Object.keys(ic[1]).forEach((c) => { P[c] = ic[1][c]; });
    const grey = (hex) => {
      const n = parseInt(hex.slice(1), 16);
      const l = 0.3 * (n >> 16) + 0.59 * ((n >> 8) & 255) + 0.11 * (n & 255);
      const v = Math.round(62 + l * 0.34);
      const h = v.toString(16).padStart(2, '0');
      return '#' + h + h + Math.min(255, v + 12).toString(16).padStart(2, '0');
    };
    const D = {};
    for (let y = 0; y < N; y++) {
      let x = 0;
      while (x < N) {
        const c = G[y][x];
        if (c === '.') { x++; continue; }
        let e = x;
        while (e + 1 < N && G[y][e + 1] === c) e++;
        D[c] = (D[c] || '') + 'M' + x + ' ' + y + 'h' + (e - x + 1) + 'v1h-' + (e - x + 1) + 'z';
        x = e + 1;
      }
    }
    const out = {};
    const keys = Object.keys(D);
    for (let i = 0; i < keys.length; i++) {
      const c = keys[i];
      out['q' + i + 'd'] = c ? D[c] : '';
      out['q' + i + 'f'] = c ? (locked ? (c === 'K' || c === 'k' ? '#23262F' : grey(P[c] || '#888888')) : (P[c] || '#888888')) : 'none';
    }
    this._bc[key] = out;
    return out;
  }
}

const gen = new Gen();
export const ICON_NAMES = Object.keys(gen.icons());

// Devolve o SVG do emblema. icon: nome do desenho; si: número da série (muda a cor do fundo); t: 0..4 (Bronze..Lendário)
export function badgeSVG(icon, si, t, locked, size = 40) {
  const o = gen.badge(icon, si, t, locked);
  let paths = '';
  for (let i = 0; o['q' + i + 'd'] !== undefined; i++) if (o['q' + i + 'd']) paths += `<path d="${o['q' + i + 'd']}" fill="${o['q' + i + 'f']}"/>`;
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" shape-rendering="crispEdges" aria-hidden="true">${paths}</svg>`;
}

// Mini ícone (só o desenho, sem moldura), usado na árvore de habilidades.
export function iconSVG(map, pal, locked, size = 28) {
  const h = map.length, w = Math.max(...map.map((r) => r.length));
  const grey = (hex) => { const n = parseInt(hex.slice(1), 16); const l = 0.3 * (n >> 16) + 0.59 * ((n >> 8) & 255) + 0.11 * (n & 255); const v = Math.round(70 + l * 0.3).toString(16).padStart(2, '0'); return '#' + v + v + v; };
  const D = {};
  map.forEach((r, y) => { let x = 0; while (x < r.length) { const c = r[x]; if (c === '.') { x++; continue; } let e = x; while (e + 1 < r.length && r[e + 1] === c) e++; D[c] = (D[c] || '') + 'M' + x + ' ' + y + 'h' + (e - x + 1) + 'v1h-' + (e - x + 1) + 'z'; x = e + 1; } });
  const paths = Object.keys(D).map((c) => `<path d="${D[c]}" fill="${locked ? grey(pal[c] || '#888888') : pal[c] || '#888888'}"/>`).join('');
  const m = Math.max(w, h);
  return `<svg width="${size}" height="${size}" viewBox="${(w - m) / 2} ${(h - m) / 2} ${m} ${m}" shape-rendering="crispEdges" aria-hidden="true">${paths}</svg>`;
}
