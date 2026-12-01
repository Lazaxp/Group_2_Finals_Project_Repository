/* ===== JMH Printing — interactions ===== */
(() => {
  'use strict';

  /* ---------- Editable content ---------- */
  // Set this to a Formspree / Getform / your own endpoint to receive requests directly.
  // If left empty, "Send request" opens the visitor's email app with the message pre-filled.
  const FORM_ENDPOINT = '';
  const SHOP_EMAIL = 'joberthao13@gmail.com';


  const SERVICES = [
    { id: 'tarpaulin', title: 'Tarpaulin', cardImg: 'svc-tarpaulin.webp', popupImg: 'tarpauline-popup.png', popTitle: 'Tarpaulin', desc: 'Large-format tarpaulin printed in sharp, weather-resistant color. Great for birthdays, school events, store openings, campaigns and street advertising.',
      points: ['Different sizes and dimensions\n(Sizes from 2×3 ft up to 10×20 ft)', 'Custom designs and layouts', 'Various tarpaulin materials', 'Eco-solvent print for outdoor use', 'Reinforced edges on request'] },
    { id: 'panaflex', title: 'Panaflex', cardImg: 'svc-panaflex.webp', popupImg: 'panaflex-popup.png', popTitle: 'Panaflex', desc: 'Bright, durable panaflex prints designed for illuminated signage and business displays. Great for storefronts, lightboxes, and outdoor advertisements.',
      points: ['Customized signboard designs', 'Different sizes and dimensions\n(ex. 2x3 ft, 3x4 ft, 5x6 ft)', 'Various layouts and colors', 'Full-color printing for vibrant graphics', 'Installation options'] },
    { id: 'sticker', title: 'Sticker', cardImg: 'svc-sticker.webp', popupImg: 'stickers-popup.png', popTitle: 'Sticker', desc: 'High-quality custom stickers printed in vibrant colors and various shapes. Perfect for product labels, packaging, branding, and personal use.',
      points: ['Different sizes and shapes', 'Customized designs', 'Various sticker materials', 'Die-cut and other cutting styles', 'Matte or glossy finishes'] },
    { id: 'tshirt', title: 'T-shirt Printing', cardImg: 'svc-tshirt.webp', popupImg: 'tshirt-popup.png', popTitle: 'T-shirt printing', desc: 'Customized shirt printing with vibrant designs and quality finishes. Great for events, organizations, businesses, and personalized apparel.',
      points: ['Different shirt sizes and colors', 'Customized designs and artwork', 'Full-color printing options', 'Front and back printing', 'Different printing styles', 'Bulk orders available'] },
    { id: 'cards', title: 'Calling Cards', cardImg: 'svc-cards.webp', popupImg: 'calling_cards-popup.png', popTitle: 'Calling cards', desc: 'Professionally printed calling cards that make your business stand out. Perfect for sharing contact details and creating a lasting impression.',
      points: ['Customized layouts', 'Different card sizes', 'Various paper types', 'Single or double-sided printing', 'Matte or glossy finishes'] },
    { id: 'sintra', title: 'Sintra Board', cardImg: 'svc-sentra.webp', popupImg: 'sintra_board-popup.png', popTitle: 'Sintra board', desc: 'Lightweight and durable printed boards with sharp, eye-catching designs. Ideal for signage, displays, presentations, and promotional materials.',
      points: ['Custom sizes and dimensions', 'Available in different thicknesses', 'Smooth surface for quality printing'] },
    { id: 'ink', title: 'Ink', cardImg: 'svc-ink.webp', popupImg: 'ink-popup.png', popTitle: 'Ink', desc: 'Quality printing ink designed to deliver rich colors and clear results. Perfect for maintaining vibrant prints and consistent output.',
      points: ['Available colors: Red, Blue, Yellow, and Black', 'Different ink brands', 'Different bottle sizes and capacities', 'Compatible ink types for various printer models'] },
    { id: 'souvenir', title: 'Souvenirs', cardImg: 'svc-souvenir.webp', popupImg: 'souvenirs-popup.png', popTitle: 'Souvenirs', desc: 'Personalized souvenirs made to make every occasion memorable. Great for birthdays, weddings, celebrations, giveaways, and special events.',
      points: ['Customized names, photos, and messages', 'Personalized designs', 'Different souvenir styles and materials', 'Event-themed layouts', 'Available for individual and bulk orders'] },
    { id: 'layout', title: 'Layouting', cardImg: 'svc-layouting.webp', popupImg: 'layouting-popup.png', popTitle: 'Layouting', desc: 'Creative and customized design layouts made to bring your ideas to life. Perfect for banners, invitations, business materials, and other print projects.',
      points: ['Different invitation sizes', 'Customized themes and layouts', 'Personalized event details', 'Different design styles', 'Various paper types', 'High-resolution and print-ready designs'] }
  ];
 
  const SEND_US = ['Your design file or a short description of your idea', 'The size and quantity you need', 'When you need it'];

  const PROJECTS = [
    { cat: 'Sintra Board', img: 'proj-sintra.webp', alt: 'PhilHealth storefront sign being installed', desc: 'A PhilHealth storefront sign printed with bold colors and clear branding.', pos: '50% 45%' },
    { cat: 'Souvenir', img: 'proj-souvenir.webp', alt: 'AsianVision anniversary mug', desc: 'A customized AsianVision 5 Years anniversary mug made to celebrate a special milestone.', pos: '50% 38%' },
    { cat: 'T-shirt Printing', img: 'proj-tshirt.webp', alt: 'Cream T-shirt with a printed design', desc: 'Custom shirt printing featuring colorful designs and detailed prints.', pos: '50% 30%', lbPos: '50% 5%' }   /* CHANGED: lbPos = crop used only in the pop-up (shows the collar + logo centered like the Figma) */,
    { cat: 'Sticker', img: 'proj-sticker-mass.webp', alt: 'Red-and-white stickers reading “Make the Mass Latin Again”', desc: 'A custom-printed sticker featuring a bold red-and-white design with the phrase “Make the Mass Last Again.”', pos: '50% 45%' },
    { cat: 'Sticker', img: 'proj-sticker-shuttle.webp', alt: 'Printed warning-label stickers on a work table', desc: 'Custom printed stickers featuring warning labels, text, and colorful designs.', pos: '50% 55%' },
    { cat: 'Tarpaulin', img: 'proj-tarpaulin.webp', alt: 'Large tarpaulin being installed on a building', desc: 'A large event tarpaulin installed outdoors for an eye catching display.', pos: '50% 25%' }
  ];

  const REVIEWS = [
    { q: 'Fast turnaround and the colors looked exactly like the preview.', n: 'Berto, cafe owner' },
    { q: 'They handed our class shirts, names, and all, in one week.', n: 'Jenna, teacher' },
    { q: 'The lightbox panaflex looks great at night. Highly recommended.', n: 'Mang kanor, hardware store' }
  ];

  const FAQS = [
    { q: 'How long does printing take?', a: 'It depends on the product and quantity — small jobs like stickers and calling cards are quicker than large tarpaulins or bulk shirts. Send us your details and we’ll give you a timeline along with your quote.' },
    { q: 'Can you design my layout?', a: 'Yes. Our layout team can create a design from your idea or clean up the artwork you already have, and we’ll show you a preview before printing.' },
    { q: 'Is there a minimum order?', a: 'It varies by product. Tell us what you need in the form below and we’ll let you know if a minimum applies.' },
    { q: 'Do you deliver?', a: 'Send us your location with your request and we’ll confirm delivery or pick-up options when we reply with your quote. You can also visit us at 77 Hermana Fausta St, Lucena City.' }
  ];

  /* ---------- Helpers ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const EXT_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><path d="M15 3h6v6"/><path d="M10 14 21 3"/></svg>';
  const STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.5l3.2 7.5 8.3.8-6.3 5.5 1.9 8-7.1-4.3-7.1 4.3 1.9-8L.5 9.8l8.3-.8z" fill="#fc0"/></svg>';

  /* ---------- Build: services ---------- */
  const grid = $('#serviceGrid');
  SERVICES.forEach((s, i) => {
    const b = el('button', 'svc reveal');
    b.type = 'button';
    b.style.setProperty('--d', (i % 3) * 0.08 + 's');
    b.setAttribute('aria-haspopup', 'dialog');
    b.setAttribute('aria-label', `${s.title} — open details`);
    b.innerHTML = `<span class="svc__img"><img src="images/${s.cardImg}" alt="" loading="lazy"></span>
      <span class="svc__body"><span class="svc__title">${esc(s.title)}</span><span class="svc__open">Open page ${EXT_ICON}</span></span>`;
    b.addEventListener('click', () => openService(s));
    grid.appendChild(b);
  });

  // service <select>
  const svcSelect = $('#service');
  SERVICES.forEach(s => svcSelect.appendChild(new Option(s.title, s.title)));
  svcSelect.appendChild(new Option('Something else', 'Something else'));

  /* ---------- Build: projects ---------- */
  const pgrid = $('#projectGrid');
  PROJECTS.forEach((p, i) => {
    const b = el('button', 'proj reveal');
    b.type = 'button';
    b.dataset.cat = p.cat;
    b.style.setProperty('--d', (i % 3) * 0.08 + 's');
    b.setAttribute('aria-label', `${p.cat}: view larger`);
    b.innerHTML = `<span class="proj__img"><img src="images/${p.img}" alt="${esc(p.alt)}" loading="lazy" style="object-position:${p.pos}"></span>
      <span class="proj__body"><span class="proj__title">${esc(p.cat)}</span><span class="proj__desc">${esc(p.desc)}</span></span>`;
    b.addEventListener('click', () => openLightbox(p));
    pgrid.appendChild(b);
    p.node = b;
  });

  $('#projectFilters').addEventListener('click', e => {
    const c = e.target.closest('.chip'); if (!c) return;
    $$('.chip').forEach(x => { x.classList.toggle('is-active', x === c); x.setAttribute('aria-pressed', x === c); });
    const f = c.dataset.filter;
    PROJECTS.forEach((p, i) => {
      const show = f === 'all' || p.cat === f;
      p.node.classList.toggle('is-hidden', !show);
      if (show) { p.node.classList.remove('in'); void p.node.offsetWidth; setTimeout(() => p.node.classList.add('in'), 40 + i * 50); }
    });
  });

  /* ---------- Build: reviews marquee (duplicated for seamless loop) ---------- */
  const track = $('#marqueeTrack');
  [...REVIEWS, ...REVIEWS, ...REVIEWS, ...REVIEWS].forEach((r, i) => {
    const c = el('blockquote', 'review');
    if (i >= REVIEWS.length * 2) c.setAttribute('aria-hidden', 'true');
    c.innerHTML = `<p>${esc(r.q)}</p><footer><cite>${esc(r.n)}</cite><span class="stars">5 ${STAR}</span></footer>`;
    track.appendChild(c);
  });

  // Works even if the CSS animation is blocked/overridden (old CSS, "reduce motion", etc.).
  const marqueeEl = $('#marquee');
  marqueeEl.style.pointerEvents = 'none';          // no click, hover or touch
  marqueeEl.style.userSelect = 'none';
  marqueeEl.style.cursor = 'default';
  track.style.animation = 'none';                  // JS drives the movement instead of CSS
  const SPEED = 60;                                // pixels per second (raise = faster)
  let offset = 0, last = performance.now();
  function slide(now) {
    const dt = Math.min(now - last, 100) / 1000; last = now;
    const loop = track.scrollWidth / 2;            // 2 of the 4 copies = one seamless loop
    if (loop > 0) {
      offset = (offset + SPEED * dt) % loop;
      track.style.transform = `translate3d(${-offset}px,0,0)`;
    }
    requestAnimationFrame(slide);
  }
  requestAnimationFrame(slide);
  

  /* ---------- Build: FAQ accordion ---------- */
  const faq = $('#faqList');
  FAQS.forEach((f, i) => {
    const d = el('div', 'qa reveal');
    d.style.setProperty('--d', i * 0.07 + 's');
    d.innerHTML = `<button class="qa__q" aria-expanded="false" aria-controls="qa${i}" id="qq${i}"><span>${esc(f.q)}</span><i aria-hidden="true"></i></button>
      <div class="qa__a" id="qa${i}" role="region" aria-labelledby="qq${i}"><div><p>${esc(f.a)}</p></div></div>`;
    faq.appendChild(d);
  });
  faq.addEventListener('click', e => {
    const q = e.target.closest('.qa__q'); if (!q) return;
    const item = q.parentElement, open = !item.classList.contains('open');
    $$('.qa', faq).forEach(x => { x.classList.remove('open'); $('.qa__q', x).setAttribute('aria-expanded', 'false'); });
    if (open) { item.classList.add('open'); q.setAttribute('aria-expanded', 'true'); }
  });

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
  }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach(n => io.observe(n));
  $$('.timeline li').forEach((li, i) => li.style.setProperty('--d', i * 0.12 + 's'));

  /* ---------- Nav: scrolled state, scroll-spy, mobile menu ---------- */
  const navWrap = $('.nav-wrap'), navLinks = $('#navLinks'), toggle = $('#navToggle');
  const links = $$('a', navLinks);
  const sections = links.map(a => $(a.getAttribute('href')));
  const closeMenu = () => { navLinks.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); toggle.setAttribute('aria-label', 'Open menu'); };
  toggle.addEventListener('click', () => {
    const o = navLinks.classList.toggle('open');
    toggle.setAttribute('aria-expanded', o); toggle.setAttribute('aria-label', o ? 'Close menu' : 'Open menu');
  });
  links.forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('click', e => { if (!e.target.closest('.nav')) closeMenu(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

  /* ---------- Scroll-driven bits (one rAF loop) ---------- */
  const bar = $('#progressBar'), toTop = $('#toTop'), heroArt = $('#heroArt'), timeline = $('#timeline');
  let ticking = false, mx = 0, my = 0;
  function onScroll() {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
    navWrap.classList.toggle('scrolled', y > 20);
    toTop.classList.toggle('show', y > 700);

    // scroll-spy
    const mark = y + innerHeight * 0.35; let cur = 0;
    sections.forEach((s, i) => { if (s && s.offsetTop <= mark) cur = i; });
    links.forEach((a, i) => a.classList.toggle('is-active', i === cur));
    // feedback/faq sit between About and Contact; they belong to "About"
    // hero parallax + mouse tilt
    if (!reduceMotion && y < innerHeight) heroArt.style.transform = `translate3d(${mx * 14}px, ${y * 0.12 + my * 10}px, 0)`;
    // timeline progress
    if (timeline) {
      const r = timeline.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (innerHeight * 0.7 - r.top) / r.height));
      timeline.style.setProperty('--p', p.toFixed(3));
    }
    ticking = false;
  }
  const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } };
  addEventListener('scroll', req, { passive: true });
  addEventListener('resize', req);
  $('.hero').addEventListener('mousemove', e => {
    mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; req();
  });
  onScroll();
  toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));

  /* ---------- Dialogs ---------- */
  const lockBody = on => document.body.classList.toggle('lock', on);
  function wireDialog(d) {
    d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-close]')) d.close(); });
    d.addEventListener('close', () => lockBody(false));
  }
  const svcModal = $('#serviceModal'), lb = $('#lightbox');
  [svcModal, lb].forEach(wireDialog);

  let currentService = null;
  function openService(s) {
    currentService = s;
    $('#svcImg').src = 'images/' + s.popupImg; $('#svcImg').alt = s.title;
    $('#svcTitle').textContent = s.popTitle || s.title;
    $('#svcDesc').textContent = s.desc;
    $('#svcList').innerHTML = (s.points || SEND_US).map(t => `<li>${esc(t).replace(/\n/g, '<br>')}</li>`).join('');
    svcModal.showModal(); lockBody(true);
  }
  $('#svcQuote').addEventListener('click', () => { svcModal.close(); goQuote(currentService && currentService.title); });

  let lbIndex = 0;
  function showLb(i) {
    const vis = PROJECTS.filter(p => !p.node.classList.contains('is-hidden'));
    lbIndex = (i + vis.length) % vis.length;
    const p = vis[lbIndex];
    $('#lbImg').src = 'images/' + p.img; $('#lbImg').alt = p.alt; $('#lbImg').style.objectPosition = p.lbPos || p.pos;   // CHANGED: same crop as the card
    $('#lbTitle').textContent = p.cat; $('#lbDesc').textContent = p.desc;
    lb._vis = vis;
  }
  function openLightbox(p) {
    const vis = PROJECTS.filter(x => !x.node.classList.contains('is-hidden'));
    showLb(vis.indexOf(p)); lb.showModal(); lockBody(true);
  }
  $('#lbPrev').addEventListener('click', () => showLb(lbIndex - 1));
  $('#lbNext').addEventListener('click', () => showLb(lbIndex + 1));
  lb.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') showLb(lbIndex - 1);
    if (e.key === 'ArrowRight') showLb(lbIndex + 1);
  });
  // swipe on touch
  let sx = null;
  lb.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => {
    if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) > 50) showLb(lbIndex + (dx < 0 ? 1 : -1));
  });

  /* ---------- "Request a quote" shortcuts ---------- */
  function goQuote(service) {
    if (service) svcSelect.value = service;
    $('#contact').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    setTimeout(() => $('#name').focus({ preventScroll: true }), reduceMotion ? 0 : 700);
  }
  $$('[data-quote]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); goQuote(); }));

  /* ---------- Open / closed badge (Mon–Sat, 8 AM–6 PM, Philippine time) ---------- */
  (function openNow() {
    const badge = $('#openBadge');
    try {
      const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Manila', weekday: 'short', hour: 'numeric', hour12: false }).formatToParts(new Date());
      const wd = parts.find(p => p.type === 'weekday').value;
      const hr = parseInt(parts.find(p => p.type === 'hour').value, 10) % 24;
      const open = wd !== 'Sun' && hr >= 8 && hr < 18;
      badge.textContent = open ? 'Open now' : 'Closed now';
      badge.classList.toggle('closed', !open); badge.hidden = false;
    } catch (_) { /* ignore */ }
  })();

  /* ---------- Quote form ---------- */
  const form = $('#quoteForm'), status = $('#formStatus'), sendBtn = $('#sendBtn');
  const rules = {
    name: v => v.trim().length >= 2 || 'Please enter your name.',
    phone: v => /^(\+?63|0)?9\d{9}$/.test(v.replace(/[\s\-()]/g, '')) || /^\+?\d[\d\s\-()]{6,}$/.test(v) || 'Please enter a valid mobile number.',
    service: v => !!v || 'Please choose a service.',
    details: v => v.trim().length >= 5 || 'Tell us a bit about what you need (size, quantity, deadline).'
  };
  function check(name) {
    const f = form.elements[name], r = rules[name](f.value), ok = r === true;
    f.closest('.field').classList.toggle('invalid', !ok);
    f.setAttribute('aria-invalid', !ok);
    $('#err-' + name).textContent = ok ? '' : r;
    return ok;
  }
  Object.keys(rules).forEach(n => {
    const f = form.elements[n];
    f.addEventListener('blur', () => check(n));
    f.addEventListener('input', () => { if (f.closest('.field').classList.contains('invalid')) check(n); });
  });

  form.addEventListener('submit', async e => {
    e.preventDefault(); status.className = 'form__status'; status.textContent = '';
    const bad = Object.keys(rules).filter(n => !check(n));
    if (bad.length) {
      form.elements[bad[0]].focus();
      form.classList.remove('shake'); void form.offsetWidth; form.classList.add('shake');
      return;
    }
    const data = Object.fromEntries(new FormData(form));
    const body = `Name: ${data.name}\nMobile: ${data.phone}\nService: ${data.service}\n\nDetails and size:\n${data.details}`;
    const mailto = `mailto:${SHOP_EMAIL}?subject=${encodeURIComponent('Quote request: ' + data.service)}&body=${encodeURIComponent(body)}`;
    sendBtn.disabled = true; sendBtn.classList.add('loading');
    try {
      if (FORM_ENDPOINT) {
        const res = await fetch(FORM_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
        if (!res.ok) throw new Error('bad response');
        status.className = 'form__status ok';
        status.textContent = `Thank you, ${data.name.split(' ')[0]}! We got your request and will reply with a quote soon.`;
      } else {
        location.href = mailto;
        status.className = 'form__status ok';
        status.innerHTML = `Thanks, ${esc(data.name.split(' ')[0])}! Your email app should open with your request ready to send. Nothing opened? <button type="button" id="copyReq">Copy the message</button> or call 09102514690.`;
        $('#copyReq').addEventListener('click', async ev => {
          try { await navigator.clipboard.writeText(body); ev.target.textContent = 'Copied ✓'; } catch (_) { ev.target.textContent = 'Copy failed'; }
        });
      }
      form.reset(); $$('.field', form).forEach(f => f.classList.remove('invalid'));
    } catch (err) {
      status.className = 'form__status bad';
      status.innerHTML = `Sorry, that didn’t go through. Please try again or email <a href="${mailto}"><u>${SHOP_EMAIL}</u></a>.`;
    } finally {
      sendBtn.disabled = false; sendBtn.classList.remove('loading');
    }
  });
})();
