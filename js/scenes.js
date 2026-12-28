/* Vaulted OS OBS scenes. Style A = Vault Dial, B = Banknote, C = V-Cut. 1-6 = scene.
   ?still = no motion (for screenshots) · ?cams = sample cameras (preview only) */
(() => {
const C = window.VOS, B = document.body, ST = B.dataset.style, SC = +B.dataset.scene, q = new URLSearchParams(location.search);
const STILL = q.has('still'), CAMS = q.has('cams');
B.classList.add(ST); if (!STILL) B.classList.add('go');
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const f = n => (+n).toFixed(1).replace(/\.0$/, '');
const pol = (cx, cy, r, a) => [cx + r * Math.sin(a), cy - r * Math.cos(a)];
let h = '';
const T = (x, y, txt, css, cls = '') => { h += `<div class="t ${cls}" style="left:${x}px;top:${y}px;${css}">${txt}</div>`; };
const TR = (r, y, txt, css, cls = '') => { h += `<div class="t ${cls}" style="right:${1920 - r}px;top:${y}px;${css}">${txt}</div>`; };
const TC = (cx, y, w, txt, css, cls = '') => { h += `<div class="t ${cls}" style="left:${cx - w / 2}px;width:${w}px;text-align:center;top:${y}px;${css}">${txt}</div>`; };
const SVG = (x, y, w, ht, inner, cls = '', css = '', vb) => { h += `<svg class="abs ${cls}" style="left:${x}px;top:${y}px;${css}" width="${w}" height="${ht}" viewBox="${vb || `0 0 ${w} ${ht}`}" fill="none" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`; };
const PIC = (x, y, w, ht, src, ix, iy, iw, css = '') => { h += `<div class="pic" style="left:${x}px;top:${y}px;width:${w}px;height:${ht}px;${css}"><img src="assets/${src}" style="left:${ix}px;top:${iy}px;width:${iw}px"></div>`; };
const P1 = 'M16.17 0H33.7L60.57 47.89L87.44 0H116C111.63.54 101.88 3.41 97.88 10.55L60.57 77.1L21.8 9.77C19.85 6.8 14.08 1.48 4 0Z';
const P2 = 'M80.08 0L60.81 34.27L41.53 0ZM60.98 2.57C57.44 2.57 54.56 5.45 54.56 8.99C54.56 11.81 56.37 14.2 58.9 15.07L57.98 22.27H63.98L63.06 15.07C65.59 14.21 67.41 11.81 67.41 8.99C67.41 5.45 64.53 2.57 60.98 2.57Z';
const logo = (x, y, w, c1, c2 = c1) => SVG(x, y, w, w * 77.1 / 112, `<path fill="${c1}" d="${P1}"/><path fill="${c2}" fill-rule="evenodd" d="${P2}"/>`, 'logo', '', '4 0 112 77.1');
const name = p => `<span style="font-weight:700">${esc(p.first)}</span> <span style="font-weight:400">${esc(p.last)}</span>`;
const [troy, matt] = C.people, mm = String(C.minutes).padStart(2, '0') + ':00';
// background with see-through windows (evenodd holes)
const holed = (inner, holes) => SVG(0, 0, 1920, 1080, holes ? `<defs><clipPath id="hole"><path clip-rule="evenodd" d="M0 0H1920V1080H0Z${holes}"/></clipPath></defs><g clip-path="url(#hole)">${inner}</g>` : inner, 'bg');
const rr = (x, y, w, ht, r) => `M${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + ht - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + ht}H${x + r}A${r} ${r} 0 0 1 ${x} ${y + ht - r}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z`;
const el = (cx, cy, a, b) => `M${cx - a} ${cy}A${a} ${b} 0 1 1 ${cx + a} ${cy}A${a} ${b} 0 1 1 ${cx - a} ${cy}Z`;
// preview-only camera stand-ins
const cam = (x, y, w, ht, who, s = 1) => { if (!CAMS) return; const iw = ht * .62 * s; h += `<div class="cam" style="left:${x}px;top:${y}px;width:${w}px;height:${ht}px">${who ? `<img src="assets/${who}.png" style="width:${iw}px;left:${(w - iw) / 2}px;top:${ht * .12}px">` : ''}</div>`; };
const slide = (x, y, w, ht) => { if (CAMS) h += `<div class="slide" style="left:${x}px;top:${y}px;width:${w}px;height:${ht}px">Screen share goes here</div>`; };
const qr = (x, y, s, col) => { const m = qrcode(0, 'M'); m.addData(C.bookUrl); m.make(); const n = m.getModuleCount(), c = 10; let d = ''; for (let r = 0; r < n; r++) for (let k = 0; k < n; k++) if (m.isDark(r, k)) { let e = k; while (e < n && m.isDark(r, e)) e++; d += `M${k * c} ${r * c}H${e * c}V${r * c + c}H${k * c}Z`; k = e; } SVG(x, y, s, s, `<path fill="${col}" d="${d}"/>`, 'qr', '', `0 0 ${n * c} ${n * c}`); };
const chat = (x, y, w, ht) => { h += `<div class="chat" style="left:${x}px;top:${y}px;width:${w}px;height:${ht}px"></div>`; };

/* ================= A - VAULT DIAL ================= */
const mint = '#5ffcc0', sky = '#5cc8f5';
const fade = (y = 632, h2 = 448) => { h += `<div class="abs" style="left:0;top:${y}px;width:1920px;height:${h2}px;background:linear-gradient(#05101a00,#05101a)"></div>`; };
const glow = (x, y, cls = '') => { h += `<div class="abs ${cls}" style="left:${x}px;top:${y}px;width:751px;height:327px;border-radius:50%;background:#50a1f9;filter:blur(250px)"></div>`; };
const rings = (cx, cy, r0, step, op = 1) => { let r = ''; for (let i = 0; i < 20; i++) r += `<circle cx="${cx}" cy="${cy}" r="${f(r0 + i * step)}" stroke="#8fd0f0" stroke-opacity="${Math.max(.03, .13 - i * .005).toFixed(3)}" stroke-width="1.5"/>`; return `<g opacity="${op}">${r}</g>`; };
/* light travelling along the background circles (rotating plain circles would be invisible); off with ?still */
const spin = (cx, cy, r0, step, k = 1, holes = '') => { if (STILL) return; const far = Math.hypot(Math.max(cx, 1920 - cx), Math.max(cy, 1080 - cy)), R = Math.ceil(far + step), g = ['', ''];
  for (let i = 0; r0 + i * step < far; i++) g[i % 2] += `<circle cx="${R}" cy="${R}" r="${f(r0 + i * step)}" stroke="url(#arc)" stroke-width="2" transform="rotate(${(i * 67) % 360} ${R} ${R})"/>`;
  h += `<div class="abs" style="inset:0;overflow:hidden;opacity:${k};${holes ? `clip-path:path(evenodd,'M0 0H1920V1080H0Z${holes}')` : ''}">` + g.map((c, i) => `<svg class="abs spin${i ? ' rev' : ''}" style="left:${f(cx - R)}px;top:${f(cy - R)}px" width="${2 * R}" height="${2 * R}" fill="none" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="arc"><stop offset=".55" stop-color="#8fd0f0" stop-opacity="0"/><stop offset="1" stop-color="#8fd0f0" stop-opacity=".5"/></linearGradient></defs>${c}</svg>`).join('') + '</div>'; };
const base = () => { h += '<div class="abs" style="inset:0;background:#05101a"></div>'; };
const words = (x, y, w = 1920) => { h += `<div class="abs" style="left:0;top:${y}px;width:${w}px;height:60px;overflow:hidden"><div class="abs words" style="left:${x - 360}px;top:0;width:2880px;height:60px;background:url(assets/ticker.png) 0 0/360px 60px repeat-x"></div></div>`; };
const bgA = (cx, cy, holes) => { let r = ''; for (let i = 0; i < 20; i++) r += `<circle cx="${cx}" cy="${cy}" r="${470 + i * 62}" stroke="#8fd0f0" stroke-opacity="${f(.13 - i * .005) > 0 ? (.13 - i * .005).toFixed(3) : .03}" stroke-width="1.5"/>`;
  holed(`<defs><radialGradient id="ga" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${cy}" r="1300"><stop stop-color="#14456b"/><stop offset=".55" stop-color="#0a2136"/><stop offset="1" stop-color="#050f1a"/></radialGradient></defs><rect width="1920" height="1080" fill="#050f1a"/><rect class="glowbg" width="1920" height="1080" fill="url(#ga)"/>${r}`, holes); };
function dial(cx, cy, R, o = {}) {
  const S = R * 2 + 60, c = S / 2, W = o.sw || R; let s = '';
  s += `<defs><linearGradient id="gb" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#3f6f8f"/><stop offset=".5" stop-color="#12293b"/><stop offset="1" stop-color="#2b556f"/></linearGradient></defs>`;
  s += `<circle cx="${c}" cy="${c}" r="${R}" fill="#071724" stroke="url(#gb)" stroke-width="${f(W * .022)}"/>`;
  SVG(cx - c, cy - c, S, S, s);
  s = ''; for (let i = 0; i < 100; i++) { const a = i / 100 * 2 * Math.PI, [x1, y1] = pol(c, c, R * .9, a), [x2, y2] = pol(c, c, R * .955, a); s += `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="#2b5068" stroke-width="${f(W * .012)}" stroke-linecap="round"/>`; if (o.time) s += `<line class="pg" x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${mint}" stroke-width="${f(W * .012)}" stroke-linecap="round"/>`; }
  SVG(cx - c, cy - c, S, S, s);
  s = ''; for (let i = 0; i < 60; i++) { const a = i / 60 * 2 * Math.PI, M = i % 5 === 0, [x1, y1] = pol(c, c, R * .84, a), [x2, y2] = pol(c, c, R * (M ? .765 : .805), a); s += `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${M ? '#fff' : '#6f9ab3'}" stroke-width="${f(W * (M ? .011 : .006))}"/>`;
    if (M && o.num) { const [x, y] = pol(c, c, R * .69, a); s += `<text x="${f(x)}" y="${f(y)}" transform="rotate(${i * 6} ${f(x)} ${f(y)})" text-anchor="middle" dy=".41em" font-family="Poppins" font-weight="600" font-size="${f(R * .078)}" fill="#cfe6f2">${i}</text>`; } }
  SVG(cx - c, cy - c, S, S, s, o.time ? 'step ring' : 'rot');
  s = `<defs><linearGradient id="gk" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#17364c"/><stop offset="1" stop-color="#08192a"/></linearGradient></defs><circle cx="${c}" cy="${c}" r="${o.ir || R * .59}" fill="url(#gk)" stroke="#3a6782" stroke-width="2"/>`;
  for (let i = 0; i < 90; i++) { const a = i / 90 * 2 * Math.PI, [x1, y1] = pol(c, c, (o.it || R) * .56, a), [x2, y2] = pol(c, c, (o.it || R) * .585, a); s += `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="#4d7f9c" stroke-width="2"/>`; }
  s += `<path d="M${c} ${f(c - R * .85)}l${f(-R * .04)} ${f(-R * .17)}h${f(R * .08)}Z" fill="${mint}"/>`;
  SVG(cx - c, cy - c, S, S, s);
}
const liveA = () => { SVG(1650, 74, 190, 60, `<defs><linearGradient id="gl" gradientUnits="userSpaceOnUse" x1="-17" y1="48" x2="19.5" y2="-55.2"><stop stop-color="#389abf"/><stop offset=".51" stop-color="#8bf1f1"/><stop offset="1" stop-color="${mint}"/></linearGradient></defs><path d="M0 0H156L190 60H34Z" fill="url(#gl)"/><circle class="dot" cx="55" cy="30" r="8" fill="${nav}"/>`); T(1726, 86, 'LIVE', `font-size:30px;line-height:38px;letter-spacing:1px;color:${nav}`, 'ff-d'); };
const plateA = (x, y, p, s = 1) => { const H = 116 * s, W = 620 * s; h += `<div class="abs lt" style="left:${x}px;top:${y}px;width:${W}px;height:${H + 8}px">`; const o = h; h = '';
  SVG(0, 0, W, H + 4, `<path d="M${H / 2} 2H${W - H / 2}a${H / 2 - 2} ${H / 2 - 2} 0 0 1 0 ${H - 4}H${H / 2}Z" fill="#071724" stroke="#2b556f" stroke-width="2"/><circle cx="${H / 2 + 2}" cy="${H / 2}" r="${H / 2 - 3}" fill="#0d2a3f" stroke="${mint}" stroke-width="4"/>` + Array.from({ length: 36 }, (_, i) => { const a = i / 18 * Math.PI, [a1, b1] = pol(H / 2 + 2, H / 2, H / 2 - 9, a), [a2, b2] = pol(H / 2 + 2, H / 2, H / 2 - (i % 3 ? 14 : 18), a); return `<line x1="${f(a1)}" y1="${f(b1)}" x2="${f(a2)}" y2="${f(b2)}" stroke="#9cc6dc" stroke-width="2"/>`; }).join(''));
  logo(H / 2 + 2 - 27 * s, H / 2 - 16 * s, 54 * s, '#fff'); T(H + 24 * s, 19 * s, name(p), `font-size:${42 * s}px;line-height:${48 * s}px`); T(H + 25 * s, 69 * s, esc(p.role), `font-size:${22 * s}px;line-height:${28 * s}px;font-weight:500;color:${sky}`);
  h = o + h + '</div>'; };
const headA = (t, s) => { logo(80, 72, 112, '#fff'); T(226, 68, esc(t), 'font-size:42px;font-weight:800;line-height:50px'); T(227, 120, s, `font-size:22px;font-weight:500;line-height:28px;color:${sky}`); };
const A = [null,
 () => { const X = 957.83; base(); glow(585, 365, 'glow'); SVG(0, 0, 1920, 1080, rings(X, 537.4, 490.5, 64.7), 'bg'); spin(X, 537.4, 490.5, 64.7);
   dial(X, 547.8, 459.15, { time: 1, num: 1, sw: 440 }); logo(902, 372, 112, '#fff');
   TC(X - 2, 465.3, 480, mm, 'font-size:150px;font-weight:700;letter-spacing:-3px', 'cd'); fade();
   T(797, 628, 'STARTING SOON', `font-size:40px;font-weight:700;background:linear-gradient(8.8deg,#389abf -3.4%,#8bf1f1 47.4%,${mint} 96.2%);-webkit-background-clip:text;background-clip:text;color:transparent`);
   h += `<div class="abs lt" style="left:76.5px;top:910px;width:470px;height:111px"><div class="abs" style="left:0;top:0;width:4px;height:110px;background:${mint}"></div><div class="t" style="left:32px;top:1px;font-size:46px;font-weight:600;line-height:55.2px">The broadcast will<br>begin shortly</div></div>`; liveA(); },
 () => { cam(0, 0, 1920, 1080, ''); logo(80, 74, 88, '#fff'); liveA(); plateC(0, 854, troy); chat(1390, 420, 450, 580); },
 () => { slide(80, 180, 1280, 720); cam(1400, 180, 440, 330, ''); bgA(1920, 1080, rr(80, 180, 1280, 720, 24) + rr(1400, 180, 440, 330, 24));
   h += `<div class="abs" style="left:1400px;top:180px;width:440px;height:330px;border-radius:24px;overflow:hidden"><div class="abs lt r" style="inset:0">`; const o = h; h = '';
   SVG(0, 0, 440, 330, `<path d="M440 243H159L129 289.6H440Z" fill="${mint}"/><path d="M440 289.6H142.6L125 317H440Z" fill="${nav}"/>`);
   h += `<div class="t ff-d" style="right:21px;top:232px;font-size:32px;line-height:66px;color:${nav}">${esc(troy.first)} ${esc(troy.last)}</div><div class="t" style="right:21px;top:293px;font-size:20px;font-weight:600">${esc(troy.role)}</div>`; h = o + h + '</div></div>';
   SVG(0, 0, 1920, 1080, `<path d="${rr(80, 180, 1280, 720, 24)}" stroke="#3a6782" stroke-width="4"/><path d="${rr(1400, 180, 440, 330, 24)}" stroke="${mint}" stroke-width="4"/>`);
   liveA(); logo(80, 74, 88, '#fff'); chat(1400, 534, 440, 366); words(-145, 990, 1546); SVG(1545.5, 987, 13, 66.5, '<rect width="13" height="66.5" fill="#fff"/>'); TR(1840, 1004, 'vaultedos.com', 'font-size:32px;font-weight:700'); },
 () => { cam(80, 190, 860, 660, ''); cam(980, 190, 860, 660, ''); const hl = rr(80, 190, 860, 660, 28) + rr(980, 190, 860, 660, 28);
   holed(`<defs><radialGradient id="ga" gradientUnits="userSpaceOnUse" cx="960" cy="520" r="1300"><stop stop-color="#11314b"/><stop offset=".55" stop-color="#040e17"/><stop offset="1" stop-color="#050f1a"/></radialGradient></defs><rect width="1920" height="1080" fill="#050f1a"/><rect class="glowbg" width="1920" height="1080" fill="url(#ga)"/>${rings(960, 520, 470, 62, .45)}`, hl);
   SVG(0, 0, 1920, 1080, `<path d="${hl}" stroke="#3a6782" stroke-width="4"/>`); logo(80, 74, 88, '#fff'); liveA(); words(-6, 990); plateC(0, 820, troy, '#0e2340');
   h += '<div class="abs lt r" style="left:1140px;top:820px;width:780px;height:150px">'; const o = h; h = '';
   SVG(0, 0, 780, 150, `<path d="M780 0H179.6L128 92H780Z" fill="${mint}"/><path d="M780 92H168L137.7 146H780Z" fill="#0e2340"/>`);
   T(361, 13, `${esc(matt.first)} ${esc(matt.last)}`, `font-size:60px;line-height:66px;color:${nav}`, 'ff-d'); T(361, 102, esc(matt.role), 'font-size:26px;line-height:34px;font-weight:600'); h = o + h + '</div>';
   TC(960.5, 892, 300, 'vaultedos.com', 'font-size:32px;font-weight:700;line-height:40px'); },
 () => { base(); glow(967, 401, 'glow'); SVG(0, 0, 1920, 1080, rings(1360, 560, 470, 62, .3), 'bg'); spin(1360, 560, 470, 62, .8); logo(80, 74, 88, '#fff'); liveA(); dial(1360, 570, 440, { ir: 309.25, it: 490.6 });
   T(72, 377, 'BOOK A CALL', 'font-size:124px;font-weight:800;letter-spacing:-4px', 'in'); T(72, 501, 'WITH US', `font-size:124px;font-weight:800;letter-spacing:-4px;color:${mint}`, 'in2'); T(72, 665, 'Bring clarity to your finances.', 'font-size:38px;font-weight:500');
   TC(1359.5, 368, 400, 'Scan to book', 'font-size:32px;font-weight:700'); SVG(1217.5, 428, 284, 290, '<rect width="284" height="290" rx="22.5" fill="#fff"/>'); qr(1243, 456.5, 233, '#071724'); TC(1359.5, 746, 400, 'or go to vaultedos.com', 'font-size:24px;line-height:26px;font-weight:500;color:#b9d6e5'); },
 () => { base(); SVG(0, 0, 1920, 1080, rings(1400, 560, 470, 62, .73), 'bg'); spin(1400, 560, 470, 62); h += '<div class="abs" style="inset:0;background:linear-gradient(90deg,#05101a00,#05101a 75.76%)"></div>'; glow(1039, 619, 'glow');
   h += '<img class="abs" src="assets/v-watermark.png" alt="" style="left:939px;top:0;width:981px;height:1080px">';
   PIC(1330, 190, 640, 890, 'matt.png', 0, 0, 640); words(219, 925);
   h += '<svg class="abs" style="left:1062px;top:608px;overflow:visible;filter:blur(43px)" width="527" height="477"><path d="M403.6 9.3C423 14.9 463.3 37.7 469.1 84.3C476.3 142.5 505.2 199.4 514 222.6C522.8 245.9 538.2 347.5 514 375.9C489.7 404.3 477.9 423.9 424.2 420.6C370.5 417.4 363.3 444.9 363.3 456C363.3 465 206.4 473.7 128 477L0 56.8C109.4 28.5 343.3 -20.5 403.6 9.3Z" fill="#000"/></svg>';
   PIC(900, 130, 660, 950, 'troy.png', 0, 0, 660); logo(80, 74, 88, '#fff'); T(80, 249, 'Thank you for joining us', 'font-size:32px;font-weight:400', 'in');
   T(72, 301, 'SEE YOU', 'font-size:144px;font-weight:800;letter-spacing:-4px', 'in'); T(72, 439, 'NEXT WEEK', `font-size:144px;font-weight:800;letter-spacing:-4px;color:${mint}`, 'in2'); fade();
   TC(195, 715, 300, 'SIGN UP NOW!', 'font-size:32px;font-weight:700'); SVG(80, 771, 230, 235, '<rect width="230" height="235" rx="18" fill="#fff"/>'); qr(100.7, 794.1, 188.7, '#071724'); }];
const ctaA = (x, y, w, a, b) => { SVG(x, y, w, 126, `<rect x="1.5" y="1.5" width="${w - 3}" height="123" rx="24" fill="#071724" stroke="#3a6782" stroke-width="3"/>`); T(x + 32, y + 26, a, `font-size:22px;font-weight:500;line-height:28px;color:${sky}`); T(x + 32, y + 58, b, 'font-size:32px;font-weight:700;line-height:40px'); };

/* ================= B - BANKNOTE ================= */
const ink = '#14315c', blue = '#1f5bbd', seal = '#0a8f70';
const ros = (c, r, amp, k, n, col, sw = 1.4, op = 1) => { let s = ''; for (let j = 0; j < n; j++) { let d = ''; const N = k * 14; for (let i = 0; i < N; i++) { const a = i / N * 2 * Math.PI, [x, y] = pol(c, c, r + amp * Math.sin(k * a + j / n * 2 * Math.PI), a); d += (i ? 'L' : 'M') + f(x) + ' ' + f(y); } s += `<path d="${d}Z" stroke="${col}" stroke-width="${sw}" stroke-opacity="${op}"/>`; } return s; };
const rosette = (cx, cy, R, o = {}) => { const S = R * 2 + 8, c = S / 2; if (o.fill) SVG(cx - c, cy - c, S, S, `<circle cx="${c}" cy="${c}" r="${R - 2}" fill="${o.fill}"/>`);
  SVG(cx - c, cy - c, S, S, ros(c, R * .84, R * .15, 24, 6, o.a || ink), 'rot'); SVG(cx - c, cy - c, S, S, ros(c, R * .6, R * .16, 16, 6, o.b || blue), 'rot rev'); if (o.core) SVG(cx - c, cy - c, S, S, `<circle cx="${c}" cy="${c}" r="${R * (o.cr || .5)}" fill="${o.core}" stroke="${ink}" stroke-width="3"/>`); };
const wave = (x, y, L, amp, per, n, col, v, sw = 1.5) => { let s = ''; for (let j = 0; j < n; j++) { let d = ''; const st = per / 12, N = Math.round(L / st); for (let i = 0; i <= N; i++) { const p = i * st, w = amp * Math.sin(p / per * 2 * Math.PI + j / n * 2 * Math.PI); d += (i ? 'L' : 'M') + (v ? f(x + w) + ' ' + f(y + p) : f(x + p) + ' ' + f(y + w)); } s += `<path d="${d}" stroke="${col}" stroke-width="${sw}"/>`; } return s; };
const paper = () => { let s = `<rect width="1920" height="1080" fill="#eef4f9"/>`; for (let i = 0; i < 34; i++) { let d = ''; for (let k = 0; k <= 80; k++) { const x = k * 24; d += (k ? 'L' : 'M') + x + ' ' + f(i * 32 + 16 + 22 * Math.sin(x / 210 + i * .42) * Math.cos(x / 470)); } s += `<path d="${d}" stroke="#bcd3e8" stroke-width="1.6"/>`; } return s; };
const border = () => { let s = ''; const m = 24, b = 44; const X = 1920 - 2 * m, Y = 1080 - 2 * m;
  s += `<path fill-rule="evenodd" d="M${m} ${m}h${X}v${Y}h${-X}ZM${m + b} ${m + b}v${Y - 2 * b}h${X - 2 * b}v${-(Y - 2 * b)}Z" fill="${ink}"/>`;
  for (const y of [m + b / 2, 1080 - m - b / 2]) s += wave(m + b, y, X - 2 * b, 14, 48, 3, '#cfe2f5'); for (const x of [m + b / 2, 1920 - m - b / 2]) s += wave(x, m + b, Y - 2 * b, 14, 48, 3, '#cfe2f5', 1);
  for (const x of [m, 1920 - m - b]) for (const y of [m, 1080 - m - b]) s += `<path d="M${x + b / 2} ${y + 6}l${b / 2 - 6} ${b / 2 - 6}l${-(b / 2 - 6)} ${b / 2 - 6}l${-(b / 2 - 6)} ${-(b / 2 - 6)}Z" fill="#fff"/>`;
  return s + `<rect x="${m + b + 10}" y="${m + b + 10}" width="${X - 2 * b - 20}" height="${Y - 2 * b - 20}" stroke="${ink}" stroke-width="2"/>`; };
const bgB = holes => holed(paper() + border(), holes);
const liveB = (cx, cy) => { let d = ''; const n = 24; for (let i = 0; i < n * 2; i++) { const [x, y] = pol(80, 80, i % 2 ? 76 : 68, i / n * Math.PI); d += (i ? 'L' : 'M') + f(x) + ' ' + f(y); } SVG(cx - 80, cy - 80, 160, 160, `<path d="${d}Z" fill="${seal}"/><circle cx="80" cy="80" r="58" stroke="#fff" stroke-width="2.5"/><circle class="dot" cx="80" cy="50" r="7" fill="#fff"/>`); TC(cx, cy - 18, 120, 'LIVE', 'font-size:36px;font-weight:800;letter-spacing:1px;line-height:44px'); };
const plateB = (x, y, p, w = 640) => { h += `<div class="abs lt" style="left:${x}px;top:${y}px;width:${w}px;height:132px">`; const o = h; h = '';
  SVG(0, 0, w, 132, `<rect width="${w}" height="132" fill="#f4f8fb"/><rect width="132" height="132" fill="${ink}"/><rect x="142" y="10" width="${w - 152}" height="112" stroke="${ink}" stroke-width="2"/>`); logo(26, 38, 80, '#fff'); T(168, 27, `${esc(p.first)} ${esc(p.last)}`, `font-size:46px;line-height:50px;color:${ink}`, 'ff-n'); T(169, 79, esc(p.role), `font-size:22px;line-height:28px;font-weight:600;color:${blue}`);
  h = o + h + '</div>'; };
const headB = (t, s) => { logo(104, 104, 104, ink, blue); T(236, 98, esc(t), `font-size:50px;line-height:52px;color:${ink}`, 'ff-n'); T(238, 151, s, `font-size:21px;font-weight:600;line-height:26px;color:${blue}`); };
const oval = (cx, cy, a, b) => SVG(cx - a - 40, cy - b - 40, 2 * a + 80, 2 * b + 80, `<ellipse cx="${a + 40}" cy="${b + 40}" rx="${a + 14}" ry="${b + 14}" stroke="${ink}" stroke-width="22"/><ellipse cx="${a + 40}" cy="${b + 40}" rx="${a + 14}" ry="${b + 14}" stroke="#cfe2f5" stroke-width="3" stroke-dasharray="3 9"/><ellipse cx="${a + 40}" cy="${b + 40}" rx="${a + 32}" ry="${b + 32}" stroke="${ink}" stroke-width="3"/>`);
const hatch = (cx, cy, a, b) => { let s = `<ellipse cx="${a}" cy="${b}" rx="${a}" ry="${b}" fill="#dbe8f4"/>`; for (let y = 6; y < 2 * b; y += 8) { const w = a * Math.sqrt(Math.max(0, 1 - ((y - b) / b) ** 2)); s += `<line x1="${f(a - w)}" x2="${f(a + w)}" y1="${y}" y2="${y}" stroke="#7fa3cc" stroke-width="1.6"/>`; } SVG(cx - a, cy - b, 2 * a, 2 * b, s); };
const Bn = [null,
 () => { bgB(); hatch(1390, 520, 300, 370); PIC(1090, 150, 600, 740, 'gw.png', 0, 60, 600, 'border-radius:50%'); oval(1390, 520, 300, 370);
   logo(130, 128, 120, ink, blue); T(276, 146, 'Vaulted OS', `font-size:54px;color:${ink}`, 'ff-n'); liveB(1730, 190);
   T(134, 298, 'The broadcast will begin shortly', `font-size:32px;font-weight:600;color:${blue}`, 'in'); T(126, 350, 'Starting', `font-size:210px;color:${ink}`, 'ff-n in'); T(126, 545, 'Soon', `font-size:210px;color:${ink}`, 'ff-n in2');
   rosette(850, 790, 190, { fill: '#eef4f9', core: '#fff', cr: .62 }); TC(850, 742, 300, mm, `font-size:74px;line-height:96px;color:${ink}`, 'ff-n cd');
   T(134, 868, 'Troy & Matt, Vaulted OS', `font-size:32px;font-weight:700;color:${ink}`); T(134, 920, 'News & updates at vaultedos.com', `font-size:26px;font-weight:500;color:${blue}`); },
 () => { cam(0, 0, 1920, 1080, 'troy'); logo(80, 74, 112, '#fff'); liveB(1760, 130); plateB(80, 868, troy, 660); chat(1390, 420, 450, 580); },
 () => { slide(104, 210, 1200, 675); cam(1344, 210, 472, 354, 'troy'); const hl = rr(104, 210, 1200, 675, 1) + rr(1344, 210, 472, 354, 1); bgB(hl); SVG(0, 0, 1920, 1080, `<path d="${hl}" stroke="${ink}" stroke-width="10"/>`);
   headB(C.title, 'News & updates, live'); liveB(1736, 172); chat(1344, 640, 472, 330); SVG(1344, 580, 472, 54, `<rect width="472" height="54" fill="${ink}"/>`); T(1362, 591, `${esc(troy.first)} ${esc(troy.last)}`, 'font-size:28px;line-height:32px', 'ff-n');
   T(104, 918, 'vaultedos.com', `font-size:40px;color:${ink}`, 'ff-n'); },
 () => { cam(110, 200, 800, 640, 'troy'); cam(1010, 200, 800, 640, 'matt'); bgB(el(510, 520, 370, 310) + el(1410, 520, 370, 310)); oval(510, 520, 370, 310); oval(1410, 520, 370, 310);
   rosette(960, 840, 96, { fill: '#eef4f9', core: ink, cr: .6 }); logo(916, 810, 88, '#fff'); logo(904, 104, 112, ink, blue); TC(960, 196, 300, 'Vaulted OS', `font-size:36px;color:${ink}`, 'ff-n'); TC(960, 238, 300, 'Conversations', `font-size:26px;font-weight:600;color:${blue}`); liveB(960, 350);
   plateB(190, 850, troy); plateB(1090, 850, matt); },
 () => { bgB(); rosette(1430, 520, 380, { a: '#9dbce0', b: '#bcd3ec' }); PIC(1070, 235, 740, 735, 'gw-quill.png', 0, 0, 740);
   logo(130, 128, 120, ink, blue); T(276, 146, 'Vaulted OS', `font-size:54px;color:${ink}`, 'ff-n'); liveB(1730, 190);
   T(126, 280, 'Book a call', `font-size:170px;color:${ink}`, 'ff-n in'); T(126, 435, 'with us', `font-size:170px;color:${blue}`, 'ff-n in2');
   SVG(130, 656, 300, 300, `<rect x="3" y="3" width="294" height="294" fill="#fff" stroke="${ink}" stroke-width="6"/>`); qr(158, 684, 244, ink);
   T(470, 672, 'Bring clarity to', `font-size:38px;font-weight:500;color:${ink}`); T(470, 724, 'your finances.', `font-size:38px;font-weight:500;color:${ink}`); T(470, 860, 'Scan to book', `font-size:40px;color:${ink}`, 'ff-n'); T(470, 914, 'or go to vaultedos.com', `font-size:26px;font-weight:500;color:${blue}`); },
 () => { bgB(); PIC(980, 120, 800, 840, 'team-engraved.jpg', -10, -110, 800, `border:10px solid ${ink};box-sizing:border-box`); logo(130, 128, 120, ink, blue); T(276, 146, 'Vaulted OS', `font-size:54px;color:${ink}`, 'ff-n');
   T(134, 298, 'Thank you for joining us', `font-size:32px;font-weight:600;color:${blue}`, 'in'); T(126, 350, 'See you', `font-size:165px;color:${ink}`, 'ff-n in'); T(126, 505, 'next week', `font-size:165px;color:${blue}`, 'ff-n in2');
   ctaB(130, 800, 396, 'Sign up', 'News & updates'); ctaB(546, 800, 396, 'Book a call', 'vaultedos.com'); }];
const ctaB = (x, y, w, a, b) => { SVG(x, y, w, 146, `<rect width="${w}" height="146" fill="${ink}"/><rect x="10" y="10" width="${w - 20}" height="126" stroke="#cfe2f5" stroke-width="2"/>`); T(x + 34, y + 32, a, 'font-size:22px;line-height:28px;font-weight:500;color:#cfe2f5'); T(x + 34, y + 64, b, 'font-size:38px;line-height:44px', 'ff-n'); };

/* ================= C - V-CUT ================= */
const nav = '#06121f', K = .561;   // K = slope of the logo V
const grad = (id, x1, y1, x2, y2) => `<defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"><stop stop-color="#2f7df0"/><stop offset=".55" stop-color="#3fc4ee"/><stop offset="1" stop-color="${mint}"/></linearGradient></defs>`;
const bigV = (x, y, w) => SVG(x, y, w, w * 77.1 / 112, grad('gv', 20, 0, 80, 77) + `<path fill="url(#gv)" d="${P1}"/><path fill="#fff" fill-rule="evenodd" d="${P2}"/>`, '', '', '4 0 112 77.1');
const ticker = (y = 1012) => { SVG(0, y, 1920, 68, grad('gt', 0, 0, 1920, 0) + `<rect width="1920" height="68" fill="url(#gt)"/>`); const it = 'Vaulted OS Live<span style="display:inline-block;width:90px"></span>vaultedos.com<span style="display:inline-block;width:90px"></span>Book a call<span style="display:inline-block;width:90px"></span>News & updates<span style="display:inline-block;width:90px"></span>';
  if (STILL) ['Vaulted OS Live', 'vaultedos.com', 'Book a call', 'News & updates', 'Vaulted OS Live'].forEach((s, i) => T(40 + i * 400, y + 13, s, `font-size:32px;line-height:42px;font-weight:700;color:${nav}`)); else h += `<div class="abs" style="left:0;top:${y + 13}px;width:1920px;overflow:hidden"><div class="tick" style="white-space:nowrap;width:max-content;font-size:32px;line-height:42px;font-weight:700;color:${nav}">${it.repeat(4)}</div></div>`; };
const para = (x, y, w, ht, fill, flip) => { const s = ht * K; return flip ? `<path d="M${x} ${y}h${w}l${f(-s)} ${ht}h${-w}Z" fill="${fill}"/>` : `<path d="M${x} ${y}h${w}l${f(s)} ${ht}h${-w}Z" fill="${fill}"/>`; };
const liveC = (x, y, c = mint) => { SVG(x, y, 190, 60, `<path d="M0 0H156L190 60H34Z" fill="${c}"/><circle class="dot" cx="55" cy="30" r="8" fill="${nav}"/>`); T(x + 76, y + 11, 'LIVE', `font-size:30px;line-height:38px;letter-spacing:1px;color:${nav}`, 'ff-d'); };
const plateC = (x, y, p, dk = nav) => { h += `<div class="abs lt" style="left:${x}px;top:${y}px;width:780px;height:150px">`; const o = h; h = '';
  SVG(0, 0, 780, 150, `<path d="M0 0H600L${f(600 + 92 * K)} 92H0Z" fill="${mint}"/><path d="M0 92H${f(560 + 92 * K)}L${f(560 + 146 * K)} 146H0Z" fill="${dk}"/>`); T(40, 13, `${esc(p.first)} ${esc(p.last)}`, `font-size:60px;line-height:66px;color:${nav}`, 'ff-d'); T(40, 102, esc(p.role), 'font-size:26px;line-height:34px;font-weight:600'); h = o + h + '</div>'; };
const Cc = [null,
 () => { holed(`<rect width="1920" height="1080" fill="${nav}"/>`); bigV(836, -130, 1180); logo(80, 74, 112, '#fff'); liveC(1650, 74, '#fff');
   T(80, 262, 'The broadcast will begin shortly', 'font-size:34px;font-weight:600', 'in'); T(74, 318, 'Starting', 'font-size:300px;line-height:310px', 'ff-d in'); T(74, 628, 'Soon', 'font-size:300px;line-height:310px', 'ff-d in2');
   TR(1840, 730, mm, `font-size:230px;line-height:240px;color:${mint}`, 'ff-d cd'); ticker(); },
 () => { cam(0, 0, 1920, 1012, 'troy'); logo(80, 74, 112, '#fff'); liveC(1650, 74); plateC(0, 820, troy); chat(1390, 380, 450, 590); ticker(); },
 () => { slide(60, 60, 1360, 765); cam(1470, 0, 450, 420, 'troy'); const hl = rr(60, 60, 1360, 765, 1) + `M1470 0H1920V420H${f(1470 + 180 * K)}L1470 240Z`; holed(`<rect width="1920" height="1080" fill="${nav}"/>`, hl);
   SVG(1300, 0, 620, 480, grad('gs', 170, 240, 620, 440) + `<path d="M170 240L${f(170 + 180 * K)} 420H620V436H${f(170 + 189 * K)}L162 240V0H170Z" fill="url(#gs)"/>`);
   logo(60, 868, 130, '#fff'); T(226, 862, esc(C.title), 'font-size:84px;line-height:96px', 'ff-d'); liveC(1230, 880); T(1470, 456, `${esc(troy.first)} ${esc(troy.last)}`, `font-size:40px;line-height:48px;color:${mint}`, 'ff-d'); chat(1470, 516, 400, 460); ticker(); },
 () => { cam(0, 0, 960, 1012, 'troy', .9); cam(960, 0, 960, 1012, 'matt', .9); const a = 690, w = a * K, hl = `M0 0H${f(952 - w)}L952 ${a}V1012H0ZM1920 0H${f(968 + w)}L968 ${a}V1012H1920Z`;
   holed(grad('gw', 700, 0, 1000, 700) + `<rect width="1920" height="1080" fill="url(#gw)"/>`, hl); logo(850, 60, 220, '#fff'); TC(960, 236, 400, 'Vaulted OS', `font-size:62px;line-height:70px;color:${nav}`, 'ff-d'); TC(960, 312, 300, 'Conversations', `font-size:30px;line-height:38px;font-weight:700;color:${nav}`); SVG(925, 380, 70, 20, `<circle class="dot" cx="35" cy="10" r="9" fill="${nav}"/>`); TC(960, 408, 160, 'Live', `font-size:40px;line-height:48px;color:${nav}`, 'ff-d');
   plateC(0, 820, troy); plateC(1160, 820, matt); ticker(); },
 () => { holed(grad('gc', 0, 0, 1500, 1080) + `<rect width="1920" height="1080" fill="url(#gc)"/><path d="M${f(1080 + 1012 * K)} 0H1920V1080H1080V1012Z" fill="${nav}" opacity="0"/><path d="M${f(1130 + 540 * K)} 0H1920V1012H${f(1130 + 540 * K)}L1130 506Z" fill="${nav}"/>`); logo(80, 74, 112, '#fff'); liveC(1650, 74);
   T(74, 250, 'Book a call', `font-size:220px;line-height:260px;color:${nav}`, 'ff-d in'); T(74, 506, 'with us', 'font-size:220px;line-height:260px', 'ff-d in2'); T(80, 820, 'Bring clarity to your finances.', `font-size:42px;font-weight:600;color:${nav}`);
   SVG(1420, 270, 400, 400, '<rect width="400" height="400" fill="#fff"/>'); qr(1456, 306, 328, nav); T(1420, 706, 'Scan to book', `font-size:72px;line-height:84px;color:${mint}`, 'ff-d'); T(1422, 800, 'vaultedos.com', 'font-size:32px;font-weight:600'); ticker(); },
 () => { holed(`<rect width="1920" height="1080" fill="${nav}"/>`); bigV(700, -20, 1300); PIC(1330, 190, 590, 822, 'matt.png', 0, 0, 640); PIC(900, 120, 670, 892, 'troy.png', 0, 0, 670); logo(80, 74, 112, '#fff');
   T(80, 232, 'Thank you for joining us', 'font-size:34px;font-weight:600', 'in'); T(74, 282, 'See you', 'font-size:200px;line-height:236px', 'ff-d in'); T(74, 510, 'next week', `font-size:200px;line-height:236px;color:${mint}`, 'ff-d in2');
   ctaC(80, 830, 'Sign up', 'News & updates'); ctaC(500, 830, 'Book a call', 'vaultedos.com'); ticker(); }];
const ctaC = (x, y, a, b) => { SVG(x, y, 8, 110, `<rect width="8" height="110" fill="${mint}"/>`); T(x + 30, y + 10, a, `font-size:26px;line-height:32px;font-weight:600;color:${mint}`); T(x + 30, y + 48, b, 'font-size:46px;line-height:56px;', 'ff-d'); };

/* ---- Style V: the first design (Figma 7128:23) ---- */
const vbg = holes => { h += `<div class="abs" style="inset:0;background:#000 url(assets/v-bg.jpg) -2px -2px/1922px 1082px no-repeat;${holes ? `clip-path:path(evenodd,'M0 0H1920V1080H0Z${holes}')` : ''}"></div>`; };
const vlogo = () => { h += '<div class="abs" style="inset:0;filter:drop-shadow(0 7px 4px rgba(0,0,0,.25))">'; logo(82, 74, 112, '#fff'); h += '</div>'; };
const liveV = () => { h += `<div class="abs" style="left:1692px;top:74px;width:147px;height:63px;border-radius:100px;background:linear-gradient(90deg,#7fffd4,#40cbf0);box-shadow:0 0 32px rgba(64,203,240,.55)"><i class="abs dot" style="left:24px;top:24.5px;width:14px;height:14px;border-radius:50%;background:#021c25"></i><div class="t" style="left:50px;top:12px;font-size:26px;line-height:39px;font-weight:700;letter-spacing:.2em;color:#021c25">LIVE</div></div>`; };
const plateV = (x, y, w, ht, p, k, title, tx, ty, sub = 0) => { h += `<div class="abs glass" style="left:${x}px;top:${y}px;width:${w}px;height:${ht}px;border-radius:${k > .9 ? 20 : k < .66 ? 20 : 13.2}px"><i class="abs" style="left:${tx - (k > .9 ? 34 : k < .66 ? 34 : 22.4)}px;top:${k > .9 ? 31.5 : k < .66 ? 16 : 23.6}px;width:${k > .7 || k < .66 ? 8 : 5.3}px;height:${k > .9 ? 100 : k < .66 ? 44 : 66}px;border-radius:4px;background:linear-gradient(90deg,#7fffd4,#40cbf0);box-shadow:0 0 18px rgba(64,203,240,.6)"></i>
  <div class="t" style="left:${tx}px;top:${ty}px;font-size:${46 * k}px;line-height:${69 * k}px;text-transform:uppercase"><b>${esc(p.first)}</b><span style="margin-left:${14 * k}px">${esc(p.last)}</span></div><div class="t" style="left:${tx}px;top:${ty + sub}px;font-size:${k > .9 ? 22 : 18}px;line-height:${k > .9 ? 33 : 27}px;font-weight:600;letter-spacing:.2em;color:#a9c4cc">${title}</div></div>`; };
const tape = (x, y, w, rot, off) => { h += `<div class="abs" style="left:${x}px;top:${y}px;width:${w}px;height:59px;transform-origin:0 0;transform:rotate(${rot}deg);background:#fff;overflow:hidden;box-shadow:0 6px 13.8px rgba(0,0,0,.19)"><div class="abs" style="left:0;top:5px;width:100%;height:49px;background:linear-gradient(98deg,#50a1f9 13%,#5ffcc0 48%);overflow:hidden"><div class="abs vtape" style="left:${off}px;top:0">${'<span>LIVE  •  VAULTED OS  •  </span>'.repeat(8)}</div></div></div>`; };
const rain = (x, y, rot) => { h += `<div class="abs" style="left:${x}px;top:${y}px;width:2120px;height:170px;transform-origin:0 0;transform:rotate(${rot}deg)"><div class="abs rain"></div></div>`; };
const vsub = (x, y, t, css) => T(x, y, t, 'font-weight:600;color:#a9c4cc;' + css);
const vw = '<path stroke="#fff" stroke-opacity=".5" stroke-width="2" d="';
const cardV = (x, a, b, cls) => { h += `<div class="abs ${cls}" style="left:${x}px;top:843px;width:520px;height:155px;border-radius:20px"><div class="t" style="left:37.5px;top:31.5px;font-size:22px;line-height:33px;font-weight:600;letter-spacing:.2em;color:#9acbff">${a}</div><div class="t" style="left:37.5px;top:72.5px;font-size:34px;line-height:51px;font-weight:700">${b}</div></div>`; };
const matV = (x, y, w, ht, r) => rr(x + 1, y + 1, w - 2, ht - 2, r);
const Vv = [null,
 () => { vbg(); rain(474.88, -539, 32.72); h += '<div class="abs" style="left:560px;top:300px;width:800px;height:420px;border-radius:50%;background:#000;opacity:.6;filter:blur(110px)"></div>';
   vsub(90, 267, 'THE BROADCAST WILL BEGIN SHORTLY', 'font-size:30px;line-height:45px;letter-spacing:.3em', 'in');
   T(82, 337, 'STARTING', 'font-size:230px;line-height:218px;font-weight:900;text-shadow:0 10px 40px rgba(0,0,0,.5)', 'in'); T(82, 517, 'SOON', 'font-size:230px;line-height:218px;font-weight:900', 'in2 ice');
   T(90, 922, '<b>TROY &amp; MATT</b><span style="margin-left:10px">VAULTED OS</span>', 'font-size:28px;line-height:42px'); T(90, 978, 'SIGN UP FOR NEWS &amp; UPDATES', 'font-size:26px;line-height:39px;font-weight:700;letter-spacing:.15em;color:#40cbf0');
   tape(959.87, -202, 1508, 32.7, -222.5); h += '<div class="abs vtime" style="left:1435px;top:844px;width:404px;height:173px"></div>'; TC(1637, 870.5, 404, mm, 'font-size:80px;line-height:120px;font-weight:900', 'cd'); vlogo(); liveV(); },
 () => { cam(0, 0, 1920, 1080, ''); h += '<div class="abs" style="left:574px;top:895px;width:1346px;height:86px;overflow:hidden"><div class="abs vwords"></div></div><div class="abs" style="left:-60px;top:818px;width:2040px;height:380px;border-radius:50%;background:#000;opacity:.08;filter:blur(100px)"></div><div class="abs" style="left:0;top:0;width:900px;height:1080px;background:linear-gradient(90deg,rgba(0,0,0,.55),transparent)"></div><div class="abs" style="left:781px;top:-120px;width:1319px;height:260px;border-radius:50%;background:#000;opacity:.7;filter:blur(200px)"></div>';
   plateV(80, 854, 523, 163, troy, 1, 'CO-FOUNDER&nbsp; •&nbsp; VAULTED OS', 63.5, 27.5, 75); chat(1390, 598, 450, 220); h = h.replace('class="chat"', 'class="chat rows"'); vlogo(); liveV(); },
 () => { slide(80, 180, 1260, 829); cam(1370, 180, 470, 340, ''); vbg(rr(80, 180, 1260, 829, 24) + rr(1370, 180, 470, 340, 24)); TR(1840, 985, 'vaultedos.com', 'font-size:26px;line-height:39px;font-weight:700');
   plateV(1380, 433, 451, 76, troy, .6522, 'CO-FOUNDER&nbsp; •&nbsp; VAULTED OS', 63.5, 4, 41); h += '<div class="abs ringv" style="left:1370px;top:180px;width:470px;height:340px"></div>';
   h += '<i class="abs dot" style="left:1374px;top:550px;width:9px;height:9px;border-radius:50%;background:#40cbf0;box-shadow:0 0 10px rgba(0,224,171,.9)"></i>'; T(1393, 543, 'LIVE CHAT', 'font-size:15px;line-height:23px;font-weight:700;letter-spacing:.22em;color:#40cbf0'); chat(1370, 604, 470, 356);
   vlogo(); T(234, 74, esc(C.title).toUpperCase(), 'font-size:46px;font-weight:900'); vsub(234, 122, 'NEWS &amp; UPDATES&nbsp; •&nbsp; LIVE', 'font-size:20px;line-height:30px;letter-spacing:.2em'); SVG(0, 0, 1920, 1080, vw + matV(80, 180, 1260, 829, 23) + '"/>'); liveV(); },
 () => { cam(80, 180, 860, 660, ''); cam(980, 180, 860, 660, ''); vbg(rr(80, 180, 860, 660, 24) + rr(980, 180, 860, 660, 24)); SVG(0, 0, 1920, 1080, vw + matV(80, 180, 860, 660, 23) + matV(980, 180, 860, 660, 23) + '"/>');
   plateV(80, 870, 357.8, 113.3, troy, .66, 'CO-FOUNDER', 41.9, 18.2, 50); plateV(980, 870, 339.8, 113.3, matt, .66, 'CO-FOUNDER', 41.9, 18.2, 50); TR(1840, 1000, 'vaultedos.com', 'font-size:26px;line-height:39px;font-weight:700'); liveV();
   vlogo(); T(234, 74, esc(C.interviewTitle).toUpperCase(), 'font-size:46px;font-weight:900'); vsub(234, 122, 'INTERVIEW&nbsp; •&nbsp; LIVE', 'font-size:20px;line-height:30px;letter-spacing:.2em'); },
 () => { vbg(); vlogo(); liveV(); h += '<div class="abs" style="left:1230px;top:259px;width:410px;height:410px;border-radius:24px;background:#fff;box-shadow:0 0 40px rgba(64,203,240,.45)"></div>'; qr(1289, 318, 292, '#021c25'); TC(1436, 687, 500, 'SCAN TO BOOK', 'font-size:32px;line-height:48px;font-weight:700;letter-spacing:.2em;color:#40cbf0');
   const K = 'font-family:Kanit,sans-serif;font-weight:800;'; TC(656, 414, 1000, 'WITH US', K + 'font-size:220px;line-height:165px;filter:blur(10px)', 'ice2'); TC(655.5, 307, 1000, 'BOOK A CALL', K + 'font-size:135px;line-height:101px;text-shadow:0 10px 40px rgba(0,0,0,.5)', 'in'); TC(655, 408, 1000, 'WITH US', K + 'font-size:220px;line-height:165px;filter:drop-shadow(0 10px 20px rgba(0,0,0,.5))', 'in2 ice2');
   TC(655.5, 626, 900, 'Bring clarity to your finances.', 'font-family:Manrope,sans-serif;font-size:52px;line-height:71px;font-weight:600'); rain(-149, 807, 0); tape(-73, 854, 2009, 0, 30); },
 () => { vbg(); h += '<img class="abs" src="assets/v-matt.png" alt="" style="left:1401px;top:204px;width:642px;height:880px"><div class="abs" style="left:0;top:620px;width:1920px;height:460px;background:linear-gradient(rgba(2,28,37,0),#070911)"></div><div class="abs prism"></div>';
   T(90, 348, 'SEE YOU', 'font-size:150px;line-height:142px;font-weight:900;text-shadow:0 10px 40px rgba(0,0,0,.5)', 'in'); T(90, 478, 'NEXT WEEK', 'font-size:150px;line-height:142px;font-weight:900', 'in2 ice'); h += '<img class="abs" src="assets/v-troy.png" alt="" style="left:892px;top:161px;width:667px;height:925px">';
   TR(1830, 84, 'vaultedos.com', 'font-size:32px;line-height:48px'); vsub(90, 222, 'THANK YOU FOR JOINING US', 'font-size:30px;line-height:45px;letter-spacing:.25em');
   cardV(90, 'SIGN UP', 'News &amp; updates', 'glass on'); cardV(640, 'BOOK A CALL', 'vaultedos.com', 'frost'); h += '<div class="abs" style="left:126px;top:824.5px;width:236px;height:39px;border-radius:100px;background:linear-gradient(90deg,#7fffd4,#40cbf0)"></div>'; T(144, 830.5, 'STAY IN THE LOOP', 'font-size:18px;line-height:27px;font-weight:700;letter-spacing:.15em;color:#021c25'); vlogo(); }];

({ A, B: Bn, C: Cc, V: Vv })[ST][SC]();
B.innerHTML = h;

/* ---- countdown ---- */
const cd = B.querySelector('.cd');
if (cd && !STILL) {
  const total = Math.max(1, (+q.get('min') || C.minutes) * 60), end = Date.now() + total * 1000, pg = [...B.querySelectorAll('.pg')], ring = B.querySelector('.ring'); if (ring) ring.style.transformOrigin = '50% 50%';
  cd.innerHTML = ''; const cells = []; let last = -1;
  const draw = () => { const s = Math.max(0, Math.ceil((end - Date.now()) / 1000)); if (s === last) return; last = s; const str = String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
    if (cells.length !== str.length) { cd.innerHTML = ''; cells.length = 0; for (const ch of str) { const e = document.createElement('span'); e.className = 'dg'; e.style.width = ch === ':' ? '.3em' : ST === 'A' || ST === 'V' ? '.66em' : ST === 'B' ? '.6em' : '.5em'; cd.append(e); cells.push(e); } }
    [...str].forEach((ch, i) => { if (cells[i].textContent !== ch) cells[i].textContent = ch; });
    const gone = (1 - s / total) * pg.length; pg.forEach((l, i) => { l.style.opacity = Math.max(0, Math.min(1, i + 1 - gone)); });
    if (ring) ring.style.transform = `rotate(${-s * 6}deg)`; };
  draw(); setInterval(draw, 200);
}

/* ---- live chat: samples while off air, real chat (Social Stream Ninja) once live ---- */
const box = B.querySelector('.chat');
if (box) {
  const SAMPLE = [['Grace M.', 'This is gold 🔥'], ['Joel Santos', 'Watching from Austin, great breakdown!'], ['Kristin', 'Didn’t know about the S-corp salary rule'], ['Mike R.', 'Greetings from Dallas–Fort Worth! 🔥'], ['Abby R.', 'Can you share that link again?']];
  const PF = { youtube: 'YT', facebook: 'FB', twitch: 'TW', tiktok: 'TT', instagram: 'IG' }; let cn = 0;
  const ini = n => String(n || '?').trim().split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase();
  const trim = () => { const tall = () => box.lastChild.getBoundingClientRect().bottom - box.firstChild.getBoundingClientRect().top > box.clientHeight + 1; while (box.children.length > 5 || box.children.length > 1 && tall()) box.firstChild.remove(); };
  document.fonts.ready.then(() => { trim(); });
  const add = (n, html, img, smp, pf) => { const m = document.createElement('div'); m.className = 'msg' + (smp ? ' smp' : '') + (STILL ? '' : ' new'); m.innerHTML = `<div class="av">${esc(ini(n))}</div><div class="bd"><i class="tm">${new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}</i><div class="who">${esc(n || 'Guest')}${PF[pf] ? `<em class="${pf}">${PF[pf]}</em>` : ''}</div><div class="tx">${html}</div></div>`;
    m.classList.add('c' + cn++ % 5);
    if (img) { const a = m.firstChild; a.textContent = ''; a.style.backgroundImage = `url("${encodeURI(img)}")`; } box.append(m); trim(); };
  const clean = s => { const d = new DOMParser().parseFromString(`<div>${s || ''}</div>`, 'text/html'); let o = ''; (function w(n) { for (const c of n.childNodes) if (c.nodeType === 3) o += esc(c.textContent); else if (c.nodeName === 'IMG' && /^https:\/\//.test(c.getAttribute('src') || '')) o += `<img src="${esc(c.getAttribute('src'))}" alt="">`; else if (c.nodeType === 1) w(c); })(d.body.firstChild); return o.trim(); };
  let live = false, tm = null, k = 0;
  const real = m => { if (!m || !m.chatmessage || m.event) return; goLive(); add(m.chatname, clean(m.chatmessage), /^https:\/\//.test(m.chatimg || '') ? m.chatimg : '', false, m.type); };
  const sample = () => { if (live || tm) return; const n = () => { const s = SAMPLE[k % 5]; add(s[0], esc(s[1]), '', true, k++ % 2 ? 'youtube' : 'facebook'); }; for (let i = 0; i < 5; i++) n(); if (!STILL) tm = setInterval(n, 4200); };
  const goLive = () => { if (live) return; live = true; clearInterval(tm); tm = null; box.querySelectorAll('.smp').forEach(m => m.remove()); };
  addEventListener('obsStreamingStarted', goLive); addEventListener('obsStreamingStopped', () => { live = false; sample(); });
  const o = window.obsstudio;
  if (o && o.getStatus && !STILL) { try { o.getStatus(s => s && s.streaming ? goLive() : sample()); } catch (e) { sample(); } setTimeout(sample, 1500); } else sample();
  if (q.has('preview')) addEventListener('message', e => { const d = e.data || {}; if (d.vos === 'live') goLive(); else if (d.vos === 'off') { live = false; sample(); } else if (d.vos === 'msg') real(d.m); });   // preview.html only
  const ses = q.get('session') || C.chatSession;
  if (ses && !STILL) (function open() { const w = new WebSocket(q.get('server') || 'wss://io.socialstream.ninja'); w.onopen = () => w.send(JSON.stringify({ join: ses, in: 4, out: 3 }));
    w.onmessage = e => { let d; try { d = JSON.parse(e.data); } catch (x) { return; } real(d && d.overlayNinja || d); }; w.onclose = () => setTimeout(open, 3000); })();
}
})();
