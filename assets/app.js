/* Best Physiotherapy Z — interactions. Central clinic config lives here. */
const CLINIC = {
  name: 'Best Physiotherapy Z',
  phone: '+918884999979',
  whatsapp: 'https://wa.me/918884999979',
};

const REGIONS = {
  'neck': { label: 'Neck', title: 'Neck', text: 'Neck stiffness and discomfort are often linked to posture, long hours at a screen, sleep position or strain. Physiotherapy for the neck generally focuses on gentle mobility, posture awareness and strengthening the supporting muscles.', services: ['Orthopaedic Physiotherapy', 'Strengthening and Mobility Exercises'], service: 'Orthopaedic Physiotherapy' },
  'shoulder': { label: 'Shoulder', title: 'Shoulder', text: 'The shoulder is the most mobile joint in the body, which also makes it prone to stiffness and strain. Rehabilitation typically works on restoring range of movement, control and strength in a gradual, guided way.', services: ['Shoulder and Frozen Shoulder Rehabilitation', 'Post-Surgical Rehabilitation', 'Sports Injury Rehabilitation'], service: 'Shoulder and Frozen Shoulder Rehabilitation' },
  'upper-back': { label: 'Upper back', title: 'Upper back', text: 'Upper back tightness can build up from sitting, carrying loads or reduced movement. Physiotherapy may include mobility work for the thoracic spine, posture guidance and strengthening of the shoulder-blade muscles.', services: ['Orthopaedic Physiotherapy', 'Strengthening and Mobility Exercises'], service: 'Orthopaedic Physiotherapy' },
  'lower-back': { label: 'Lower back', title: 'Lower back', text: 'Lower back discomfort is very common and can sometimes be accompanied by symptoms travelling into the leg. Physiotherapy generally focuses on safe movement, core and hip strength and practical guidance for daily activities.', services: ['Back Pain and Sciatica Rehabilitation', 'Strengthening and Mobility Exercises'], service: 'Back Pain and Sciatica Rehabilitation' },
  'hip': { label: 'Hip', title: 'Hip', text: 'The hip supports walking, climbing stairs and getting up from a chair. Rehabilitation for the hip commonly involves strengthening, balance and mobility exercises — including after surgery, when guided by your doctor.', services: ['Orthopaedic Physiotherapy', 'Post-Surgical Rehabilitation', 'Strengthening and Mobility Exercises'], service: 'Orthopaedic Physiotherapy' },
  'knee': { label: 'Knee', title: 'Knee', text: 'Knee problems can affect walking, squatting and stairs. Physiotherapy for the knee usually focuses on building strength around the joint, improving range of movement and restoring confidence in everyday activity.', services: ['Knee and Fracture Rehabilitation', 'Post-Surgical Rehabilitation', 'Sports Injury Rehabilitation'], service: 'Knee and Fracture Rehabilitation' },
  'ankle': { label: 'Ankle', title: 'Ankle', text: 'Ankle sprains and stiffness can affect balance and walking. Rehabilitation typically includes mobility, strengthening and balance training to help you return to activity progressively.', services: ['Sports Injury Rehabilitation', 'Knee and Fracture Rehabilitation', 'Strengthening and Mobility Exercises'], service: 'Sports Injury Rehabilitation' },
};

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
const lowPower = (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4 || innerWidth < 700;
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];

document.getElementById('yr').textContent = new Date().getFullYear();

/* ---------- Nav ---------- */
const nav = $('#nav');
const onScroll = () => nav.classList.toggle('compact', scrollY > 40);
addEventListener('scroll', onScroll, { passive: true }); onScroll();

const menuBtn = $('#menuBtn'), menu = $('#mobileMenu');
function setMenu(open) {
  menu.classList.toggle('open', open);
  menu.setAttribute('aria-hidden', String(!open));
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.innerHTML = `<svg><use href="#i-${open ? 'x' : 'menu'}"/></svg>`;
  document.body.style.overflow = open ? 'hidden' : '';
}
menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
$$('a', menu).forEach(a => a.addEventListener('click', () => setMenu(false)));
addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

/* ---------- Booking prefill from any CTA ---------- */
const form = $('#bookForm');
document.addEventListener('click', e => {
  const t = e.target.closest('[data-book]');
  if (!t) return;
  if (t.dataset.service) form.service.value = t.dataset.service;
  if (t.dataset.region) form.region.value = t.dataset.region;
  if (t.dataset.visit) form.querySelector(`input[name="visit"][value="${t.dataset.visit}"]`).checked = true;
  if (t.tagName === 'BUTTON') {
    e.preventDefault();
    $('#book').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  }
  setTimeout(() => form.name.focus({ preventScroll: true }), 700);
});

