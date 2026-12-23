{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const wa = text => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
const rm = n => 'RM' + n.toLocaleString('en-MY', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
const esc = s => s.replace(/&/g, '&amp;');
const ICON = id => `<svg><use href="#${id}"/></svg>`;
const bg = s => `background-image:url(assets/img/bg-${s.id}.webp)`;
const cast = (s, lazy) => s.layers.map(([img, x, y, w, move, pw, ph]) =>
  `<img class="ly ${move}" src="assets/img/${img}.webp" width="${pw}" height="${ph}" style="left:${x}%;top:${y}%;width:${w}%" alt=""${lazy ? ' loading="lazy"' : ''}>`).join('');

$$('[data-wa]').forEach(a => a.href = wa(a.dataset.wa));

// Menu
const menu = $('#menu'), nav = $('#nav');
const setMenu = on => { nav.classList.toggle('show', on); menu.setAttribute('aria-expanded', on); };
menu.onclick = () => setMenu(!nav.classList.contains('show'));
nav.onclick = () => setMenu(false);

// On phones and tablets the floating WhatsApp button fades out while the big one in the last section is on screen
new IntersectionObserver(([e]) => $('.fab').classList.toggle('away', e.isIntersecting)).observe($('.end .btn'));

// Hero garland: small film frames travel along a curve from one reel to the other
const garland = $('#garland'), CLIPS = ['haldi', 'bersanding', 'tea', 'first', 'mehendi', 'proposal', 'grad', 'berinai', 'cradle', 'dinner'];
let hungAt = 0;
function hang() {
  const w = garland.clientWidth;
  if (w === hungAt) return;
  hungAt = w;
  const d = garland.querySelector('.spool').offsetWidth, x = d * .26, y = d * .2, film = parseFloat(getComputedStyle(garland.querySelector('path')).strokeWidth), dip = w > 820 ? 96 : 76;
  const curve = `M${x} ${y}Q${w / 2} ${dip * 2 - y - 14} ${w - x} ${y}`, line = garland.querySelector('path');
  line.setAttribute('d', curve);
  const len = line.getTotalLength(), n = Math.round(len / ((film - 18) * 1.2 + 4)), secs = len / 22;
  garland.querySelector('.cells').innerHTML = Array.from({ length: n }, (_, i) => `<i style="width:${(len / n).toFixed(2)}px;offset-path:path('${curve}');animation-duration:${secs}s;animation-delay:${-secs * i / n}s"><b><img src="assets/img/clip-${CLIPS[i % CLIPS.length]}.webp" alt=""></b></i>`).join('');
}
hang();
addEventListener('resize', hang);

// Film strip and gold flecks
const names = SCENES.flatMap(s => s.events).filter((e, i, a) => a.indexOf(e) === i).map(e => `<span>${esc(e)}</span>`).join('');
const run = $('.run');
run.innerHTML = names + names;
const STRIP_SPEED = 80; // pixels per second; the film holes in style.css (perf, 20px per .25s) match this
const pace = () => run.style.animationDuration = run.scrollWidth / 2 / STRIP_SPEED + 's';
pace();
document.fonts.ready.then(pace);
$('.flecks').innerHTML = Array.from({ length: 16 }, (_, i) =>
  `<i style="--l:${(i * 37 + 5) % 100}%;--t:${9 + i % 5 * 2}s;--d:-${i * 1.7}s"></i>`).join('');

// Hero phone: the five steps play like Instagram stories. Tap right or left, swipe, or hold to pause.
const phone = $('#phone'), tales = $('#tales'), stories = [...tales.children], bars = phone.querySelector('.bars');
bars.innerHTML = stories.map(() => '<i></i>').join('');
if (!calm) phone.classList.add('anim');
let step = 0;
const show = n => {
  step = (n + stories.length) % stories.length;
  stories.forEach((s, i) => s.classList.toggle('on', i === step));
  stories[step].querySelector('.ip').classList.remove('play'); // the outgoing step keeps its content while it fades
  [...bars.children].forEach(b => b.className = '');
  void phone.offsetWidth; // lets the same step replay from the start
  [...bars.children].forEach((b, i) => b.className = i < step ? 'done' : i === step ? 'now' : '');
  stories[step].querySelector('.ip').classList.add('play');
};
bars.addEventListener('animationend', () => show(step + 1)); // the bar filling up is the timer
const fitPhone = () => { const s = phone.clientWidth / 250; tales.style.height = phone.clientHeight / s + 'px'; tales.style.transform = `scale(${s})`; };
fitPhone();
addEventListener('resize', fitPhone);
let downX = 0, downAt = 0, handled = false;
phone.addEventListener('pointerdown', e => { downX = e.clientX; downAt = Date.now(); handled = false; phone.classList.add('held'); });
phone.addEventListener('pointerup', e => {
  const dx = e.clientX - downX;
  if (Math.abs(dx) > 35) { handled = true; show(step + (dx < 0 ? 1 : -1)); }
  else if (Date.now() - downAt > 350) handled = true; // it was a hold, so just carry on
});
['pointerup', 'pointercancel', 'pointerleave'].forEach(t => phone.addEventListener(t, () => phone.classList.remove('held')));
phone.oncontextmenu = e => e.preventDefault();
phone.onclick = e => {
  const b = e.target.closest('button');
  if (b && !(handled && e.detail)) show(step + (b.id === 'stepback' ? -1 : 1));
  handled = false;
};
phone.onkeydown = e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); show(step + d); } };
$$('a[href="#how"]').forEach(a => a.addEventListener('click', () => { show(0); phone.classList.remove('hey'); void phone.offsetWidth; phone.classList.add('hey'); }));
phone.addEventListener('animationend', e => { if (e.animationName === 'hey') phone.classList.remove('hey'); });
show(0);

