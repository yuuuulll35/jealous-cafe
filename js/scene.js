const INK = '#541c2e';
const st = (w = 3) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const spr = (n, x, y, s = .4, cls = '') => `<image class="${cls}" href="img/${n}.webp" x="${x - 165 * s}" y="${y - 390 * s}" width="${330 * s}" height="${420 * s}"/>`;
const shade = (x, y, r = 34) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * .27}" fill="${INK}" opacity=".22"/>`;

const ICON = {
  coffee: `<path d="M-13-7h22v12a8 8 0 0 1-8 8h-6a8 8 0 0 1-8-8z" fill="#fff" ${st(2.5)}/><path d="M9-4h3a5 5 0 0 1 0 10H9" fill="none" ${st(2.5)}/><path d="M-13-7h22v4h-22z" fill="#8a4b2a" ${st(2.5)}/><path d="M-6-17q4 3 0 6M3-17q4 3 0 6" fill="none" ${st(2)}/>`,
  tea: `<path d="M-14-2q0-8 12-8t12 8v5q0 10-12 10t-12-10z" fill="#9adf7a" ${st(2.5)}/><path d="M10-1l8-6M-14-2q-7 0-5 6 2 4 6 3" fill="none" ${st(2.5)}/><circle cx="-2" cy="-13" r="3" fill="#fff" ${st(2)}/>`,
  juice: `<path d="M-9-9H9L6 14H-6z" fill="#ff9a2e" ${st(2.5)}/><path d="M-9-9H9L8.300-3H-8.300z" fill="#fff" ${st(2.5)}/><path d="M1-9l4-10h6" fill="none" stroke="#ff3d8b" stroke-width="3.500"/>`,
  cake: `<path d="M-15 0L12-9q5 2 4 9z" fill="#fff" ${st(2.5)}/><path d="M-15 0h31v12h-31z" fill="#ffd98a" ${st(2.5)}/><path d="M-15 5h31" stroke="#ff5c9a" stroke-width="3"/><circle cx="3" cy="-11" r="5" fill="#ff3352" ${st(2.5)}/>`,
  ice: `<path d="M-9 1H9L0 18z" fill="#f3b05c" ${st(2.5)}/><circle cy="-5" r="10.500" fill="#ff9cc4" ${st(2.5)}/><path d="M-4-8q2-3 5-3" fill="none" stroke="#fff" stroke-width="2.500" stroke-linecap="round"/>`,
  bento: `<rect x="-16" y="-10" width="32" height="22" rx="4" fill="#e0383f" ${st(2.5)}/><rect x="-12" y="-6" width="13" height="14" rx="2" fill="#fff" ${st(2)}/><circle cx="-5.500" cy="1" r="2.500" fill="#e0383f"/><rect x="4" y="-6" width="8" height="6" fill="#ffd53d" ${st(1.5)}/><rect x="4" y="2" width="8" height="6" fill="#7ecb52" ${st(1.5)}/>`,
  coin: `<circle r="14" fill="#ffd53d" ${st(2.5)}/><circle r="9" fill="none" stroke="#e59a12" stroke-width="2.500"/><path d="M0-4.500v9" stroke="#e59a12" stroke-width="3.500" stroke-linecap="round"/>`,
  dish: `<ellipse cy="4" rx="16" ry="7" fill="#fff" ${st(2.5)}/><ellipse cy="3" rx="8" ry="3" fill="#e8d5dc"/><path d="M-6-8l3 5M4-10l-1 6" ${st(2.5)}/>`,
  chat: `<path d="M-14-12h28q3 0 3 3V4q0 3-3 3H2l-7 7V7h-9q-3 0-3-3V-9q0-3 3-3z" fill="#ff5c9a" ${st(2.5)}/><path d="M0 3C-9-2-6-8-2.500-8q2 0 2.500 2 .5-2 2.500-2C6-8 9-2 0 3z" fill="#fff"/>`,
  eye: `<path d="M-15 0Q0-15 15 0 0 15-15 0z" fill="#fff" ${st(2.5)}/><circle r="6" fill="${INK}"/><path d="M-15-10L15-4" ${st(3.5)}/>`,
  heart: `<path d="M0 12C-19-1-13-13-6-13q5 0 6 5 1-5 6-5C13-13 19-1 0 12z" fill="#ff3d6e" ${st(2.5)}/>`
};
const icon = (n, x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${ICON[n]}</g>`;
const drop = (x, y, r, tip, w) => { const p = (a, l) => (x + Math.cos(a * Math.PI / 180) * l).toFixed(1) + ' ' + (y + Math.sin(a * Math.PI / 180) * l).toFixed(1); return `M${p(133 + w, r)}A${r} ${r} 0 1 1 ${p(133 - w, r)}L${p(133, tip)}Z` };
const bubble = (n, x, y, o = {}) => `<g class="${o.cls || 'bob'}"><path d="${drop(x, y, 27, 45, 27)}" fill="${o.ring || '#ff6fa8'}" ${st(2.5)}/><path d="${drop(x, y, 21, 35, 26)}" fill="#fff"/>${icon(n, x, y, .95)}</g>`;
const hearts = (x, y, n) => `<g><rect x="${x - 39}" y="${y - 9}" width="78" height="19" rx="9.500" fill="#fff" ${st(2)}/>${[0, 1, 2, 3, 4].map(i => `<path transform="translate(${x - 28 + i * 14} ${y + .5}) scale(.95)" d="M0 5.500C-9-1-6-6-3-6Q-.5-6 0-3 .5-6 3-6C6-6 9-1 0 5.500z" fill="${i < n ? '#ff3d6e' : '#ead6dd'}"/>`).join('')}</g>`;
const order = (x, y, n) => `<g class="ord"><circle cx="${x}" cy="${y}" r="15" fill="#ffd53d" ${st(2.5)}/><text x="${x}" y="${y + 7}" class="num">${n}</text></g>`;

function table(x, y, food) {
  return `${shade(x, y + 36, 58)}<path d="M${x - 58} ${y}v22q0 6 7 9 10 5 19 0 10 6 20 1 12 6 24 0 10 5 20-1 9 5 19 0 7-3 7-9V${y}z" fill="#ff7fb0" ${st()}/><path d="M${x - 30} ${y + 10}v20M${x} ${y + 14}v20M${x + 30} ${y + 10}v20" stroke="#ee5a94" stroke-width="4" stroke-linecap="round"/><ellipse cx="${x}" cy="${y}" rx="58" ry="17" fill="#fff" ${st()}/><ellipse cx="${x}" cy="${y - 2}" rx="46" ry="11" fill="#ffe3ee"/>${food ? icon(food, x + 24, y - 10, .85) : icon('dish', x + 26, y - 5, .6)}`;
}
const chair = (x, y) => `<path d="M${x - 44} ${y + 8}V${y - 58}q0-24 24-24h40q24 0 24 24V${y + 8}z" fill="#ffc22e" ${st()}/><path d="M${x - 33} ${y}V${y - 54}q0-17 17-17h32q17 0 17 17V${y}" fill="#ffdf7a"/>`;
const plant = (x, y, c = '#ff8fbd') => `${shade(x, y, 28)}<path d="M${x - 17} ${y - 26}h34l-5 26h-24z" fill="#ff9a2e" ${st()}/><path d="M${x} ${y - 24}v-18" ${st(5)}/><g fill="${c}" ${st()}><circle cx="${x - 16}" cy="${y - 50}" r="16"/><circle cx="${x + 16}" cy="${y - 50}" r="16"/><circle cx="${x}" cy="${y - 68}" r="18"/></g><circle cx="${x}" cy="${y - 52}" r="15" fill="${c}"/><path d="M${x - 9} ${y - 74}q4-6 10-6" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`;

function stove(x, y, on = true) {
  return `<rect x="${x}" y="${y}" width="104" height="70" rx="7" fill="#e9eef5" ${st()}/><rect x="${x}" y="${y}" width="104" height="20" rx="7" fill="#fff" ${st()}/><rect x="${x + 16}" y="${y + 32}" width="72" height="28" rx="6" fill="#ff9a2e" ${st(2.5)}/><path d="M${x + 24} ${y + 40}h22" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M${x + 18} ${y + 4}v-24h36v24q0 5-6 5H${x + 24}q-6 0-6-5z" fill="#ff5c7a" ${st()}/><path d="M${x + 14} ${y - 20}h44" ${st(5)}/><circle cx="${x + 78}" cy="${y + 3}" r="14" fill="#6d7486" ${st()}/><circle cx="${x + 78}" cy="${y + 1}" r="8" fill="#fff"/><circle cx="${x + 78}" cy="${y + 1}" r="4" fill="#ffc22e"/>${on ? `<g class="steam" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"><path d="M${x + 28} ${y - 30}q8-7 0-15"/><path d="M${x + 44} ${y - 30}q8-7 0-15"/></g>` : ''}`;
}
const fridge = (x, y) => `<rect x="${x}" y="${y}" width="62" height="116" rx="10" fill="#6ed3e8" ${st()}/><path d="M${x} ${y + 42}h62" ${st()}/><path d="M${x + 12} ${y + 14}v16M${x + 12} ${y + 56}v26" stroke="#fff" stroke-width="6" stroke-linecap="round"/>${icon('heart', x + 40, y + 62, .5)}`;
const door = (x, y) => `<path d="M${x - 40} ${y}v-84q0-34 40-34t40 34v84z" fill="#ff9a2e" ${st()}/><path d="M${x - 28} ${y - 40}v-40q0-25 28-25t28 25v40z" fill="#bfeeff" ${st()}/><path d="M${x - 18} ${y - 78}l22-18" stroke="#fff" stroke-width="7" stroke-linecap="round"/><circle cx="${x + 25}" cy="${y - 22}" r="5" fill="#ffd53d" ${st(2.5)}/>`;
const windowBox = (x, y, w = 130) => `<rect x="${x}" y="${y}" width="${w}" height="74" rx="8" fill="#9ee4ff" ${st()}/><path d="M${x + 3} ${y + 56}q${w * .2}-26 ${w * .42}-6 ${w * .2}-24 ${w * .55} 2v19H${x + 3}z" fill="#8bdc7a"/><path d="M${x + w / 2} ${y}v74" ${st()}/>${(() => { let s = '', n = Math.round(w / 22), k = (w + 20) / n; for (let i = 0; i < n; i++)s += `<path d="M${x - 10 + i * k} ${y - 8}h${k}v20a${k / 2} 9 0 0 1-${k} 0z" fill="${i % 2 ? '#fff' : '#ff5c7a'}" ${st(2.5)}/>`; return s })()}`;
const board = (x, y) => `<rect x="${x}" y="${y}" width="118" height="78" rx="8" fill="#c47a3a" ${st()}/><rect x="${x + 8}" y="${y + 8}" width="102" height="62" rx="4" fill="#2f6b5a" ${st(2.5)}/>${icon('coffee', x + 30, y + 30, .7)}${icon('cake', x + 60, y + 30, .7)}${icon('juice', x + 90, y + 30, .7)}<path d="M${x + 20} ${y + 56}h20M${x + 50} ${y + 56}h20M${x + 80} ${y + 56}h20" stroke="#ffd53d" stroke-width="4" stroke-linecap="round"/>`;
const sign = (x, y, t, w = 210) => `<path d="M${x + 24} ${y - 40}V${y}M${x + w - 24} ${y - 40}V${y}" ${st(4)}/><rect x="${x}" y="${y}" width="${w}" height="46" rx="23" fill="#ff3d8b" ${st()}/><path d="M${x + 20} ${y + 10}h${w - 40}" stroke="#ff9cc4" stroke-width="6" stroke-linecap="round"/><text x="${x + w / 2}" y="${y + 33}" class="sign">${t}</text>`;
const PX = { r: '#ff3d74', d: '#b3124a', w: '#fff', g: '#cdb6c0', k: '#8f7480', y: '#ffd53d', o: '#ff9a2e', p: '#ffa9c8' };
const px = (rows, c = '') => `<svg class="px ${c}" viewBox="0 0 ${rows[0].length} ${rows.length}" shape-rendering="crispEdges" aria-hidden="true">${rows.map((r, y) => [...r].map((k, x) => PX[k] ? `<path fill="${PX[k]}" d="M${x} ${y}h1v1h-1z"/>` : '').join('')).join('')}</svg>`;
const HEART = ['.ddd.ddd.', 'drrrdrrrd', 'drwrrrrrd', 'drrrrrrrd', '.drrrrrd.', '..drrrd..', '...drd...', '....d....'];
const LOST = ['.kkk.kkk.', 'kggk.kggk', 'kgggk.ggk', 'kggk.kggk', '.kggk.gk.', '..kg.gk..', '...k.k...', '....k....'];
const HALF = ['.ddd.kkk.', 'drrrdgggk', 'drwrrgggk', 'drrrrgggk', '.drrrggk.', '..drrgk..', '...drk...', '....d....'];
const PCHAT = ['.ddddddddddd.', 'dpppppppppppd', 'dpppwwpwwpppd', 'dppwwwwwwwppd', 'dppwwwwwwwppd', 'dpppwwwwwpppd', 'dppppwwwppppd', 'dpppppwpppppd', 'dpppppppppppd', '.dddddpppddd.', '......dpd....', '.......d.....'];
const PAPRON = ['...d...d...', '..d.....d..', '..ddddddd..', '..dyyyyyd..', '..dyyyyyd..', '.ddyyyyydd.', 'dyyyyyyyyyd', 'dyydddddyyd', 'dyydwwwdyyd', 'dyydddddyyd', 'dyyyyyyyyyd', '.ddddddddd.'];
const PLADLE = ['.kk.', 'k..k', '...k', '...k', '...k', '...k', '...k', '...k', 'kkkk', 'kggk', 'kggk', '.kk.'];
const PPAN = ['..kk..', '..kk..', '..kk..', '..kk..', '.kkkk.', 'kggggk', 'kwgggk', 'kggggk', 'kggggk', '.kkkk.'];
const FIRE = ['....o....', '...oo..o.', '.o.ooo.o.', '.oooyooo.', 'oooyyyooo', 'ooyywyyoo', 'ooyywyyoo', '.oyyyyyo.', '..ooooo..'];

const wall = () => `<svg class="wallart" viewBox="0 0 960 132" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${[-930, 0, 960].map(o => windowBox(o + 60, 26, 150) + windowBox(o + 750, 26, 150)).join('')}${board(250, 16)}${sign(394, 32, 'JEALOUS CAFE', 236)}${door(690, 130)}</svg>`;

const PICS = {}, pic = n => PICS[n] || (n[0] === 'p' ? PICS.pc_idle : n[0] !== 's' && (/mad|fury|burst|pout|go_/.test(n) && PICS.nb_mad || PICS.nb_calm)) || `img/${n}.webp`;
