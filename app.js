/* DINGHE storefront — catalog, bag, quick view, search, motion */
(() => {
  'use strict';

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const money = (n) => '$' + (Number.isInteger(n) ? n : n.toFixed(2));
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

  /* ------------------------------------------------------------
     Catalog — scraped from the Dinghe 1688 storefront
     ------------------------------------------------------------ */
  const PRODUCTS = [
    {
      id: 'bubble-king-22', name: 'Bubble King 22', cat: 'chains', spec: '22 mm bubble Cuban',
      price: 96, badge: 'Bestseller', featured: true,
      desc: 'The widest bubble link in the vault. Twenty-two millimetres of prong-set cubic zirconia, finished in five layers of rhodium so it stays bright under stage lights.',
      sizes: ['18"', '20"', '22"', '24"'],
    },
    {
      id: 'quad-ice-20', name: 'Quad Ice 20', cat: 'chains', spec: '20 mm four-row Cuban',
      price: 91, badge: 'New', featured: true,
      desc: 'Four rows of brilliant-cut CZ locked into a squared Cuban frame. Heavy enough to sit flat at the collarbone, sharp enough to catch every camera flash.',
      sizes: ['18"', '20"', '22"', '24"'],
    },
    {
      id: 'core-cuban-14', name: 'Core Cuban 14', cat: 'chains', spec: '14 mm diamond-cut Cuban',
      price: 42, badge: '',
      desc: 'Everyday weight, full ice. A diamond-cut edge gives the 14 mm link a faceted finish that throws light from every angle — the piece you never take off.',
      sizes: ['18"', '20"', '22"', '24"'],
    },
    {
      id: 'double-frost-10', name: 'Double Frost 10', cat: 'chains', spec: '10 mm double-row bubble',
      price: 63, badge: '',
      desc: 'Two rows of stones, one clean silhouette. The 10 mm sweet spot — visible across the room, light enough to forget you have it on.',
      sizes: ['18"', '20"', '22"', '24"'],
    },
    {
      id: 't-square-20', name: 'T-Square 20', cat: 'chains', spec: '20 mm T-square link',
      price: 98, badge: 'Limited',
      desc: 'Square stones set flush into a heavyweight T-link frame. Quiet from across the street, loud up close. Our most requested piece from the Guangzhou showroom.',
      sizes: ['18"', '20"', '22"', '24"'],
    },
    {
      id: 'diamond-cut-12', name: 'Diamond Cut 12', cat: 'chains', spec: '12 mm diamond-cut Cuban',
      price: 58.1, badge: '',
      desc: 'A sharper cut of the classic: faceted edges, mirrored finish, tight prong work. Layers cleanly under a 20 mm or holds its own solo.',
      sizes: ['18"', '20"', '22"', '24"'],
    },
    {
      id: 'tennis-classic', name: 'Tennis Classic', cat: 'tennis', spec: '3 mm tennis bracelet',
      price: 19.9, badge: '',
      desc: 'The starter piece. Three millimetres of continuous CZ on a flexible link and a double-lock box clasp. Wear it next to a watch or stack three.',
      sizes: ['7"', '8"', '9"'],
    },
    {
      id: 'tennis-chain-4', name: 'Tennis Chain 4', cat: 'tennis', spec: '4 mm tennis chain',
      price: 20.5, badge: 'Bestseller', featured: true,
      desc: 'A clean line of ice at the collarbone. The 4 mm width disappears under a tee and reads pure white light over black.',
      sizes: ['16"', '18"', '20"', '22"'],
    },
    {
      id: 'starlite-tennis', name: 'Starlite Tennis', cat: 'tennis', spec: '6 mm star tennis',
      price: 28.5, badge: '',
      desc: 'Alternating star settings give the classic tennis a sharper rhythm. A little more rock-and-roll, same clean line.',
      sizes: ['16"', '18"', '20"'],
    },
    {
      id: 'clover-tennis', name: 'Clover Tennis', cat: 'tennis', spec: 'Clover tennis bracelet',
      price: 29.5, badge: '',
      desc: 'Four-leaf links in coloured enamel and CZ — luck, iced. A softer piece that still reads hip-hop when stacked against silver.',
      sizes: ['7"', '8"'],
    },
    {
      id: 'fade-tennis', name: 'Fade Tennis', cat: 'tennis', spec: '3–5 mm gradient tennis',
      price: 55, badge: 'New', featured: true,
      desc: 'Stones graduate from 3 mm to 5 mm along the chain for a subtle, expensive fade. Our stylists’ favourite for layering under a Cuban.',
      sizes: ['16"', '18"', '20"', '22"'],
    },
    {
      id: 'heartline', name: 'Heartline', cat: 'tennis', spec: '3–7 mm heart tennis',
      price: 28, badge: '',
      desc: 'Heart-cut links graduating along the chain — a softer silhouette with full stone coverage. Available in silver and rose.',
      sizes: ['16"', '18"', '20"'],
    },
    {
      id: 'lionhead-xl', name: 'Lionhead XL', cat: 'pendants', spec: 'Hand-set lionhead, XL',
      price: 480, badge: 'Icon', featured: true,
      desc: 'Hand-set mane, emerald eyes, full stone coverage. The pendant that built the house — each one is set at the bench in Panyu, one stone at a time.',
      sizes: ['Pendant only', 'With 20" chain', 'With 24" chain'],
    },
    {
      id: 'dragon', name: 'Dragon', cat: 'pendants', spec: 'Coiled dragon, gold & CZ',
      price: 129, badge: '',
      desc: 'A coiled dragon in gold plate and CZ with emerald accents and a red centre stone. Comes on a matching 20-inch Cuban.',
      sizes: ['Pendant only', 'With 20" chain', 'With 24" chain'],
    },
    {
      id: 'moissanite-icon', name: 'Moissanite Icon', cat: 'pendants', spec: 'Moissanite portrait',
      price: 298, badge: 'Moissanite',
      desc: 'The classic icon silhouette rebuilt in moissanite — more fire than CZ, more presence than anything at this price. Set stone by stone over a plated brass frame.',
      sizes: ['Pendant only', 'With 20" chain', 'With 24" chain'],
    },
    {
      id: 'lionhead-mini', name: 'Lionhead Mini', cat: 'pendants', spec: 'Hand-set lionhead, mini',
      price: 115, badge: '',
      desc: 'The XL silhouette, scaled down. Same hand-set mane, same emerald eyes, sized for a 4 mm chain or a daily fit.',
      sizes: ['Pendant only', 'With 20" chain', 'With 24" chain'],
    },
    {
      id: 'jet-set', name: 'Jet Set', cat: 'pendants', spec: 'Pavé plane on tennis chain',
      price: 20, badge: '',
      desc: 'A pavé plane anchored on a fine tennis chain. Small, sharp and unexpectedly heavy on the neck.',
      sizes: ['18"', '20"', '22"'],
    },
    {
      id: 'portrait', name: 'Portrait', cat: 'pendants', spec: 'Full pavé portrait',
      price: 248, badge: '',
      desc: 'A full pavé portrait with an iced bail, set stone by stone. The most detailed piece in the vault and the one that photographs best.',
      sizes: ['Pendant only', 'With 20" chain', 'With 24" chain'],
    },
  ].map((p) => ({
    ...p,
    img: `assets/products/${p.id}-1.jpg`,
    alt: `assets/products/${p.id}-2.jpg`,
    colors: p.cat === 'chains' ? ['Silver', 'Gold', 'Rose'] : ['Silver', 'Gold'],
    specs: [
      ['Stones', p.id === 'moissanite-icon' ? 'Moissanite' : 'Prong-set CZ'],
      ['Build', p.spec],
      ['Finish', 'Five-layer rhodium / 18k gold'],
      ['Origin', 'Panyu, Guangzhou'],
      ['Care', 'Wipe after wear · store dry'],
    ],
  }));

  const byId = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));
  const finishHex = { Silver: '#d9dde0', Gold: '#c7a15c', Rose: '#d9b3a3' };

  /* ------------------------------------------------------------
     Render product cards
     ------------------------------------------------------------ */
  const cardHTML = (p) => `
    <article class="p-card reveal" data-cat="${p.cat}" data-id="${p.id}">
      <button class="p-media" type="button" data-quick="${p.id}" aria-label="Quick view ${p.name}">
        <img class="p-img" src="${p.img}" alt="${p.name} — ${p.spec}" loading="lazy" decoding="async" />
        <img class="p-img p-alt" src="${p.alt}" alt="" loading="lazy" decoding="async" />
        ${p.badge ? `<span class="badge">${p.badge}</span>` : ''}
        <span class="quick">Quick view</span>
      </button>
      <div class="p-info">
        <div>
          <h3 class="p-name">${p.name}</h3>
          <p class="p-spec">${p.spec}</p>
        </div>
        <span class="p-price">${money(p.price)}</span>
      </div>
      <button class="p-add" type="button" data-add="${p.id}">Add to bag <svg><use href="#i-plus"/></svg></button>
    </article>`;

  $('#icons-rail').innerHTML = PRODUCTS.filter((p) => p.featured).map(cardHTML).join('');
  $('#vault-grid').innerHTML = PRODUCTS.map(cardHTML).join('');

  /* ------------------------------------------------------------
     Split headings + reveal
     ------------------------------------------------------------ */
  function splitHeading(el) {
    const frag = document.createDocumentFragment();
    const walk = (node, target) => {
      node.childNodes.forEach((child) => {
        if (child.nodeType === 3) {
          child.textContent.split(/(\s+)/).forEach((word) => {
            if (!word.trim()) {
              if (word) target.appendChild(document.createTextNode(' '));
              return;
            }
            const w = document.createElement('span');
            w.className = 'w';
            const i = document.createElement('i');
            i.textContent = word;
            w.appendChild(i);
            target.appendChild(w);
          });
        } else if (child.nodeType === 1) {
          const clone = document.createElement(child.tagName.toLowerCase());
          walk(child, clone);
          target.appendChild(clone);
        }
      });
    };
    walk(el, frag);
    el.innerHTML = '';
    el.appendChild(frag);
    el.classList.add('split');
  }
  $$('[data-split]').forEach(splitHeading);

  const io = 'IntersectionObserver' in window
    ? new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 })
    : null;

  const observeReveals = () => {
    $$('.reveal:not(.is-in), .split:not(.is-in)').forEach((el) => {
      if (io) io.observe(el);
      else el.classList.add('is-in');
    });
  };
  observeReveals();

  /* ------------------------------------------------------------
     Header hide/show
     ------------------------------------------------------------ */
  const head = $('[data-head]');
  let lastY = window.scrollY;
  const onScroll = () => {
    const y = window.scrollY;
    if (y > 200 && y > lastY + 4) head.classList.add('is-hidden');
    else if (y < lastY - 4 || y < 120) head.classList.remove('is-hidden');
    lastY = y;
  };
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ------------------------------------------------------------
     Body lock helpers
     ------------------------------------------------------------ */
  const scrim = $('[data-scrim]');
  let locks = 0;
  const lock = () => { locks += 1; document.body.classList.add('is-locked'); };
  const unlock = () => { locks = Math.max(0, locks - 1); if (!locks) document.body.classList.remove('is-locked'); };

  /* ------------------------------------------------------------
     Cart
     ------------------------------------------------------------ */
  const storeKey = 'dinghe_bag_v1';
  let bag = [];
  try { bag = JSON.parse(localStorage.getItem(storeKey)) || []; } catch (e) { bag = []; }

  const cart = $('[data-cart]');
  const cartItems = $('[data-cart-items]');
  const cartEmpty = $('[data-cart-empty]');
  const cartFoot = $('[data-cart-foot]');
  const cartShip = $('[data-cart-ship]');
  const cartTotal = $('[data-cart-total]');

  const saveBag = () => {
    try { localStorage.setItem(storeKey, JSON.stringify(bag)); } catch (e) { /* private mode */ }
    renderBag();
  };
  const count = () => bag.reduce((n, i) => n + i.qty, 0);
  const total = () => bag.reduce((n, i) => n + i.qty * i.price, 0);

  function addToBag(p, finish = p.colors[0], size = p.sizes[0], qty = 1) {
    const key = `${p.id}|${finish}|${size}`;
    const line = bag.find((i) => i.key === key);
    if (line) line.qty += qty;
    else bag.push({ key, id: p.id, name: p.name, price: p.price, img: p.img, finish, size, qty });
    saveBag();
    toast(`${p.name} — added`);
  }

  function renderBag() {
    const n = count();
    $$('[data-cart-count]').forEach((el) => { el.textContent = n; });
    $('.bag-btn').classList.toggle('has-items', n > 0);

    if (!bag.length) {
      cartItems.innerHTML = '';
      cartItems.style.display = 'none';
      cartEmpty.hidden = false;
      cartFoot.hidden = true;
      cartShip.textContent = 'Free worldwide shipping over $75';
      return;
    }
    cartItems.style.display = '';
    cartEmpty.hidden = true;
    cartFoot.hidden = false;

    cartItems.innerHTML = bag.map((i) => `
      <div class="cart-item" data-key="${esc(i.key)}">
        <img src="${i.img}" alt="${i.name}" />
        <div>
          <h3>${i.name}</h3>
          <p>${esc(i.finish)} · ${esc(i.size)}</p>
          <p class="ci-price">${money(i.price)}</p>
        </div>
        <div class="ci-side">
          <div class="qty">
            <button type="button" data-dec="${esc(i.key)}" aria-label="Decrease quantity"><svg><use href="#i-minus"/></svg></button>
            <span>${i.qty}</span>
            <button type="button" data-inc="${esc(i.key)}" aria-label="Increase quantity"><svg><use href="#i-plus"/></svg></button>
          </div>
          <button type="button" class="ci-remove" data-remove="${esc(i.key)}">Remove</button>
        </div>
      </div>`).join('');

    cartTotal.textContent = money(total());
    const left = 75 - total();
    cartShip.innerHTML = left > 0
      ? `You’re <strong>${money(left)}</strong> away from free express shipping`
      : `<strong>Free express shipping unlocked</strong>`;
  }

  function openCart() {
    cart.classList.add('is-open');
    cart.setAttribute('aria-hidden', 'false');
    scrim.hidden = false;
    requestAnimationFrame(() => scrim.classList.add('is-on'));
    lock();
  }
  function closeCart() {
    if (!cart.classList.contains('is-open')) return;
    cart.classList.remove('is-open');
    cart.setAttribute('aria-hidden', 'true');
    scrim.classList.remove('is-on');
    setTimeout(() => { scrim.hidden = true; }, 450);
    unlock();
  }

  $$('[data-cart-open]').forEach((b) => b.addEventListener('click', openCart));
  $$('[data-cart-close]').forEach((b) => b.addEventListener('click', closeCart));
  scrim.addEventListener('click', closeCart);
  $$('[data-cart-shop]').forEach((b) => b.addEventListener('click', () => closeCart()));

  cartItems.addEventListener('click', (e) => {
    const inc = e.target.closest('[data-inc]');
    const dec = e.target.closest('[data-dec]');
    const rem = e.target.closest('[data-remove]');
    if (inc) {
      const line = bag.find((i) => i.key === inc.dataset.inc);
      if (line) { line.qty += 1; saveBag(); }
    } else if (dec) {
      const line = bag.find((i) => i.key === dec.dataset.dec);
      if (line) { line.qty -= 1; if (line.qty <= 0) bag = bag.filter((i) => i !== line); saveBag(); }
    } else if (rem) {
      bag = bag.filter((i) => i.key !== rem.dataset.remove);
      saveBag();
    }
  });

  $('[data-checkout]').addEventListener('click', () => {
    toast('Demo checkout — connect Shopify to take payment');
  });

  /* ------------------------------------------------------------
     Toast
     ------------------------------------------------------------ */
  const toastEl = $('[data-toast]');
  let toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-on'), 2600);
  }

  /* ------------------------------------------------------------
     Quick view
     ------------------------------------------------------------ */
  const modal = $('[data-modal]');
  const m = {
    name: $('[data-modal-name]'), cat: $('[data-modal-cat]'), price: $('[data-modal-price]'),
    desc: $('[data-modal-desc]'), img: $('[data-modal-img]'), alt: $('[data-modal-alt]'),
    swatches: $('[data-modal-swatches]'), sizes: $('[data-modal-sizes]'), specs: $('[data-modal-specs]'),
    addPrice: $('[data-modal-addprice]'), add: $('[data-modal-add]'),
  };
  let current = null;
  let currentFinish = 'Silver';
  let currentSize = '';

  function openModal(id) {
    const p = byId[id];
    if (!p) return;
    current = p;
    currentFinish = p.colors[0];
    currentSize = p.sizes[0];

    m.name.textContent = p.name;
    m.cat.textContent = p.cat === 'chains' ? 'Cuban chain' : p.cat === 'tennis' ? 'Tennis' : 'Pendant';
    m.price.textContent = money(p.price);
    m.desc.textContent = p.desc;
    m.img.src = p.img;
    m.img.alt = `${p.name} — ${p.spec}`;
    m.alt.src = p.alt;
    m.alt.alt = '';
    m.addPrice.textContent = money(p.price);
    m.specs.innerHTML = p.specs.map(([k, v]) => `<li><span>${k}</span><strong>${v}</strong></li>`).join('');

    m.swatches.innerHTML = p.colors.map((c) => `
      <button type="button" class="swatch ${c === currentFinish ? 'is-on' : ''}" data-finish="${c}"
        style="background:${finishHex[c]}" aria-label="${c}" title="${c}"></button>`).join('');
    m.sizes.innerHTML = p.sizes.map((s) => `
      <button type="button" class="size ${s === currentSize ? 'is-on' : ''}" data-size="${s}">${s}</button>`).join('');

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    lock();
  }
  function closeModal() {
    if (!modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    unlock();
  }

  m.swatches.addEventListener('click', (e) => {
    const b = e.target.closest('[data-finish]');
    if (!b) return;
    currentFinish = b.dataset.finish;
    $$('.swatch', m.swatches).forEach((s) => s.classList.toggle('is-on', s === b));
  });
  m.sizes.addEventListener('click', (e) => {
    const b = e.target.closest('[data-size]');
    if (!b) return;
    currentSize = b.dataset.size;
    $$('.size', m.sizes).forEach((s) => s.classList.toggle('is-on', s === b));
  });
  m.add.addEventListener('click', () => {
    if (!current) return;
    addToBag(current, currentFinish, currentSize);
    closeModal();
    openCart();
  });
  $$('[data-modal-close]').forEach((b) => b.addEventListener('click', closeModal));

  /* click delegation: quick view + add */
  document.addEventListener('click', (e) => {
    const quick = e.target.closest('[data-quick]');
    if (quick) { e.preventDefault(); openModal(quick.dataset.quick); return; }
    const add = e.target.closest('[data-add]');
    if (add) {
      const p = byId[add.dataset.add];
      if (p) {
        addToBag(p);
        add.classList.add('is-added');
        setTimeout(() => add.classList.remove('is-added'), 900);
      }
    }
  });

  /* ------------------------------------------------------------
     Search
     ------------------------------------------------------------ */
  const search = $('[data-search]');
  const searchInput = $('[data-search-input]');
  const searchResults = $('[data-search-results]');
  const searchHint = '<p class="search-hint">Try “Cuban”, “tennis” or “lionhead”.</p>';

  function openSearch() {
    search.classList.add('is-open');
    search.setAttribute('aria-hidden', 'false');
    lock();
    setTimeout(() => searchInput.focus(), 250);
  }
  function closeSearch() {
    if (!search.classList.contains('is-open')) return;
    search.classList.remove('is-open');
    search.setAttribute('aria-hidden', 'true');
    unlock();
  }
  function renderSearch(q) {
    const term = q.trim().toLowerCase();
    if (!term) { searchResults.innerHTML = searchHint; return; }
    const hits = PRODUCTS.filter((p) =>
      `${p.name} ${p.spec} ${p.cat}`.toLowerCase().includes(term)).slice(0, 8);
    searchResults.innerHTML = hits.length
      ? hits.map((p) => `<button class="search-item" type="button" data-quick="${p.id}"><span>${p.name}</span><em>${money(p.price)}</em></button>`).join('')
      : '<p class="search-hint">No matches — try “Cuban”, “tennis” or “pendant”.</p>';
  }
  searchInput.addEventListener('input', () => renderSearch(searchInput.value));
  $$('[data-search-open]').forEach((b) => b.addEventListener('click', openSearch));
  $$('[data-search-close]').forEach((b) => b.addEventListener('click', closeSearch));
  searchResults.addEventListener('click', (e) => {
    const item = e.target.closest('[data-quick]');
    if (item) { closeSearch(); openModal(item.dataset.quick); }
  });

  /* ------------------------------------------------------------
     Menu
     ------------------------------------------------------------ */
  const menu = $('[data-menu]');
  function openMenu() {
    menu.classList.add('is-open');
    menu.setAttribute('aria-hidden', 'false');
    lock();
  }
  function closeMenu() {
    if (!menu.classList.contains('is-open')) return;
    menu.classList.remove('is-open');
    menu.setAttribute('aria-hidden', 'true');
    unlock();
  }
  $$('[data-menu-open]').forEach((b) => b.addEventListener('click', openMenu));
  $$('[data-menu-close]').forEach((b) => b.addEventListener('click', closeMenu));
  $$('[data-menu-link]').forEach((a) => a.addEventListener('click', closeMenu));

  /* ------------------------------------------------------------
     Filters + in-page jumps
     ------------------------------------------------------------ */
  const filters = $$('[data-filter]');
  function setFilter(cat) {
    filters.forEach((b) => b.classList.toggle('is-on', b.dataset.filter === cat));
    $$('#vault-grid .p-card').forEach((card) => {
      card.classList.toggle('is-out', cat !== 'all' && card.dataset.cat !== cat);
    });
  }
  filters.forEach((b) => b.addEventListener('click', () => setFilter(b.dataset.filter)));

  $$('[data-jump]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const cat = a.dataset.jump;
      if (cat) setFilter(cat);
      closeMenu();
      const target = $('#vault');
      if (window.__lenis) window.__lenis.scrollTo(target, { offset: -70 });
      else target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  /* ------------------------------------------------------------
     Rail: arrows + drag
     ------------------------------------------------------------ */
  $$('[data-rail]').forEach((rail) => {
    const track = $('[data-rail-track]', rail);
    const prev = $('[data-rail-prev]', document);
    const next = $('[data-rail-next]', document);
    const step = () => {
      const card = track.querySelector('.p-card');
      return (card ? card.getBoundingClientRect().width : 320) + 20;
    };
    if (prev) prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
    if (next) next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));

    let down = false, startX = 0, startLeft = 0, moved = false;
    track.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'touch' || e.button !== 0) return;
      down = true; moved = false; startX = e.clientX; startLeft = track.scrollLeft;
      track.classList.add('is-drag');
      track.setPointerCapture(e.pointerId);
    });
    track.addEventListener('pointermove', (e) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 6) moved = true;
      track.scrollLeft = startLeft - dx;
      if (moved) e.preventDefault();
    });
    const end = () => {
      if (!down) return;
      down = false;
      track.classList.remove('is-drag');
    };
    track.addEventListener('pointerup', end);
    track.addEventListener('pointercancel', end);
    track.addEventListener('pointerleave', end);
    track.addEventListener('click', (e) => {
      if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; }
    }, true);
  });

  /* ------------------------------------------------------------
     Film: ambient autoplay, sound toggle, off-screen pause
     ------------------------------------------------------------ */
  const film = $('[data-film-video]');
  if (film) {
    const frame = film.closest('.film-frame');
    const soundBtn = $('[data-film-sound]');
    const playBtn = $('[data-film-play]');
    const timeEl = $('[data-film-time]');

    const setSound = (on) => {
      film.muted = !on;
      soundBtn.setAttribute('aria-pressed', String(on));
      soundBtn.setAttribute('aria-label', on ? 'Turn sound off' : 'Turn sound on');
    };
    setSound(false);
    soundBtn.addEventListener('click', () => {
      setSound(film.muted);
      if (!film.paused) return;
      film.play().catch(() => {});
    });

    const setPaused = (p) => {
      frame.classList.toggle('is-paused', p);
      playBtn.hidden = !p;
    };
    playBtn.addEventListener('click', () => film.play().catch(() => {}));
    film.addEventListener('click', () => {
      if (film.paused) film.play().catch(() => {});
      else film.pause();
    });
    film.addEventListener('play', () => setPaused(false));
    film.addEventListener('pause', () => setPaused(true));
    film.addEventListener('timeupdate', () => {
      timeEl.textContent = '00:' + String(Math.floor(film.currentTime)).padStart(2, '0');
    });

    if (reduced) {
      film.autoplay = false;
      film.pause();
      setPaused(true);
    } else if ('IntersectionObserver' in window) {
      new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) film.play().catch(() => setPaused(true));
          else film.pause();
        });
      }, { threshold: 0.25 }).observe(frame);
    }
  }

  /* ------------------------------------------------------------
     Newsletter
     ------------------------------------------------------------ */
  const newsForm = $('[data-news-form]');
  newsForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const note = $('[data-news-note]');
    note.textContent = 'You’re on the list — check your inbox for your 20% code.';
    note.style.color = 'var(--gold)';
    newsForm.reset();
    toast('Welcome to the list');
  });

  /* ------------------------------------------------------------
     Escape closes the topmost layer
     ------------------------------------------------------------ */
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (modal.classList.contains('is-open')) closeModal();
    else if (search.classList.contains('is-open')) closeSearch();
    else if (menu.classList.contains('is-open')) closeMenu();
    else if (cart.classList.contains('is-open')) closeCart();
  });

  /* ------------------------------------------------------------
     Motion
     ------------------------------------------------------------ */
  const hasGsap = typeof window.gsap !== 'undefined';
  if (hasGsap && !reduced) {
    gsap.registerPlugin(ScrollTrigger);

    if (typeof Lenis !== 'undefined') {
      const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
      window.__lenis = lenis;
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((time) => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    }

    gsap.fromTo('.hero-media img', { scale: 1.22 }, { scale: 1.08, duration: 2.4, ease: 'power3.out' });
    gsap.from('.hero-shade', { opacity: 0, duration: 1.6, ease: 'power2.out' });
    gsap.from('[data-hero-item]', {
      y: 34, opacity: 0, duration: 1.1, stagger: 0.09, delay: 0.18, ease: 'power3.out',
    });

    gsap.utils.toArray('[data-parallax]').forEach((el) => {
      const amount = parseFloat(el.dataset.parallax) || -0.06;
      gsap.fromTo(el, { yPercent: 0 }, {
        yPercent: amount * 100 * -1, ease: 'none',
        scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
      });
    });

    ScrollTrigger.refresh();
  } else {
    $$('[data-hero-item]').forEach((el) => { el.style.opacity = 1; });
  }

  /* ------------------------------------------------------------
     Init
     ------------------------------------------------------------ */
  renderBag();
  window.addEventListener('load', () => {
    if (hasGsap) ScrollTrigger.refresh();
  });
})();