/* ---------- Body explorer ---------- */
const chips = $('#regionChips');
Object.entries(REGIONS).forEach(([k, r]) => {
  const b = document.createElement('button');
  b.type = 'button'; b.textContent = r.label; b.dataset.region = k; b.setAttribute('aria-pressed', 'false');
  chips.appendChild(b);
});
function selectRegion(key) {
  const r = REGIONS[key]; if (!r) return;
  $$('.hotspot').forEach(h => h.classList.toggle('active', h.dataset.region === key));
  $$('button', chips).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.region === key)));
  const swap = $('#infoSwap');
  swap.classList.add('out');
  setTimeout(() => {
    $('#infoTag').textContent = 'Selected region';
    $('#infoTitle').textContent = r.title;
    $('#infoText').textContent = r.text;
    $('#infoSvcHead').hidden = false;
    $('#infoSvcs').innerHTML = r.services.map(s => `<li>${s}</li>`).join('');
    swap.classList.remove('out');
  }, reduced ? 0 : 220);
  const cta = $('#regionCta');
  cta.dataset.region = key; cta.dataset.service = r.service;
  cta.innerHTML = `Ask about ${r.label.toLowerCase()} care <svg><use href="#i-arrow"/></svg>`;
  $('#regionWa').href = `${CLINIC.whatsapp}?text=${encodeURIComponent(`Hello ${CLINIC.name}, I would like to ask about physiotherapy for the ${r.label.toLowerCase()} area.`)}`;
  form.region.value = key;
  form.service.value = r.service;
}
$$('.hotspot').forEach(h => {
  h.addEventListener('click', () => selectRegion(h.dataset.region));
  h.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectRegion(h.dataset.region); } });
});
chips.addEventListener('click', e => { const b = e.target.closest('button'); if (b) selectRegion(b.dataset.region); });

/* ---------- FAQ accordion ---------- */
$$('.acc-btn').forEach(btn => btn.addEventListener('click', () => {
  const item = btn.parentElement, open = !item.classList.contains('open');
  $$('.acc-item.open').forEach(i => { i.classList.remove('open'); $('.acc-btn', i).setAttribute('aria-expanded', 'false'); });
  item.classList.toggle('open', open); btn.setAttribute('aria-expanded', String(open));
}));

/* ---------- Form validation + WhatsApp workflow ---------- */
const dateEl = form.date;
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const today = new Date(); today.setHours(0, 0, 0, 0);
const maxD = new Date(today); maxD.setDate(maxD.getDate() + 90);
dateEl.min = iso(today); dateEl.max = iso(maxD);

form.phone.addEventListener('input', () => {
  let v = form.phone.value.replace(/\D/g, '');
  if (v.length > 10 && v.startsWith('91')) v = v.slice(2);
  if (v.length > 10 && v.startsWith('0')) v = v.slice(1);
  v = v.slice(0, 10);
  form.phone.value = v.length > 5 ? `${v.slice(0, 5)} ${v.slice(5)}` : v;
});

const validators = {
  name: () => /^[\p{L} .'-]{2,80}$/u.test(form.name.value.trim()),
  phone: () => /^[6-9]\d{9}$/.test(form.phone.value.replace(/\D/g, '')),
  service: () => !!form.service.value,
  date: () => {
    if (!dateEl.value) return false;
    const [y, m, d] = dateEl.value.split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    return dt >= today && dt <= maxD;
  },
  time: () => !!form.time.value,
  consent: () => form.consent.checked,
};
function check(key) {
  const ok = validators[key]();
  const wrap = $(`#f-${key}`);
  wrap.classList.toggle('invalid', !ok);
  const input = key === 'consent' ? form.consent : form[key];
  input.setAttribute('aria-invalid', String(!ok));
  return ok;
}
Object.keys(validators).forEach(k => {
  const el = k === 'consent' ? form.consent : form[k];
  el.addEventListener(el.tagName === 'SELECT' || el.type === 'checkbox' || el.type === 'date' ? 'change' : 'blur', () => check(k));
});

const status = $('#formStatus'), submitBtn = $('#submitBtn');
function showStatus(msg, kind) { status.className = `form-status show ${kind}`; status.innerHTML = msg; }
const fmtDate = v => { const [y, m, d] = v.split('-').map(Number); return new Date(y, m - 1, d).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }); };

