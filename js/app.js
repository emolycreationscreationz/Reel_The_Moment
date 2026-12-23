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
  $('#farnote').hidden = $('#feenote').hidden = !out;
  $('#totlabel').textContent = out ? 'Total before transportation' : 'Total';
  const rows = [[`${p.name} package`, p.price]];
  ADDONS.forEach(a => {
    $('#q-' + a.id).textContent = qty[a.id];
    if (qty[a.id]) rows.push([`${a.name} x ${qty[a.id]}`, a.price * qty[a.id]]);
  });
  rows.push([`Transportation, ${out ? 'outside' : 'within'} Klang Valley`, 0]);
  const total = rows.reduce((n, r) => n + r[1], 0);
  const cost = r => r[1] ? rm(r[1]) : out ? 'Not added yet' : 'Free';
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
  $('#send').href = wa(['Hi Reel That Moment! Here is my estimate:', ...rows.map(r => `- ${r[0]}: ${cost(r)}`), `${$('#totlabel').textContent}: ${rm(total)}`, out && 'Please let me know the transportation fee.', d && `Date: ${d}`, v && `Event and venue: ${v}`].filter(Boolean).join('\n'));
};
addEventListener('resize', fitSlate);
$('#build').addEventListener('input', e => { if (e.target.name === 'pack') chosen = e.target.value; draw(); });
$('#adds').onclick = e => { const b = e.target.closest('button'); if (!b) return; qty[b.dataset.a] = Math.min(20, Math.max(0, qty[b.dataset.a] + +b.dataset.d)); draw(); };
$('#cards').onclick = e => { const b = e.target.closest('[data-pick]'); if (!b) return; chosen = b.dataset.pick; draw(); $('#build').scrollIntoView({ behavior: calm ? 'auto' : 'smooth' }); };
draw();

// Terms
$('#tlist').innerHTML = TERMS.map(([t, l], i) => `<details${i ? '' : ' open'}><summary>${i + 1}. ${esc(t)}</summary><ul>${l.map(x => `<li>${esc(x)}</li>`).join('')}</ul></details>`).join('');
}

// Click sound: the short, soft "tock" of a phone keyboard, made in the browser so there is no audio file
let audio, hiss;
function tock() {
  const t = audio.currentTime + 0.003, out = audio.createGain();
  out.gain.value = 0.5;
  out.connect(audio.destination);
  // body: a low knock that falls in pitch and is gone in about 40 ms
  const body = audio.createOscillator(), b = audio.createGain();
  body.frequency.setValueAtTime(1150, t);
  body.frequency.exponentialRampToValueAtTime(420, t + 0.028);
  b.gain.setValueAtTime(0, t);
  b.gain.linearRampToValueAtTime(0.5, t + 0.0015);
  b.gain.exponentialRampToValueAtTime(0.0005, t + 0.045);
  body.connect(b).connect(out);
  body.start(t);
  body.stop(t + 0.05);
  // tip: a tiny breath of filtered noise, the fingertip touching the glass
  if (!hiss) {
    hiss = audio.createBuffer(1, audio.sampleRate * 0.012, audio.sampleRate);
    const d = hiss.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 3;
  }
  const tip = audio.createBufferSource(), soft = audio.createBiquadFilter(), g = audio.createGain();
  tip.buffer = hiss;
  soft.type = 'bandpass'; soft.frequency.value = 2400; soft.Q.value = 0.8;
  g.gain.value = 0.35;
  tip.connect(soft).connect(g).connect(out);
  tip.start(t);
}
document.addEventListener('click', e => {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx || !e.target.closest('a, button, summary, input[type=radio]')) return;
  try {
    audio = audio || new Ctx();
    if (audio.state !== 'running') audio.resume();
    tock();
  } catch { /* the site works the same without sound */ }
}, true);