// Celebrations
const reel = $('#reel'), tabs = $('#tabs');
tabs.innerHTML = SCENES.map((s, i) => `<button data-i="${i}">${esc(s.title)}</button>`).join('');
reel.innerHTML = SCENES.map((s, r) => `<article class="slide" id="s-${s.id}"><div>
  <h3>${esc(s.title)}</h3>
  <div class="set"><div class="stage" style="${bg(s)}">${cast(s, true)}</div>
    <div class="pols">${s.photos.map(p => `<img src="assets/img/pol-${p}.webp" width="400" height="450" alt="" loading="lazy">`).join('') || '<img class="cam" src="assets/img/creator-gold.webp" width="556" height="1200" alt="" loading="lazy">'}</div></div>
  <div class="evs">${s.events.map((e, c) => `<a style="--r:${r};--c:${c}" href="${wa(`Hi Reel That Moment! I'd like to ask about coverage for: ${e} (${s.title}).`)}"><span class="ic"><i></i></span><span>${esc(e)}</span>${ICON('wa')}</a>`).join('')}</div>
</div></article>`).join('');
const slides = $$('.slide');
let at = 0;
const mark = i => {
  at = i;
  [...tabs.children].forEach((b, j) => b.setAttribute('aria-current', j === i));
  const b = tabs.children[i];
  tabs.scrollTo({ left: b.offsetLeft - (tabs.clientWidth - b.offsetWidth) / 2, behavior: calm ? 'auto' : 'smooth' });
};
const go = i => reel.scrollTo({ left: (i + slides.length) % slides.length * reel.clientWidth, behavior: calm ? 'auto' : 'smooth' });
const watchSlides = new IntersectionObserver(es => es.forEach(e => {
  e.target.classList.toggle('live', e.isIntersecting);
}), { root: null, threshold: 0.15 });
slides.forEach(s => watchSlides.observe(s));
reel.addEventListener('scroll', () => {
  const i = Math.round(reel.scrollLeft / reel.clientWidth);
  if (i !== at) mark(i);
}, { passive: true });
mark(0);
tabs.onclick = e => { const b = e.target.closest('button'); if (b) go(+b.dataset.i); };
$('#prev').onclick = () => go(at - 1);
$('#next').onclick = () => go(at + 1);
reel.onkeydown = e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); go(at + d); } };
addEventListener('resize', () => reel.scrollTo({ left: at * reel.clientWidth, behavior: 'instant' }));

