(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const rnd = (a, b) => a + Math.random() * (b - a);

/* ---------- Confetti (canvas) ---------- */
const cv = $('#confetti'), cx = cv.getContext('2d'); let parts = [], running = false;
const size = () => { cv.width = innerWidth; cv.height = innerHeight; }; size(); addEventListener('resize', size);
const COLORS = ['#ff8fb8', '#e85d93', '#cdb8ff', '#bfe3ff', '#ffd24d', '#8b5a3c', '#fff'];
function confetti(n = 140, x = innerWidth / 2, y = innerHeight * .4) {
  for (let i = 0; i < n; i++) parts.push({ x, y, vx: rnd(-7, 7), vy: rnd(-13, -2), s: rnd(5, 10), c: COLORS[i % COLORS.length], r: rnd(0, 6), vr: rnd(-.3, .3), life: rnd(120, 200) });
  if (!running) { running = true; requestAnimationFrame(tick); }
}
function tick() {
  cx.clearRect(0, 0, cv.width, cv.height);
  parts = parts.filter(p => p.life-- > 0 && p.y < cv.height + 20);
  for (const p of parts) {
    p.vy += .25; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.r += p.vr;
    cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r); cx.fillStyle = p.c; cx.globalAlpha = Math.min(1, p.life / 40);
    cx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); cx.restore();
  }
  parts.length ? requestAnimationFrame(tick) : (running = false, cx.clearRect(0, 0, cv.width, cv.height));
}
const fullConfetti = () => { for (let i = 0; i < 6; i++) setTimeout(() => confetti(90, rnd(0, innerWidth), rnd(0, innerHeight * .5)), i * 250); };

/* ---------- Floating decorations ---------- */
const box = $('#floaters');
const EMO = ['🎈', '💗', '🦋', '✨', '🍫', '🧸', '⭐', '💖', '🎈', '🌸'];
function floater(e = EMO[Math.floor(Math.random() * EMO.length)], x = rnd(2, 96)) {
  const el = document.createElement('span'); el.className = 'fl'; el.textContent = e;
  el.style.cssText = `left:${x}%;font-size:${rnd(22, 46)}px;animation-duration:${rnd(9, 16)}s;--dx:${rnd(-80, 80)}px;--r:${rnd(-25, 25)}deg`;
  if (e === '💗' || e === '💖') el.onclick = ev => { heartBurst(ev.clientX, ev.clientY); el.remove(); };
  box.appendChild(el); setTimeout(() => el.remove(), 17000);
}
let floatTimer;
const startFloaters = () => { clearInterval(floatTimer); floatTimer = setInterval(() => document.hidden || box.childElementCount > 18 || floater(), 1100); };
function heartBurst(x, y) {
  for (let i = 0; i < 9; i++) {
    const h = document.createElement('span'); h.className = 'burst'; h.textContent = ['💗', '💖', '💕', '✨'][i % 4];
    const a = (i / 9) * Math.PI * 2, d = rnd(50, 100);
    h.style.cssText = `left:${x}px;top:${y}px;font-size:${rnd(14, 26)}px;--bx:${Math.cos(a) * d}px;--by:${Math.sin(a) * d}px`;
    document.body.appendChild(h); setTimeout(() => h.remove(), 950);
  }
}

/* ---------- Sparkle trail ---------- */
let last = 0;
addEventListener('pointermove', e => {
  const t = Date.now(); if (t - last < 70 || e.pointerType === 'touch') return; last = t;
  const s = document.createElement('span'); s.className = 'spark'; s.textContent = '✦'; s.style.color = COLORS[Math.floor(rnd(0, 4))];
  s.style.left = e.clientX + 'px'; s.style.top = e.clientY + 'px'; document.body.appendChild(s); setTimeout(() => s.remove(), 700);
});

/* ---------- Intro ---------- */
const gift = $('#gift'); let opened = false;
function openGift() {
  if (opened) return; opened = true; gift.classList.add('open');
  confetti(160, innerWidth / 2, innerHeight / 2);
  for (let i = 0; i < 16; i++) setTimeout(() => floater('🎈', rnd(5, 95)), i * 90);
  setTimeout(() => { $('#intro').classList.add('hide'); document.body.classList.remove('locked'); startHero(); startFloaters(); }, 1800);
}
gift.onclick = $('#openBtn').onclick = openGift;
gift.onkeydown = e => (e.key === 'Enter' || e.key === ' ') && openGift();

/* ---------- Hero typing ---------- */
let typing;
function startHero() {
  const text = 'Happy Birthday Nancy! 🎂', el = $('#typed'); let i = 0; clearInterval(typing); el.textContent = '';
  typing = setInterval(() => { el.textContent = [...text].slice(0, ++i).join(''); if (i >= [...text].length) { clearInterval(typing); confetti(120); } }, 90);
}

/* ---------- Scroll reveal ---------- */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
$$('.reveal').forEach(el => io.observe(el));

/* ---------- Cake ---------- */
const blow = $('#blowBtn'), cake = $('#cake');
function smoke() {
  $$('.candle', cake).forEach((c, i) => { for (let k = 0; k < 5; k++) setTimeout(() => {
    const s = document.createElement('i'); s.className = 'smoke'; s.style.left = c.offsetLeft + 'px'; s.style.setProperty('--sx', rnd(-25, 25) + 'px');
    $('.candles', cake).appendChild(s); setTimeout(() => s.remove(), 2000); }, i * 120 + k * 250); });
}
blow.onclick = () => {
  const out = cake.classList.toggle('out');
  $('#wishMsg').classList.toggle('show', out);
  blow.textContent = out ? 'Light them again 🕯️' : 'Blow the Candles 🎂';
  if (out) { smoke(); setTimeout(() => confetti(200), 400); }
};

/* ---------- Teddies ---------- */
$$('.ted').forEach(t => t.onclick = e => { heartBurst(e.clientX, e.clientY); confetti(25, e.clientX, e.clientY); });

/* ---------- Letters ---------- */
$('#moreBtn').onclick = e => { const m = $('#more'); m.classList.toggle('show'); e.target.textContent = m.classList.contains('show') ? 'Show Less 💌' : 'Read A Little More 💌'; if (m.classList.contains('show')) confetti(60, e.clientX, e.clientY); };

/* ---------- Lightbox ---------- */
const imgs = $$('.masonry img'), lb = $('#lightbox'), lbi = $('img', lb); let cur = 0;
const show = i => { cur = (i + imgs.length) % imgs.length; lbi.src = imgs[cur].src; lbi.alt = imgs[cur].alt; lb.classList.add('on'); };
imgs.forEach((im, i) => im.onclick = () => show(i));
$('.lb-prev').onclick = e => { e.stopPropagation(); show(cur - 1); };
$('.lb-next').onclick = e => { e.stopPropagation(); show(cur + 1); };
const close = () => lb.classList.remove('on');
$('.lb-x').onclick = close; lb.onclick = e => e.target === lb && close();
addEventListener('keydown', e => { if (!lb.classList.contains('on')) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') show(cur - 1); if (e.key === 'ArrowRight') show(cur + 1); });
let sx = 0; lb.addEventListener('touchstart', e => sx = e.touches[0].clientX, { passive: true });
lb.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - sx; if (Math.abs(d) > 50) show(cur + (d < 0 ? 1 : -1)); });

/* ---------- Celebrate again ---------- */
$('#againBtn').onclick = () => {
  fullConfetti();
  for (let i = 0; i < 14; i++) setTimeout(() => floater('🎈', rnd(5, 95)), i * 100);
  scrollTo({ top: 0, behavior: 'smooth' });
  setTimeout(startHero, 900);
};
})();
