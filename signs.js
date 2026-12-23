/* Road-sign drawings (international Vienna-convention style used in Qatar). viewBox 0 0 100 100. */
(function () {
  var RED = '#c8102e', BLUE = '#0057b8', K = '#111';
  function svg(inner, label) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" role="img" aria-label="' + label + '">' + inner + '</svg>';
  }
  var ring = '<circle cx="50" cy="50" r="44" fill="#fff" stroke="' + RED + '" stroke-width="10"/>';
  var slash = '<line x1="21" y1="21" x2="79" y2="79" stroke="' + RED + '" stroke-width="9"/>';
  var blue = '<circle cx="50" cy="50" r="48" fill="' + BLUE + '"/>';
  var tri = '<polygon points="50,8 95,88 5,88" fill="#fff" stroke="' + RED + '" stroke-width="8" stroke-linejoin="round"/>';
  function txt(s, y, size, fill) {
    return '<text direction="ltr" x="50" y="' + y + '" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="' + size + '" text-anchor="middle" fill="' + (fill || K) + '">' + s + '</text>';
  }
  function stroke(d, c, w) {
    return '<path d="' + d + '" fill="none" stroke="' + (c || K) + '" stroke-width="' + (w || 7) + '" stroke-linecap="butt" stroke-linejoin="round"/>';
  }
  function poly(p, c) { return '<polygon points="' + p + '" fill="' + (c || K) + '"/>'; }
  function light(on, flashing) {
    var c = { r: '#3a1111', a: '#3a2c0a', g: '#0f2e17' };
    if (on === 'r') c.r = '#e5202e'; if (on === 'a') c.a = '#ffb000'; if (on === 'g') c.g = '#1fbf4b';
    var rays = flashing ? '<g stroke="#ffb000" stroke-width="4" stroke-linecap="round"><line x1="12" y1="50" x2="24" y2="50"/><line x1="76" y1="50" x2="88" y2="50"/><line x1="15" y1="32" x2="26" y2="38"/><line x1="85" y1="32" x2="74" y2="38"/><line x1="15" y1="68" x2="26" y2="62"/><line x1="85" y1="68" x2="74" y2="62"/></g>' : '';
    return '<rect x="32" y="4" width="36" height="92" rx="8" fill="#1b1b1b"/>' +
      '<circle cx="50" cy="22" r="12" fill="' + c.r + '"/><circle cx="50" cy="50" r="12" fill="' + c.a + '"/><circle cx="50" cy="78" r="12" fill="' + c.g + '"/>' + rays;
  }
  var sq = '<rect x="6" y="6" width="88" height="88" rx="8" fill="' + BLUE + '"/>';
  function f1(n) { return Math.round(n * 10) / 10; }
  function arrow(x1, y1, x2, y2, c, w, h) {
    var dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy), ux = dx / L, uy = dy / L;
    h = h || 14; var bx = x2 - ux * h, by = y2 - uy * h, hw = h * 0.8;
    return stroke('M' + f1(x1) + ' ' + f1(y1) + ' L' + f1(bx + ux) + ' ' + f1(by + uy), c, w) +
      poly(f1(x2) + ',' + f1(y2) + ' ' + f1(bx - uy * hw) + ',' + f1(by + ux * hw) + ' ' + f1(bx + uy * hw) + ',' + f1(by - ux * hw), c);
  }
  function carBack(cx, cy, c) {
    return poly((cx - 9) + ',' + (cy - 15) + ' ' + (cx + 9) + ',' + (cy - 15) + ' ' + (cx + 12) + ',' + (cy - 5) + ' ' + (cx - 12) + ',' + (cy - 5), c) +
      poly((cx - 6) + ',' + (cy - 12) + ' ' + (cx + 6) + ',' + (cy - 12) + ' ' + (cx + 8) + ',' + (cy - 7) + ' ' + (cx - 8) + ',' + (cy - 7), '#fff') +
      '<rect x="' + (cx - 14) + '" y="' + (cy - 6) + '" width="28" height="11" rx="3" fill="' + c + '"/>' +
      '<rect x="' + (cx - 13) + '" y="' + (cy + 4) + '" width="6" height="7" fill="' + c + '"/><rect x="' + (cx + 7) + '" y="' + (cy + 4) + '" width="6" height="7" fill="' + c + '"/>';
  }
  function person(x, y, s, c) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><circle cx="20" cy="5" r="5" fill="' + (c || K) + '"/>' +
      '<path d="M20 12 L18 26 M9 22 L19 14 L29 20 M18 26 L11 40 M18 26 L25 32 L29 40" fill="none" stroke="' + (c || K) + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>';
  }
  function rarrows(cx, cy, r, c, w, h) {
    var out = '', k, a0, a1, P = function (a) { return [cx + r * Math.cos(a), cy - r * Math.sin(a)]; };
    for (k = 0; k < 3; k++) {
      a0 = (100 + 120 * k) * Math.PI / 180; a1 = a0 + 72 * Math.PI / 180;
      var p0 = P(a0), p1 = P(a1), tx = -Math.sin(a1), ty = -Math.cos(a1), nx = Math.cos(a1), ny = -Math.sin(a1);
      out += '<path d="M' + f1(p0[0]) + ' ' + f1(p0[1]) + ' A' + r + ' ' + r + ' 0 0 0 ' + f1(p1[0]) + ' ' + f1(p1[1]) + '" fill="none" stroke="' + c + '" stroke-width="' + w + '"/>' +
        poly(f1(p1[0] + tx * h) + ',' + f1(p1[1] + ty * h) + ' ' + f1(p1[0] + nx * h * 0.8) + ',' + f1(p1[1] + ny * h * 0.8) + ' ' + f1(p1[0] - nx * h * 0.8) + ',' + f1(p1[1] - ny * h * 0.8), c);
    }
    return out;
  }
  function endStripes() {
    var out = '', d, L, mx, my;
    for (d = -9; d <= 9; d += 4.5) {
      L = Math.sqrt(44 * 44 - d * d) - 3; mx = 50 + 0.7071 * d; my = 50 + 0.7071 * d;
      out += '<line x1="' + f1(mx + 0.7071 * L) + '" y1="' + f1(my - 0.7071 * L) + '" x2="' + f1(mx - 0.7071 * L) + '" y2="' + f1(my + 0.7071 * L) + '" stroke="' + K + '" stroke-width="2"/>';
    }
    return out;
  }
  var road = '<rect x="0" y="10" width="100" height="80" fill="#4a4f57"/>';
  window.SIGNS = {
    stop: svg('<polygon points="30,3 70,3 97,30 97,70 70,97 30,97 3,70 3,30" fill="' + RED + '" stroke="#fff" stroke-width="4"/>' + txt('قف', 46, 30, '#fff') + txt('STOP', 76, 24, '#fff'), 'sign'),
    giveway: svg('<polygon points="5,12 95,12 50,92" fill="#fff" stroke="' + RED + '" stroke-width="10" stroke-linejoin="round"/>', 'sign'),
    noentry: svg('<circle cx="50" cy="50" r="48" fill="' + RED + '"/><rect x="16" y="40" width="68" height="20" fill="#fff"/>', 'sign'),
    speed80: svg(ring + txt('80', 65, 42), 'sign'),
    min60: svg(blue + txt('60', 66, 46, '#fff'), 'sign'),
    noparking: svg('<circle cx="50" cy="50" r="44" fill="' + BLUE + '" stroke="' + RED + '" stroke-width="10"/>' + slash, 'sign'),
    nostopping: svg('<circle cx="50" cy="50" r="44" fill="' + BLUE + '" stroke="' + RED + '" stroke-width="10"/>' + slash + '<line x1="79" y1="21" x2="21" y2="79" stroke="' + RED + '" stroke-width="9"/>', 'sign'),
    nouturn: svg(ring + stroke('M63 76 V44 a13 13 0 0 0 -26 0 V56') + poly('26,54 48,54 37,72') + slash, 'sign'),
    noleft: svg(ring + stroke('M62 76 V46 H40') + poly('42,33 42,59 24,46') + slash, 'sign'),
    noright: svg(ring + stroke('M38 76 V46 H60') + poly('58,33 58,59 76,46') + slash, 'sign'),
    straight: svg(blue + stroke('M50 82 V36', '#fff', 9) + poly('34,40 66,40 50,14', '#fff'), 'sign'),
    turnright: svg(blue + stroke('M36 80 V48 H60', '#fff', 9) + poly('58,32 58,64 82,48', '#fff'), 'sign'),
    turnleft: svg(blue + stroke('M64 80 V48 H40', '#fff', 9) + poly('42,32 42,64 18,48', '#fff'), 'sign'),
    keepright: svg(blue + stroke('M28 28 L60 60', '#fff', 9) + poly('78,78 72,48 48,72', '#fff'), 'sign'),
    novehicles: svg(ring, 'sign'),
    height: svg(ring + txt('3.5 m', 58, 22) + poly('40,18 60,18 50,30') + poly('40,82 60,82 50,70'), 'sign'),
    weight: svg(ring + txt('5 t', 62, 34), 'sign'),
    parking: svg('<rect x="6" y="6" width="88" height="88" rx="8" fill="' + BLUE + '"/>' + txt('P', 74, 68, '#fff'), 'sign'),
    oneway: svg('<rect x="3" y="28" width="94" height="44" rx="4" fill="' + BLUE + '"/>' + stroke('M16 50 H64', '#fff', 10) + poly('60,34 60,66 86,50', '#fff'), 'sign'),
    wlights: svg(tri + '<rect x="42" y="34" width="16" height="46" rx="4" fill="#111"/><circle cx="50" cy="43" r="5" fill="#e5202e"/><circle cx="50" cy="57" r="5" fill="#ffb000"/><circle cx="50" cy="71" r="5" fill="#1fbf4b"/>', 'sign'),
    wdanger: svg(tri + '<rect x="46" y="36" width="8" height="30" rx="2" fill="#111"/><circle cx="50" cy="76" r="5" fill="#111"/>', 'sign'),
    wcross: svg(tri + stroke('M50 38 V80', K, 8) + stroke('M32 60 H68', K, 8), 'sign'),
    wnarrow: svg(tri + stroke('M36 42 L44 60 V80', K, 5) + stroke('M64 42 L56 60 V80', K, 5), 'sign'),
    wbend: svg(tri + stroke('M42 80 V64 Q42 50 54 48', K, 7) + poly('52,38 52,58 68,48'), 'sign'),
    wtwoway: svg(tri + stroke('M61 80 V56', K, 6) + poly('53,58 69,58 61,44') + stroke('M39 48 V70', K, 6) + poly('31,68 47,68 39,82'), 'sign'),
    whump: svg(tri + stroke('M28 76 H38 Q50 50 62 76 H72', K, 6), 'sign'),
    lred: svg(light('r'), 'traffic light'),
    lamber: svg(light('a'), 'traffic light'),
    lgreen: svg(light('g'), 'traffic light'),
    lflash: svg(light('a', true), 'traffic light'),
    msolid: svg(road + '<rect x="0" y="48" width="100" height="4" fill="#fff"/>', 'road marking'),
    mbroken: svg(road + '<rect x="4" y="48" width="20" height="4" fill="#fff"/><rect x="40" y="48" width="20" height="4" fill="#fff"/><rect x="76" y="48" width="20" height="4" fill="#fff"/>', 'road marking'),
    mbox: svg('<rect x="0" y="0" width="100" height="100" fill="#4a4f57"/><g stroke="#ffd100" stroke-width="3" fill="none"><rect x="14" y="14" width="72" height="72"/><path d="M14 14 L86 86 M86 14 L14 86 M50 14 L86 50 L50 86 L14 50 Z"/></g>', 'road marking'),
    mzebra: svg('<rect x="0" y="0" width="100" height="100" fill="#4a4f57"/><g fill="#fff"><rect x="8" y="20" width="12" height="60"/><rect x="28" y="20" width="12" height="60"/><rect x="48" y="20" width="12" height="60"/><rect x="68" y="20" width="12" height="60"/><rect x="88" y="20" width="12" height="60"/></g>', 'road marking'),
    noovertake: svg(ring + carBack(35, 54, RED) + carBack(65, 54, K), 'sign'),
    endnoovertake: svg('<circle cx="50" cy="50" r="46" fill="#fff" stroke="#777" stroke-width="2"/>' + carBack(35, 54, '#9a9a9a') + carBack(65, 54, '#9a9a9a') + endStripes(), 'sign'),
    nohorn: svg(ring + poly('22,42 36,42 66,26 66,74 36,58 22,58') + '<path d="M72 38 Q80 50 72 62" fill="none" stroke="' + K + '" stroke-width="4"/>' + slash, 'sign'),
    nopedestrians: svg(ring + person(30, 26, 1.2) + slash, 'sign'),
    notrucks: svg(ring + '<rect x="18" y="36" width="40" height="24" fill="' + K + '"/>' + poly('60,42 72,42 82,52 82,62 60,62') + poly('66,45 71,45 77,52 66,52', '#fff') + '<rect x="18" y="58" width="64" height="5" fill="' + K + '"/><circle cx="30" cy="66" r="6" fill="' + K + '"/><circle cx="72" cy="66" r="6" fill="' + K + '"/>' + slash, 'sign'),
    roundabout: svg(blue + rarrows(50, 50, 25, '#fff', 8, 13), 'sign'),
    passeither: svg(blue + arrow(46, 32, 24, 74, '#fff', 8, 16) + arrow(54, 32, 76, 74, '#fff', 8, 16), 'sign'),
    givewayoncoming: svg(ring + arrow(38, 22, 38, 80, K, 8, 16) + arrow(62, 76, 62, 26, RED, 6, 13), 'sign'),
    priorityoncoming: svg(sq + arrow(38, 26, 38, 74, RED, 6, 13) + arrow(62, 82, 62, 18, '#fff', 8, 16), 'sign'),
    deadend: svg(sq + '<rect x="42" y="38" width="16" height="48" fill="#fff"/><rect x="26" y="18" width="48" height="20" fill="' + RED + '"/>', 'sign'),
    hospital: svg(sq + txt('H', 76, 72, '#fff'), 'sign'),
    pedcrossing: svg(sq + '<polygon points="50,12 88,84 12,84" fill="#fff"/>' + '<g fill="' + K + '"><rect x="22" y="76" width="9" height="5"/><rect x="36" y="76" width="9" height="5"/><rect x="50" y="76" width="9" height="5"/><rect x="64" y="76" width="9" height="5"/></g>' + person(37, 34, 0.95), 'sign'),
    busstop: svg(sq + '<rect x="16" y="28" width="68" height="38" rx="6" fill="#fff"/><g fill="' + BLUE + '"><rect x="22" y="34" width="12" height="12"/><rect x="38" y="34" width="12" height="12"/><rect x="54" y="34" width="12" height="12"/><rect x="70" y="34" width="9" height="12"/></g><circle cx="30" cy="68" r="7" fill="#fff" stroke="' + BLUE + '" stroke-width="3"/><circle cx="70" cy="68" r="7" fill="#fff" stroke="' + BLUE + '" stroke-width="3"/>', 'sign'),
    leftorright: svg(blue + stroke('M50 84 V50', '#fff', 9) + arrow(54, 50, 14, 50, '#fff', 9, 16) + arrow(46, 50, 86, 50, '#fff', 9, 16), 'sign'),
    straightorright: svg(blue + arrow(42, 86, 42, 14, '#fff', 9, 16) + arrow(38, 52, 86, 52, '#fff', 9, 16), 'sign'),
    wroundabout: svg(tri + rarrows(50, 62, 16, K, 6, 9), 'sign'),
    wpedestrian: svg(tri + person(37, 36, 0.95) + '<g fill="' + K + '"><rect x="24" y="78" width="8" height="4"/><rect x="37" y="78" width="8" height="4"/><rect x="50" y="78" width="8" height="4"/><rect x="63" y="78" width="8" height="4"/></g>', 'sign'),
    wchildren: svg(tri + person(26, 36, 1.0) + person(52, 52, 0.7), 'sign'),
    wslippery: svg(tri + carBack(50, 46, K) + '<path d="M40 82 Q34 74 42 68 Q48 62 42 58 M60 82 Q54 74 62 68 Q68 62 62 58" fill="none" stroke="' + K + '" stroke-width="3.5"/>', 'sign'),
    wroadworks: svg(tri + '<circle cx="42" cy="44" r="5" fill="' + K + '"/><path d="M44 51 L52 64 M52 64 L46 80 M52 64 L62 74 L60 80 M47 55 L40 64 M40 64 L58 58" fill="none" stroke="' + K + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' + stroke('M26 80 L36 62', K, 3) + poly('20,82 28,72 36,82') + poly('60,82 70,70 80,82'), 'sign'),
    wdoublebend: svg(tri + '<path d="M56 82 C56 70 40 70 40 60 C40 50 56 52 56 42" fill="none" stroke="' + K + '" stroke-width="7"/>' + poly('47,44 65,44 56,30'), 'sign'),
    wsteepdown: svg(tri + poly('20,60 20,82 80,82') + txt('10%', 54, 17), 'sign'),
    wsteepup: svg(tri + poly('80,60 80,82 20,82') + txt('10%', 54, 17), 'sign'),
    wmerge: svg(tri + stroke('M44 82 V34', K, 8) + stroke('M66 82 Q66 64 47 54', K, 5), 'sign'),
    wcamel: svg(tri + '<path d="M38 66 Q44 46 56 46 Q68 46 72 62 Q72 68 66 68 L42 68 Z" fill="' + K + '"/>' + stroke('M42 64 Q34 58 32 48', K, 6) + '<ellipse cx="28" cy="47" rx="6" ry="4" fill="' + K + '"/>' + stroke('M45 66 V82 M50 66 V82 M62 66 V82 M67 66 V82', K, 3), 'sign'),
    wuneven: svg(tri + stroke('M22 76 H30 Q37 60 44 76 H56 Q63 60 70 76 H78', K, 6), 'sign'),
    wbendleft: svg(tri + stroke('M58 80 V64 Q58 50 46 48', K, 7) + poly('48,38 48,58 32,48'), 'sign'),
    wtjunction: svg(tri + stroke('M50 82 V48', K, 8) + stroke('M30 48 H70', K, 8), 'sign'),
    wsideroad: svg(tri + stroke('M46 82 V34', K, 8) + stroke('M46 58 H68', K, 6), 'sign'),
    wcyclists: svg(tri + '<g fill="none" stroke="' + K + '" stroke-width="3.5"><circle cx="34" cy="70" r="9"/><circle cx="66" cy="70" r="9"/><path d="M34 70 L44 56 L60 56 L66 70 M44 56 L50 70 L60 56 M50 70 L34 70 M58 50 L60 56 M42 52 H48" stroke-linejoin="round"/></g>', 'sign')
  };
})();