// Packages
$('#cards').innerHTML = PACKAGES.map(p => `<article class="card">
  <div class="who"><img src="assets/img/creator-${p.id}.webp" width="600" height="1200" alt="" loading="lazy"></div>
  <div class="body"><div class="top"><h3>${p.name}</h3><p>${p.tag}</p></div>
    <p class="price">${rm(p.price)}<small>${p.reels} reels, ${p.hours} hours coverage</small></p>
    <ul>${p.includes.map(i => `<li>${esc(i)}</li>`).join('')}</ul>
    <div class="do"><a class="btn wa" href="${wa(`Hi Reel That Moment! I'm interested in the ${p.name} package (${rm(p.price)}).`)}">${ICON('wa')}<span>Book ${p.name}</span></a>
    <button class="btn" data-pick="${p.id}">Add extras</button></div></div>
</article>`).join('');

// Builder
let chosen = 'silver';
const qty = Object.fromEntries(ADDONS.map(a => [a.id, 0]));
$('#pick').insertAdjacentHTML('beforeend', PACKAGES.map(p =>
  `<label><input type="radio" name="pack" id="pack-${p.id}" value="${p.id}"><span><b>${p.name}</b>${rm(p.price)}</span></label>`).join(''));
$('#adds').innerHTML = ADDONS.map(a => `<li><span>${a.name}</span><b>${rm(a.price)}${a.unit || ''}</b>
  <span class="qty"><button data-a="${a.id}" data-d="-1" aria-label="Remove one: ${a.name}">&minus;</button><output id="q-${a.id}">0</output><button data-a="${a.id}" data-d="1" aria-label="Add one: ${a.name}">+</button></span></li>`).join('');
let last;
// The summary stays in view while scrolling; if it is taller than the screen, its lower end (total, Send) stays in view
function fitSlate() { const s = $('.slate'); s.style.top = Math.min(110, innerHeight - s.offsetHeight - 16) + 'px'; }
const draw = () => {
  const p = PACKAGES.find(x => x.id === chosen), out = $('#zone-out').checked;
  $('#pack-' + chosen).checked = true;
  $('#kmrow').hidden = !out;
  const km = out ? Math.min(2000, Math.max(0, Number($('#km').value) || 0)) : 0;
  const rows = [[`${p.name} package`, p.price]];
  ADDONS.forEach(a => {
    $('#q-' + a.id).textContent = qty[a.id];
    if (qty[a.id]) rows.push([`${a.name} x ${qty[a.id]}`, a.price * qty[a.id]]);
  });
  if (!out) rows.push(['Travel, Klang Valley', 0]);
  else rows.push([km ? `Travel, ${km * 2} km two-way` : 'Travel, enter your distance', km * 2 * RM_PER_KM]);
  const total = rows.reduce((n, r) => n + r[1], 0);
  const cost = (r, i) => r[1] ? rm(r[1]) : out ? '-' : 'Free';
  $('#lines').replaceChildren(...rows.map(r => {
    const li = document.createElement('li');
    [r[0], cost(r)].forEach(t => { const s = document.createElement('span'); s.textContent = t; li.append(s); });
    return li;
  }));
  const pk = PACKAGES.find(p => p.id === chosen), inc = document.createElement('li');
  inc.className = 'inc';
  inc.innerHTML = `<b>Includes ${pk.reels} reels and ${pk.hours} hours of filming</b><ul>${pk.includes.map(x => `<li>${x}</li>`).join('')}</ul>`;
  $('#lines').firstElementChild.after(inc);
  $('#total').textContent = rm(total);
  if (last !== undefined && last !== total) { const c = $('#clap'); c.classList.remove('hit'); void c.offsetWidth; c.classList.add('hit'); }
  last = total;
  fitSlate();
  const d = $('#date').value.split('-').reverse().join('/'), v = $('#venue').value.trim();
  $('#send').href = wa(['Hi Reel That Moment! Here is my estimate:', ...rows.map(r => `- ${r[0]}: ${cost(r)}`), `Total: ${rm(total)}`, d && `Date: ${d}`, v && `Event and venue: ${v}`].filter(Boolean).join('\n'));
};
addEventListener('resize', fitSlate);
$('#build').addEventListener('input', e => { if (e.target.name === 'pack') chosen = e.target.value; draw(); });
$('#adds').onclick = e => { const b = e.target.closest('button'); if (!b) return; qty[b.dataset.a] = Math.min(20, Math.max(0, qty[b.dataset.a] + +b.dataset.d)); draw(); };
$('#cards').onclick = e => { const b = e.target.closest('[data-pick]'); if (!b) return; chosen = b.dataset.pick; draw(); $('#build').scrollIntoView({ behavior: calm ? 'auto' : 'smooth' }); };
draw();

// Terms
$('#tlist').innerHTML = TERMS.map(([t, l], i) => `<details${i ? '' : ' open'}><summary>${i + 1}. ${esc(t)}</summary><ul>${l.map(x => `<li>${esc(x)}</li>`).join('')}</ul></details>`).join('');
}

// Click sounds: a soft marimba-like tap made in the browser, no audio files. All notes share one scale, so any mix sounds in tune.
const NOTES = { C: 523.25, D: 587.33, E: 659.25, G: 783.99, A: 880, C2: 1046.5, E2: 1318.51 };
let audio;
function tap(note, delay = 0, level = 0.16) {
  const t = audio.currentTime + 0.005 + delay, f = NOTES[note];
  [[1, level, 0.32], [2, level * 0.22, 0.16], [4, level * 0.1, 0.05]].forEach(([mult, vol, len]) => {
    const osc = audio.createOscillator(), gain = audio.createGain();
    osc.frequency.value = f * mult;
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(vol, t + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + len);
    osc.connect(gain).connect(audio.destination);
    osc.start(t);
    osc.stop(t + len + 0.02);
  });
}
document.addEventListener('click', e => {
  const el = e.target.closest('a, button, summary, input[type=radio]'), Ctx = window.AudioContext || window.webkitAudioContext;
  if (!el || !Ctx) return;
  try {
    audio = audio || new Ctx();
    if (audio.state !== 'running') audio.resume();
    if (el.matches('.gold, #send, .end .btn, .fab')) { tap('G'); tap('C2', 0.08); tap('E2', 0.16, 0.1); }  // main buttons: a small rising chime
    else if (el.name === 'pack') tap(['C', 'E', 'G', 'C2'][PACKAGES.findIndex(p => p.id === el.value)]);   // packages step up in pitch
    else if (el.dataset.d) tap(el.dataset.d > 0 ? 'A' : 'D');                                               // plus is higher, minus is lower
    else { tap('E'); tap('A', 0.05, 0.08); }
  } catch { /* the site works the same without sound */ }
}, true);