form.addEventListener('submit', e => {
  e.preventDefault();
  const results = Object.keys(validators).map(check);
  if (results.includes(false)) {
    showStatus('Please correct the highlighted fields.', 'bad');
    const first = $('.invalid input, .invalid select', form) || $('.consent.invalid input', form);
    first && first.focus();
    return;
  }
  submitBtn.classList.add('loading'); submitBtn.disabled = true;
  $('#submitLabel').textContent = 'Opening WhatsApp…';

  const visit = form.visit.value === 'home' ? 'Home visit' : 'Clinic visit';
  const region = form.region.value ? REGIONS[form.region.value].label : '';
  const lines = [
    `Hello ${CLINIC.name}, I would like to request an appointment.`,
    `Name: ${form.name.value.trim()}`,
    `Service: ${form.service.value}`,
    region ? `Area: ${region}` : null,
    `Visit type: ${visit}`,
    `Preferred date: ${fmtDate(dateEl.value)}`,
    `Preferred time: ${form.time.value}`,
    '', 'I understand this is an inquiry and the clinic will confirm availability.',
  ].filter(l => l !== null);
  // Optional note is never put in the URL; copy it so the patient can paste it in the chat if they wish.
  const note = form.msg.value.trim();
  if (note && navigator.clipboard) navigator.clipboard.writeText(note).catch(() => {});
  const url = `${CLINIC.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`;
  const win = window.open(url, '_blank');
  if (win) try { win.opener = null; } catch (_) {}

  setTimeout(() => {
    submitBtn.classList.remove('loading'); submitBtn.disabled = false;
    $('#submitLabel').textContent = 'Send inquiry on WhatsApp';
    // We can only verify that WhatsApp was opened, not that the message was sent.
    if (win === null && !/Mobi|Android/i.test(navigator.userAgent)) {
      showStatus(`Your browser blocked the new window. <a href="${url}" target="_blank" rel="noopener" style="text-decoration:underline;font-weight:600">Open WhatsApp to send your inquiry</a>.`, 'bad');
    } else {
      showStatus(`WhatsApp has opened with your inquiry. <strong>Please press send in WhatsApp</strong> to deliver it. ${note ? 'Your optional message was copied — paste it in the chat if you wish to share it. ' : ''}Your appointment is confirmed only when the clinic replies. If WhatsApp didn't open, <a href="${url}" target="_blank" rel="noopener" style="text-decoration:underline">try this link</a> or call <a href="tel:${CLINIC.phone}" style="text-decoration:underline">+91 88849 99979</a>.`, 'ok');
    }
  }, 600);
});

/* ---------- Motion ---------- */
function prepDraw() {
  $$('.draw').forEach(p => {
    try { const len = Math.ceil(p.getTotalLength()); p.style.setProperty('--len', len); p.style.strokeDasharray = p.getAttribute('stroke-dasharray') || len; } catch (_) {}
  });
}
function revealAllStatic() {
  $$('.reveal').forEach(el => { el.style.opacity = 1; el.style.transform = 'none'; });
  $$('.img-reveal').forEach(el => { el.style.clipPath = 'none'; });
  $$('.draw').forEach(p => { p.style.strokeDashoffset = 0; });
  $$('.rating-stars .s').forEach(s => { s.style.transform = 'none'; s.style.opacity = 1; });
  const veil = $('.page-veil'); veil && veil.remove();
}

