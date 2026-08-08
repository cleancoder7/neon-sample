(() => {
  "use strict";

  /* ============================ DATA ============================ */
  const ING = [
    { id:'tomato', cat:'Sauces', name:'San Marzano', price:0, layer:'sauce', color:'var(--tomato-500)' },
    { id:'arrabbiata', cat:'Sauces', name:'Arrabbiata', price:.75, layer:'sauce', color:'var(--tomato-700)' },
    { id:'garliccream', cat:'Sauces', name:'Garlic Cream', price:1, layer:'sauce', color:'var(--cream-200)' },
    { id:'pesto', cat:'Sauces', name:'Pesto Verde', price:1.25, layer:'sauce', color:'var(--basil-400)' },
    { id:'mozzarella', cat:'Cheeses', name:'Fior di latte', price:0, layer:'cheese', color:'var(--cream-050)' },
    { id:'provolone', cat:'Cheeses', name:'Smoked Provola', price:1.25, layer:'cheese', color:'var(--sun-200)' },
    { id:'cashew', cat:'Cheeses', name:'Cashew Fiore', price:1.5, layer:'cheese', color:'var(--peach-100)' },
    { id:'pepperoni', cat:'Meats', name:'Salame Piccante', price:1.75, size:44, css:{ background:'var(--tomato-700)', borderRadius:'50%' } },
    { id:'sausage', cat:'Meats', name:'Sausage', price:2, size:38, css:{ background:'var(--char-700)', borderRadius:'52% 46% 58% 42%' } },
    { id:'prosciutto', cat:'Meats', name:'Prosciutto', price:2.5, size:52, css:{ background:'var(--blossom-400)', borderRadius:'44% 60% 42% 58%' } },
    { id:'bacon', cat:'Meats', name:'Pancetta', price:1.75, size:46, h:16, css:{ background:'repeating-linear-gradient(112deg,var(--tomato-700) 0 5px,var(--peach-200) 5px 9px)', borderRadius:'var(--radius-xs)' } },
    { id:'chicken', cat:'Meats', name:'Grilled Chicken', price:2.25, size:40, h:26, css:{ background:'var(--sun-400)', borderRadius:'46% 54% 40% 60%' } },
    { id:'mushroom', cat:'Veggies', name:'Mushroom', price:1, size:38, css:{ background:'var(--clay-300)', borderRadius:'52% 52% 40% 40%' } },
    { id:'onion', cat:'Veggies', name:'Red Onion', price:.75, size:42, css:{ background:'transparent', border:'4px solid var(--blossom-400)', borderRadius:'50%' } },
    { id:'pepper', cat:'Veggies', name:'Bell Pepper', price:.75, size:44, css:{ background:'transparent', border:'5px solid var(--basil-400)', borderRadius:'50%' } },
    { id:'olive', cat:'Veggies', name:'Taggiasca Olive', price:1, size:26, css:{ background:'var(--char-900)', borderRadius:'50%' } },
    { id:'cherrytom', cat:'Veggies', name:'Cherry Tomato', price:1, size:30, css:{ background:'var(--tomato-300)', borderRadius:'50%' } },
    { id:'artichoke', cat:'Veggies', name:'Artichoke', price:1.25, size:36, css:{ background:'var(--basil-400)', borderRadius:'62% 38% 52% 48%' } },
    { id:'basil', cat:'Extras', name:'Basil', price:.5, size:30, css:{ background:'var(--basil-600)', borderRadius:'0 68% 0 68%' } },
    { id:'flakes', cat:'Extras', name:'Chilli Flakes', price:.25, size:12, css:{ background:'var(--flame-500)', borderRadius:'3px' } },
    { id:'drizzle', cat:'Extras', name:'Oil Drizzle', price:.75, size:58, h:8, css:{ background:'var(--sun-200)', borderRadius:'var(--radius-pill)' } },
  ];
  const SIZES = [
    { id:'S', label:'10 INCH', price:9 },
    { id:'M', label:'12 INCH', price:12 },
    { id:'L', label:'16 INCH', price:15.5 },
  ];
  const CRUSTS = [
    { id:'thin', label:'THIN', price:0 },
    { id:'classic', label:'CLASSIC', price:0 },
    { id:'stuffed', label:'STUFFED', price:2.5 },
  ];
  const PRESETS = [
    { name:'MARGHERITA', desc:'San Marzano, fior di latte, basil, cherry tomato', sauce:'tomato', cheese:'mozzarella', toppings:['cherrytom','cherrytom','cherrytom','basil','basil','basil'] },
    { name:'DIAVOLA', desc:'Arrabbiata, provola, salame piccante, chilli flakes', sauce:'arrabbiata', cheese:'provolone', toppings:['pepperoni','pepperoni','pepperoni','sausage','sausage','flakes','flakes','bacon'] },
    { name:'ORTOLANA', desc:'Pesto, fior di latte, peppers, onion, mushroom, olive', sauce:'pesto', cheese:'mozzarella', toppings:['pepper','onion','mushroom','mushroom','olive','olive','artichoke','basil'] },
  ];
  const CATS = ['Sauces','Cheeses','Meats','Veggies','Extras'];
  const MAX = 12;

  const money = n => (n % 1 === 0 ? '€' + n : '€' + n.toFixed(2));
  const find = id => ING.find(i => i.id === id) || ING[7];
  const $ = id => document.getElementById(id);
  const scrollToSection = id => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY, behavior: 'smooth' });
  };

  /* ============================ STATE ============================ */
  const state = {
    size: 'M', crust: 'classic', sauce: 'tomato', cheese: 'mozzarella',
    placed: [], tab: 'Meats', drag: null,
    form: { name: '', phone: '', mode: 'Delivery' }, order: null,
  };
  let seq = 0;
  const toppingEls = {};

  function sizeObj() { return SIZES.find(s => s.id === state.size); }
  function crustObj() { return CRUSTS.find(c => c.id === state.crust); }
  function pizzaSizeScale() {
    return { S: 0.78, M: 1, L: 1.28 }[state.size] || 1;
  }
  function total() {
    let t = sizeObj().price + crustObj().price + find(state.sauce).price + find(state.cheese).price;
    state.placed.forEach(p => { t += find(p.id).price; });
    return t;
  }
  function prepTime() {
    return 11 + Math.round(state.placed.length * .6) + (state.crust === 'stuffed' ? 4 : 0);
  }
  function summaryLines() {
    const out = [];
    out.push({ label: sizeObj().label.toLowerCase() + ' base', price: money(sizeObj().price) });
    out.push({ label: crustObj().label.toLowerCase() + ' crust', price: crustObj().price ? '+' + money(crustObj().price) : 'included' });
    [find(state.sauce), find(state.cheese)].forEach(i => out.push({ label: i.name, price: i.price ? '+' + money(i.price) : 'included' }));
    const counts = {};
    state.placed.forEach(p => { counts[p.id] = (counts[p.id] || 0) + 1; });
    Object.keys(counts).forEach(id => {
      const i = find(id), n = counts[id];
      out.push({ label: i.name + (n > 1 ? ' ×' + n : ''), price: '+' + money(i.price * n) });
    });
    return out;
  }
  function configLabel() {
    return sizeObj().label.toLowerCase() + ', ' + crustObj().label.toLowerCase() + ' crust, ' + state.placed.length + ' toppings';
  }

  /* ============================ RENDER ============================ */
  function renderPillGroup(containerId, attr, activeValue, onPick) {
    const container = $(containerId);
    container.querySelectorAll('button').forEach(btn => {
      const v = btn.dataset[attr];
      btn.classList.toggle('is-active', v === activeValue);
      btn.onclick = () => onPick(v);
    });
  }

  function renderSizePills() {
    renderPillGroup('size-pills', 'size', state.size, v => {
      state.size = v;
      renderSizePills();
      renderPizza();
      renderSummary();
    });
  }
  function renderCrustPills() {
    renderPillGroup('crust-pills', 'crust', state.crust, v => {
      state.crust = v;
      renderCrustPills();
      renderPizza();
      renderSummary();
    });
  }
  function renderTabPills() {
    renderPillGroup('tab-pills', 'tab', state.tab, v => {
      state.tab = v;
      renderTabPills();
      renderTray();
    });
  }
  function renderModePills() {
    renderPillGroup('mode-pills', 'mode', state.form.mode, v => {
      state.form.mode = v;
      renderModePills();
    });
  }

  function styleIconEl(el, ing) {
    if (ing.layer) {
      el.style.background = ing.color;
      el.style.borderRadius = '50%';
      el.style.border = '';
    } else if (ing.css) {
      Object.assign(el.style, ing.css);
    }
    el.style.height = (ing.h ? Math.max(10, ing.h * .8) : 30) + 'px';
  }

  function renderTray() {
    const grid = $('tray-grid');
    grid.innerHTML = '';
    ING.filter(i => i.cat === state.tab).forEach(i => {
      const active = (i.layer === 'sauce' && state.sauce === i.id) || (i.layer === 'cheese' && state.cheese === i.id);
      const item = document.createElement('div');
      item.className = 'pz-tray-item' + (active ? ' is-active' : '');
      const icon = document.createElement('div');
      icon.className = 'pz-tray-icon';
      styleIconEl(icon, i);
      const info = document.createElement('div');
      info.className = 'pz-tray-info';
      const name = document.createElement('span');
      name.className = 'pz-tray-name';
      name.textContent = i.name;
      const price = document.createElement('span');
      price.className = 'pz-tray-price';
      price.textContent = i.price ? '+' + money(i.price) : 'INCLUDED';
      info.append(name, price);
      item.append(icon, info);
      item.addEventListener('pointerdown', e => startDrag('tray', { id: i.id }, e));
      grid.appendChild(item);
    });
  }

  function applyToppingStyle(el, t, scale) {
    const i = find(t.id);
    const w = (i.size || 40) * scale, h = (i.h || i.size || 40) * scale;
    el.style.position = 'absolute';
    el.style.left = t.x + '%';
    el.style.top = t.y + '%';
    el.style.width = w + 'px';
    el.style.height = h + 'px';
    el.style.transform = 'translate(-50%,-50%) rotate(' + t.rot + 'deg)';
    el.style.background = '';
    el.style.border = '';
    el.style.borderRadius = '';
    if (i.layer) { el.style.background = i.color; el.style.borderRadius = '50%'; }
    else if (i.css) { Object.assign(el.style, i.css); }
  }

  function applyPizzaConfig() {
    const base = $('pizza-canvas');
    if (!base) return;
    base.classList.remove('pz-pizza-base--s', 'pz-pizza-base--m', 'pz-pizza-base--l');
    base.classList.remove('pz-pizza-base--thin', 'pz-pizza-base--classic', 'pz-pizza-base--stuffed');
    base.classList.add('pz-pizza-base--' + state.size.toLowerCase());
    base.classList.add('pz-pizza-base--' + state.crust);
  }

  function renderPizza() {
    applyPizzaConfig();
    $('sauce-layer').style.background = find(state.sauce).color;
    $('cheese-layer').style.background = find(state.cheese).color;
    $('empty-msg').style.display = state.placed.length === 0 ? '' : 'none';

    const container = $('placed-toppings');
    const currentKeys = new Set(state.placed.map(t => t.key));
    Object.keys(toppingEls).forEach(k => {
      if (!currentKeys.has(k)) { toppingEls[k].remove(); delete toppingEls[k]; }
    });
    state.placed.forEach(t => {
      let el = toppingEls[t.key];
      const isNew = !el;
      if (isNew) {
        el = document.createElement('div');
        el.className = 'pz-topping';
        container.appendChild(el);
        toppingEls[t.key] = el;
      }
      applyToppingStyle(el, t, pizzaSizeScale());
      el.title = find(t.id).name;
      el.ondblclick = () => removeTopping(t.key);
      el.onpointerdown = e => { e.stopPropagation(); startDrag('placed', { id: t.id, key: t.key }, e); };
      if (isNew) {
        el.classList.add('is-fresh');
        setTimeout(() => el.classList.remove('is-fresh'), 420);
      }
    });

    const slotLabel = $('slot-label');
    slotLabel.textContent = state.placed.length + '/' + MAX;
    const fill = $('slot-fill');
    fill.style.width = Math.min(100, (state.placed.length / MAX) * 100) + '%';
    fill.style.background = state.placed.length >= MAX ? 'var(--accent-primary-hover)' : 'var(--accent-primary)';
  }

  function renderSummary() {
    const linesEl = $('summary-lines');
    linesEl.innerHTML = '';
    summaryLines().forEach(l => linesEl.appendChild(buildSummaryLine(l)));
    $('total-label').textContent = money(total());
    $('prep-time').textContent = prepTime();
    renderTray();
  }

  function buildSummaryLine(l) {
    const row = document.createElement('div');
    row.className = 'pz-summary-line';
    const a = document.createElement('span'); a.textContent = l.label;
    const b = document.createElement('span'); b.textContent = l.price;
    row.append(a, b);
    return row;
  }

  function presetThumbSpot(idx, n) {
    const a = (idx * 1.37 + n * 1.91) % (Math.PI * 2);
    const r = 14 + (n % 4) * 7 + (idx % 2) * 4;
    return { x: 50 + Math.cos(a) * r, y: 50 + Math.sin(a) * r, rot: Math.round((n * 53 + idx * 29) % 360) };
  }

  function buildPresetThumb(p, idx) {
    const thumb = document.createElement('div');
    thumb.className = 'pz-preset-img';
    thumb.setAttribute('aria-hidden', 'true');

    const sauce = document.createElement('div');
    sauce.className = 'pz-sauce-layer';
    sauce.style.background = find(p.sauce).color;

    const cheese = document.createElement('div');
    cheese.className = 'pz-cheese-layer';
    cheese.style.background = find(p.cheese).color;

    thumb.append(sauce, cheese);

    p.toppings.forEach((id, n) => {
      const el = document.createElement('div');
      el.className = 'pz-topping';
      applyToppingStyle(el, { id, ...presetThumbSpot(idx, n) }, 0.36);
      thumb.appendChild(el);
    });

    return thumb;
  }

  function presetPrice(p) {
    let t = SIZES[1].price + find(p.sauce).price + find(p.cheese).price;
    p.toppings.forEach(id => { t += find(id).price; });
    return t;
  }

  function renderPresets() {
    const list = $('preset-list');
    list.innerHTML = '';
    PRESETS.forEach((p, idx) => {
      const card = document.createElement('div');
      card.className = 'pz-card pz-card--white pz-card--radius-lg pz-card--pad-md pz-card--elev-sm pz-card--hover-lift pz-preset-card';
      const wrap = document.createElement('div');
      wrap.setAttribute('data-reveal', '');
      wrap.appendChild(card);

      const thumb = buildPresetThumb(p, idx);

      const info = document.createElement('div');
      info.className = 'pz-preset-info';
      const h3 = document.createElement('h3'); h3.textContent = p.name;
      const desc = document.createElement('div'); desc.className = 'pz-preset-desc'; desc.textContent = p.desc;
      const price = document.createElement('span'); price.className = 'pz-preset-price'; price.textContent = 'from ' + money(presetPrice(p));
      info.append(h3, desc, price);

      const btn = document.createElement('button');
      btn.className = 'pz-btn pz-btn--secondary pz-btn--sm';
      btn.textContent = 'LOAD IT';
      const load = () => loadPreset(idx);
      btn.addEventListener('click', e => { e.stopPropagation(); load(); });

      card.append(thumb, info, btn);
      card.addEventListener('click', load);
      list.appendChild(wrap);
    });
    // Newly-created [data-reveal] nodes are picked up by initReveal()'s
    // observeReveals() sweep, which runs after this on init — `io` doesn't
    // exist yet here since renderPresets() runs first.
  }

  function loadPreset(idx) {
    const p = PRESETS[idx];
    seq += 1;
    state.placed = p.toppings.map((id, n) => ({
      key: 'p' + seq + '_' + n, id,
      ...randomSpot(), rot: Math.round(Math.random() * 360), born: Date.now(),
    }));
    state.sauce = p.sauce;
    state.cheese = p.cheese;
    renderPizza();
    renderSummary();
    scrollToSection('builder');
  }

  /* ============================ PLACEMENT ============================ */
  function randomSpot() {
    const a = Math.random() * Math.PI * 2, r = Math.sqrt(Math.random()) * 36;
    return { x: 50 + Math.cos(a) * r, y: 50 + Math.sin(a) * r };
  }
  function addTopping(ing, spot) {
    if (ing.layer) {
      state[ing.layer] = ing.id;
      renderPizza();
      renderSummary();
      return;
    }
    if (state.placed.length >= MAX) { rejectAnim(); return; }
    const p = spot || randomSpot();
    seq += 1;
    state.placed.push({ key: 't' + seq, id: ing.id, x: p.x, y: p.y, rot: Math.round(Math.random() * 360), born: Date.now() });
    renderPizza();
    renderSummary();
  }
  function removeTopping(key) {
    state.placed = state.placed.filter(t => t.key !== key);
    renderPizza();
    renderSummary();
  }
  function rejectAnim() {
    const base = $('pizza-canvas');
    base.classList.remove('is-rejecting');
    void base.offsetWidth; // restart animation
    base.classList.add('is-rejecting');
    setTimeout(() => base.classList.remove('is-rejecting'), 440);
  }

  function hitTest(cx, cy) {
    const el = $('pizza-canvas');
    const r = el.getBoundingClientRect();
    const px = ((cx - r.left) / r.width) * 100, py = ((cy - r.top) / r.height) * 100;
    const dx = px - 50, dy = py - 50, dist = Math.hypot(dx, dy);
    if (dist > 44) return null;
    if (dist > 38) { const k = 38 / dist; return { x: 50 + dx * k, y: 50 + dy * k }; }
    return { x: px, y: py };
  }

  /* ============================ DRAG ============================ */
  const ghost = () => $('drag-ghost');
  function startDrag(mode, payload, e) {
    e.preventDefault();
    const ing = find(payload.id);
    const drag = { mode, key: payload.key, id: payload.id, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, moved: false, size: (ing.size || 46) };
    state.drag = drag;
    showGhost(drag, ing);

    const move = ev => {
      drag.x = ev.clientX; drag.y = ev.clientY;
      if (!drag.moved && Math.hypot(ev.clientX - drag.x0, ev.clientY - drag.y0) > 6) drag.moved = true;
      updateGhost(drag);
    };
    const up = ev => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      hideGhost();
      state.drag = null;
      const spot = hitTest(ev.clientX, ev.clientY);
      if (!drag.moved) {
        if (drag.mode === 'tray') addTopping(find(drag.id));
        return;
      }
      if (drag.mode === 'tray') {
        if (spot) addTopping(find(drag.id), spot);
        else rejectAnim();
      } else if (spot) {
        const t = state.placed.find(x => x.key === drag.key);
        if (t) { t.x = spot.x; t.y = spot.y; }
        renderPizza();
      } else {
        removeTopping(drag.key);
      }
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  }
  function showGhost(drag, ing) {
    const g = ghost();
    g.hidden = false;
    g.style.width = (drag.size * 1.15) + 'px';
    g.style.height = ((ing.h || drag.size) * 1.15) + 'px';
    g.style.background = ''; g.style.border = ''; g.style.borderRadius = '';
    if (ing.layer) { g.style.background = ing.color; g.style.borderRadius = '50%'; }
    else if (ing.css) { Object.assign(g.style, ing.css); }
    updateGhost(drag);
  }
  function updateGhost(drag) {
    const g = ghost();
    g.style.left = drag.x + 'px';
    g.style.top = drag.y + 'px';
    g.style.transform = 'translate(-50%,-50%) scale(1.22)';
  }
  function hideGhost() { ghost().hidden = true; }

  /* ============================ REVIEW / SUCCESS ============================ */
  function openReview() {
    $('config-label').textContent = configLabel();
    const linesEl = $('review-lines');
    linesEl.innerHTML = '';
    summaryLines().forEach(l => linesEl.appendChild(buildSummaryLine(l)));
    $('review-total').textContent = money(total());
    $('review-prep').textContent = prepTime();

    const snap = $('review-snapshot');
    snap.innerHTML = '';
    snap.classList.remove('pz-pizza-base--s', 'pz-pizza-base--m', 'pz-pizza-base--l');
    snap.classList.remove('pz-pizza-base--thin', 'pz-pizza-base--classic', 'pz-pizza-base--stuffed');
    snap.classList.add('pz-pizza-base--' + state.size.toLowerCase(), 'pz-pizza-base--' + state.crust);
    const sauce = document.createElement('div'); sauce.className = 'pz-sauce-layer'; sauce.style.background = find(state.sauce).color;
    const cheese = document.createElement('div'); cheese.className = 'pz-cheese-layer'; cheese.style.background = find(state.cheese).color;
    snap.append(sauce, cheese);
    state.placed.forEach(t => {
      const el = document.createElement('div');
      el.className = 'pz-topping';
      applyToppingStyle(el, t, pizzaSizeScale() * 0.57);
      snap.appendChild(el);
    });

    $('form-name').value = state.form.name;
    $('form-phone').value = state.form.phone;
    renderModePills();
    $('review-modal').hidden = false;
  }
  function closeReview() { $('review-modal').hidden = true; }

  function placeOrder() {
    state.form.name = $('form-name').value;
    state.form.phone = $('form-phone').value;
    const prep = prepTime();
    const order = {
      num: 'PZ-' + (1000 + Math.floor(Math.random() * 8999)),
      name: state.form.name.trim() || 'and see you soon',
      mode: state.form.mode,
      eta: prep,
    };
    state.order = order;
    $('order-number').textContent = order.num;
    $('order-config').textContent = configLabel();
    $('order-total').textContent = money(total());
    $('order-message').textContent = 'Grazie ' + order.name + '. ' +
      (order.mode === 'Delivery' ? 'Delivery in about ' + (order.eta + 12) + ' minutes.' : 'Ready for pickup in about ' + order.eta + ' minutes.');
    closeReview();
    $('success-modal').hidden = false;
  }
  function startNew() {
    state.placed = [];
    state.order = null;
    state.form = { name: '', phone: '', mode: 'Delivery' };
    $('success-modal').hidden = true;
    renderPizza();
    renderSummary();
  }

  /* ============================ CURSOR ============================ */
  function initCursor() {
    if (window.matchMedia('(hover:none), (pointer:coarse)').matches) return;
    const ring = $('cursor-ring'), dot = $('cursor-dot');
    let mx = window.innerWidth / 2, my = window.innerHeight / 2;
    let rx = mx, ry = my, sc = 1, target = 1;
    window.addEventListener('pointermove', e => {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = 'translate3d(' + mx + 'px,' + my + 'px,0) translate(-50%,-50%)';
    }, { passive: true });
    window.addEventListener('pointerover', e => {
      const t = e.target && e.target.closest ? e.target.closest('button,a,input,[data-cursor]') : null;
      target = t ? 1.85 : 1;
      ring.style.borderColor = t ? 'var(--blossom-500)' : 'var(--tomato-500)';
      ring.style.background = t ? 'rgba(242,103,155,.14)' : 'transparent';
    }, { passive: true });
    const loop = () => {
      rx += (mx - rx) * .17; ry += (my - ry) * .17; sc += (target - sc) * .14;
      ring.style.transform = 'translate3d(' + rx + 'px,' + ry + 'px,0) translate(-50%,-50%) scale(' + sc.toFixed(3) + ')';
      requestAnimationFrame(loop);
    };
    loop();
  }

  /* ============================ SCROLL REVEAL ============================ */
  let io;
  const seenReveal = new WeakSet();
  function observeReveals() {
    document.querySelectorAll('[data-reveal], [data-reveal-rise]').forEach((el, i) => {
      if (seenReveal.has(el)) return;
      seenReveal.add(el);
      el.style.transitionDelay = (Math.min(i, 6) * 55) + 'ms';
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.94) { el.classList.add('is-in'); return; }
      io.observe(el);
    });
  }
  function initReveal() {
    io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { threshold: .1, rootMargin: '0px 0px -6% 0px' });
    observeReveals();
    setTimeout(observeReveals, 400);
  }

  /* ============================ HEADER THEME ============================ */
  function updateHeaderTheme() {
    const header = document.querySelector('.pz-header');
    if (!header) return;
    const probeY = 48;
    let onDark = false;
    document.querySelectorAll('[data-header-dark]').forEach(el => {
      const r = el.getBoundingClientRect();
      if (r.top <= probeY && r.bottom >= probeY) onDark = true;
    });
    header.classList.toggle('is-on-dark', onDark);
  }

  /* ============================ PARALLAX ============================ */
  let rafPending = false;
  const lift = (sy, r) => Math.min(sy * r, 150);
  function onScroll() {
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(() => {
      rafPending = false;
      const sy = window.scrollY;
      document.querySelectorAll('.pz-parallax').forEach(el => {
        const rate = parseFloat(el.dataset.rate) || 0;
        const offset = parseFloat(el.dataset.offset) || 0;
        el.style.transform = 'translate3d(0px,' + (-(sy - offset) * rate) + 'px,0px)';
      });
      const heroImg = $('hero-pizza-img');
      if (heroImg) heroImg.style.transform = 'translate3d(0px,' + (-lift(sy, .06)) + 'px,0px) rotate(' + (sy * .03) + 'deg)';
      const ingA = $('ing-a'), ingB = $('ing-b'), ingC = $('ing-c'), ingD = $('ing-d');
      if (ingA) ingA.style.transform = 'translate3d(0px,' + (-lift(sy, .42)) + 'px,0px) rotate(' + (-sy * .08) + 'deg)';
      if (ingB) ingB.style.transform = 'translate3d(0px,' + (-lift(sy, .3)) + 'px,0px) rotate(' + (18 + sy * .06) + 'deg)';
      if (ingC) ingC.style.transform = 'translate3d(0px,' + (-lift(sy, .2)) + 'px,0px)';
      if (ingD) ingD.style.transform = 'translate3d(0px,' + (-lift(sy, .55)) + 'px,0px)';
      updateHeaderTheme();
    });
  }

  /* ============================ INIT ============================ */
  function init() {
    renderSizePills();
    renderCrustPills();
    renderTabPills();
    renderModePills();
    renderTray();
    renderPizza();
    renderSummary();
    renderPresets();

    $('clear-pizza-btn').addEventListener('click', () => { state.placed = []; renderPizza(); renderSummary(); });
    $('review-btn').addEventListener('click', openReview);
    $('edit-btn').addEventListener('click', closeReview);
    $('place-order-btn').addEventListener('click', placeOrder);
    $('start-new-btn').addEventListener('click', startNew);

    document.querySelectorAll('[data-scroll]').forEach(btn => {
      btn.addEventListener('click', () => scrollToSection(btn.dataset.scroll));
    });

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('scroll', observeReveals, { passive: true });

    initCursor();
    initReveal();
    onScroll();
    updateHeaderTheme();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