function initMotion() {
  if (reduced || !window.gsap || !window.ScrollTrigger) {
    if (!reduced && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.style.transition = 'opacity .9s, transform .9s'; en.target.style.opacity = 1; en.target.style.transform = 'none'; io.unobserve(en.target); } }), { threshold: .12 });
      $$('.reveal').forEach(el => io.observe(el));
      $$('.img-reveal').forEach(el => { el.style.clipPath = 'none'; });
      $$('.draw').forEach(p => { p.style.strokeDashoffset = 0; });
      $$('.rating-stars .s').forEach(s => { s.style.transform = 'none'; s.style.opacity = 1; });
      const veil = $('.page-veil'); veil && veil.remove();
    } else revealAllStatic();
    return;
  }
  gsap.registerPlugin(ScrollTrigger);
  prepDraw();

  // Page transition veil + cinematic hero
  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  tl.to('.page-veil', { scaleY: 0, duration: 1, ease: 'expo.inOut', onComplete: () => $('.page-veil').remove() })
    .from('.hero h1 .line > span', { yPercent: 110, duration: 1.3, stagger: .12 }, '-=.45')
    .from('.hero-fade', { y: 24, opacity: 0, duration: 1, stagger: .08 }, '-=1')
    .from('.hero-card', { clipPath: 'inset(100% 0 0 0 round 200px 200px 28px 28px)', duration: 1.4 }, '-=1.3')
    .to('.hero-card .draw', { strokeDashoffset: 0, duration: 2.2, stagger: .06, ease: 'power2.inOut' }, '-=1')
    .from('.hero-photo', { scale: 1.15, duration: 2.2, ease: 'expo.out' }, '-=1.6')
    .from('.hero-card .joint', { scale: 0, transformOrigin: 'center', duration: .6, stagger: .06, ease: 'back.out(3)' }, '-=1.2')
    .from('.float-chip', { y: 30, opacity: 0, duration: 1, stagger: .15 }, '-=1');

  // Joints breathing + flowing lines
  gsap.to('.hero-card .joint', { scale: 1.35, transformOrigin: 'center', duration: 1.8, repeat: -1, yoyo: true, ease: 'sine.inOut', stagger: .25, delay: 3 });
  gsap.to('.float-chip', { y: -10, duration: 3, repeat: -1, yoyo: true, ease: 'sine.inOut', stagger: 1.2, delay: 2.5 });

  // Section reveals
  ScrollTrigger.batch('.reveal', {
    start: 'top 88%', once: true,
    onEnter: b => gsap.to(b, { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', stagger: .08 }),
  });
  // Directional image reveals
  $$('.img-reveal').forEach(el => gsap.to(el, { clipPath: 'inset(0 0% 0 0)', duration: 1.6, ease: 'expo.inOut', scrollTrigger: { trigger: el, start: 'top 80%', once: true } }));
  // Line drawings outside hero
  $$('.draw').filter(p => !p.closest('.hero-card')).forEach(p => gsap.to(p, { strokeDashoffset: 0, duration: 2, ease: 'power2.inOut', scrollTrigger: { trigger: p.closest('article, .home-split, section'), start: 'top 75%', once: true } }));

  // Timeline line
  const tlp = $('#tlPath');
  if (tlp) { const l = tlp.getTotalLength(); gsap.fromTo(tlp, { strokeDasharray: l, strokeDashoffset: l }, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: '#timeline', start: 'top 75%', end: 'bottom 60%', scrub: 1 } }); }

  // Rating
  ScrollTrigger.create({ trigger: '#ratingHero', start: 'top 80%', once: true, onEnter: () => {
    const o = { v: 0 }; gsap.to(o, { v: 5, duration: 1.6, ease: 'power3.out', onUpdate: () => $('#ratingCount').textContent = o.v.toFixed(1) });
    gsap.to('.rating-stars .s', { scale: 1, opacity: 1, duration: .7, stagger: .12, ease: 'back.out(3)' });
  } });

  // Final waves
  gsap.to('.final .wave', { attr: { d: 'M0 300 C 240 380, 480 220, 720 300 S 1200 380, 1440 300' }, duration: 8, repeat: -1, yoyo: true, ease: 'sine.inOut', stagger: 1 });

  if (lowPower) return; // keep mobile/low-power devices light

  // Parallax
  $$('[data-parallax]').forEach(el => gsap.to(el, { yPercent: -parseFloat(el.dataset.parallax) * 100, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } }));
  gsap.to('.hero .mesh', { yPercent: 18, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  if (!finePointer) return;
  // Magnetic buttons
  $$('.magnetic').forEach(b => {
    b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * .25, y: (e.clientY - r.top - r.height / 2) * .35, duration: .4, ease: 'power3.out' }); });
    b.addEventListener('pointerleave', () => gsap.to(b, { x: 0, y: 0, duration: .7, ease: 'elastic.out(1,.4)' }));
  });
  // 3D tilt
  $$('.tilt').forEach(c => {
    c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); const px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5; gsap.to(c, { rotateY: px * 6, rotateX: -py * 6, transformPerspective: 900, duration: .5, ease: 'power2.out' }); });
    c.addEventListener('pointerleave', () => gsap.to(c, { rotateX: 0, rotateY: 0, duration: .8, ease: 'power3.out' }));
  });
  // Cursor ambient light
  const light = $('.cursor-light'); light.classList.add('on');
  const qx = gsap.quickTo(light, 'x', { duration: .8, ease: 'power3' }), qy = gsap.quickTo(light, 'y', { duration: .8, ease: 'power3' });
  addEventListener('pointermove', e => { qx(e.clientX); qy(e.clientY); }, { passive: true });
}

if (document.readyState === 'complete') initMotion(); else addEventListener('load', initMotion);
// Safety net: never leave content hidden if scripts fail.
setTimeout(() => { if (!window.gsap) revealAllStatic(); }, 3500);
