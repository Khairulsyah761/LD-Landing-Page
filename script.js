(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const photoUrl = id => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=85`;
  const productPhotos = {
    'Tomat ceri manis':'photo-1597362925123-77861d3fbac7','Bayam organik':'photo-1576045057995-568f588f82fb','Nanas madu':'photo-1550258987-190a2d41a8ba',
    'Beras rojolele':'photo-1586201375761-83865001e31c','Pisang cavendish':'photo-1571771894821-ce9b6c11b08e','Kentang Dieng':'photo-1518977676601-b53f82aba655',
    'Mangga harum manis':'photo-1553279768-865429fa0078','Alpukat mentega':'photo-1523049673857-eb18f1d7b578','Stroberi Lembang':'photo-1464965911861-746a04b4bca6',
    'Ubi cilembu':'photo-1673533537845-7f7498faf85f','Singkong segar':'photo-1757281096972-10fd02b0f5ea','Wortel segar':'photo-1662318183942-a51f691538ba',
    'Timun hijau':'photo-1667295643507-b6dd4ed58dda','Cabai merah keriting':'photo-1571679899098-ad376d4527db','Bawang merah':'photo-1685399246790-917f3b59934e',
    'Bawang putih lokal':'photo-1685130055879-c4e72e7281c9','Jahe segar':'photo-1749478072086-89e87b65f8d0','Kunyit segar':'photo-1666818398897-381dd5eb9139','Serai segar':'photo-1550937238-e1862e3cdd77'
  };
  const money = amount => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(amount);
  const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };
  const write = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; } };
  const extraProducts = [
    ['Mangga harum manis','buah','INDRAMAYU, JAWA BARAT','Pak Rudi · Tani Makmur',32000,'/ kg','MANIS POHON'],
    ['Alpukat mentega','buah','GARUT, JAWA BARAT','Bu Nia · Kebun Cikajang',28000,'/ kg','PILIHAN KEBUN'],
    ['Stroberi Lembang','buah','LEMBANG, JAWA BARAT','Kelompok Tani Lestari',25000,'/ 250 gr','PETIK HARI INI'],
    ['Ubi cilembu','umbi','SUMEDANG, JAWA BARAT','Pak Asep · Tani Cilembu',18000,'/ kg','MANIS ALAMI'],
    ['Singkong segar','umbi','KULON PROGO, YOGYAKARTA','Bu Tatik · Tani Menoreh',9000,'/ kg','PANEN BARU'],
    ['Wortel segar','sayur','DIENG, JAWA TENGAH','Pak Tono · Tani Arga',14000,'/ kg','DATARAN TINGGI'],
    ['Timun hijau','sayur','BOGOR, JAWA BARAT','Pak Dadan · Kebun Rancamaya',10000,'/ kg','SEGAR KEBUN'],
    ['Cabai merah keriting','bumbu','MAGELANG, JAWA TENGAH','Bu Sari · Tani Ngudi Rejeki',38000,'/ kg','PEDAS SEGAR'],
    ['Bawang merah','bumbu','BREBES, JAWA TENGAH','Pak Joko · Tani Brebes',32000,'/ kg','BUMBU DAPUR'],
    ['Bawang putih lokal','bumbu','TEMANGGUNG, JAWA TENGAH','Bu Rini · Kebun Sejahtera',36000,'/ kg','LOKAL'],
    ['Jahe segar','rempah','TASIKMALAYA, JAWA BARAT','Pak Dedi · Tani Sukamaju',24000,'/ kg','AROMATIK'],
    ['Kunyit segar','rempah','KUNINGAN, JAWA BARAT','Bu Wati · Tani Lestari',16000,'/ kg','HASIL KEBUN'],
    ['Serai segar','rempah','CIBINONG, JAWA BARAT','Kelompok Tani Mekar',8000,'/ ikat','HARUM SEGAR']
  ];
  const productGrid = $('.product-grid');
  extraProducts.forEach(([name, category, origin, farmer, price, unit, tag]) => {
    if ($$('.product-info h3', productGrid).some(title => title.textContent.trim() === name)) return;
    const card = document.createElement('article'); card.className = 'product-card'; card.dataset.category = category;
    const alt = `${name} segar dari petani lokal`;
    card.innerHTML = `<div class="product-image"><img src="${photoUrl(productPhotos[name])}" alt="${alt}" loading="lazy"><span class="product-tag">${tag}</span><button class="favorite-toggle" type="button" aria-label="Simpan ${name} ke favorit" aria-pressed="false">♡</button><button class="quick-add" type="button" aria-label="Lihat ${name}">↗</button></div><div class="product-info"><div><p class="origin">${origin}</p><h3>${name}</h3><span class="farmer">oleh ${farmer}</span></div><div class="price">${money(price)}<small>${unit}</small></div></div><div class="product-bottom"><span>✳ <b>4.9</b> <small>(18)</small></span><button class="add-cart" data-price="${price}">Tambah <span>＋</span></button></div>`;
    productGrid.append(card);
  });
  const cards = $$('.product-card');
  cards.forEach(card => {
    const name = $('.product-info h3', card).textContent.trim();
    const image = $('img', card);
    image.src = photoUrl(productPhotos[name]);
    image.alt = `${name}, hasil panen petani lokal`;
    image.loading = 'lazy';
    image.addEventListener('error', () => {
      if (image.dataset.imageFallback) return;
      image.dataset.imageFallback = 'true';
      const icon = ({ buah:'🍊', sayur:'🥬', umbi:'🥔', bumbu:'🌶️', rempah:'🌿', sembako:'🌾' })[card.dataset.category] || '🌱';
      const artwork = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 620"><defs><linearGradient id="bg" x2="0" y2="1"><stop stop-color="#f1e8d8"/><stop offset="1" stop-color="#dce5ce"/></linearGradient></defs><rect width="900" height="620" fill="url(#bg)"/><circle cx="450" cy="280" r="148" fill="#fffaf0" opacity=".7"/><text x="450" y="322" text-anchor="middle" font-size="104">${icon}</text><text x="450" y="510" text-anchor="middle" fill="#55402c" font-family="sans-serif" font-size="34" font-weight="700">${name}</text></svg>`;
      image.src = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(artwork)}`;
    }, { once: true });
  });
  $('.hero-photo img').src = photoUrl('photo-1542838132-92c53300491e');
  $('.manifesto-art img').src = photoUrl('photo-1500382017468-9049fed747ef');
  const farmerPortraits = ['photo-1500648767791-00dcc994a43e','photo-1534528741775-53994a69daeb','photo-1506794778202-cad84cf45f1d'];
  $$('.avatar-stack img').forEach((image,index) => { image.src = photoUrl(farmerPortraits[index]); image.alt = 'Petani mitra Tani Lokal'; });
  cards.forEach(card => {
    const title = $('.product-info h3', card).textContent.trim();
    if (title === 'Tomat ceri manis') card.dataset.category = 'bumbu';
    if (title === 'Kentang Dieng') card.dataset.category = 'umbi';
  });
  $('[data-filter="all"] span').textContent = cards.length;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  if (finePointer.matches && !reducedMotion.matches) {
    const root = document.documentElement;
    window.addEventListener('pointermove', event => {
      root.style.setProperty('--cursor-x', `${event.clientX}px`);
      root.style.setProperty('--cursor-y', `${event.clientY}px`);
    }, { passive: true });
    const heroVisual = $('.hero-visual');
    heroVisual?.addEventListener('pointermove', event => {
      const bounds = heroVisual.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width;
      const y = (event.clientY - bounds.top) / bounds.height;
      heroVisual.style.setProperty('--spot-x', `${x * 100}%`);
      heroVisual.style.setProperty('--spot-y', `${y * 100}%`);
      heroVisual.style.setProperty('--tilt-x', `${(x - .5) * 2.6}deg`);
      heroVisual.style.setProperty('--tilt-y', `${(.5 - y) * 2.2}deg`);
    });
    heroVisual?.addEventListener('pointerleave', () => {
      heroVisual.style.setProperty('--tilt-x', '0deg'); heroVisual.style.setProperty('--tilt-y', '0deg');
    });
    cards.forEach(card => {
      card.addEventListener('pointermove', event => {
        const bounds = card.getBoundingClientRect();
        const imageBounds = $('.product-image', card).getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width;
        const y = (event.clientY - bounds.top) / bounds.height;
        const spotX = ((event.clientX - imageBounds.left) / imageBounds.width) * 100;
        const spotY = ((event.clientY - imageBounds.top) / imageBounds.height) * 100;
        card.style.setProperty('--tilt-x', `${(x - .5) * 2.2}deg`);
        card.style.setProperty('--tilt-y', `${(.5 - y) * 1.8}deg`);
        card.style.setProperty('--spot-x', `${Math.max(0, Math.min(100, spotX))}%`);
        card.style.setProperty('--spot-y', `${Math.max(0, Math.min(100, spotY))}%`);
      });
      card.addEventListener('pointerleave', () => {
        card.style.setProperty('--tilt-x', '0deg'); card.style.setProperty('--tilt-y', '0deg');
      });
    });
  }
  let toastTimer;
  const toast = message => { const node = $('.toast'); node.textContent = message; node.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => node.classList.remove('show'), 2800); };

  // Left navigation drawer: toggle, scrim, section links, outside click and Escape.
  const menuButton = $('.menu-toggle'), sidebar = $('#site-sidebar'), scrim = $('.sidebar-scrim');
  const setMenu = open => {
    sidebar.classList.toggle('open', open); scrim.classList.toggle('show', open); document.body.classList.toggle('menu-open', open);
    sidebar.setAttribute('aria-hidden', String(!open)); menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
    if (open) $('.sidebar-close').focus(); else menuButton.focus({ preventScroll: true });
  };
  menuButton.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
  $('.sidebar-close').addEventListener('click', () => setMenu(false));
  scrim.addEventListener('click', () => setMenu(false));
  $$('.sidebar-link').forEach(link => link.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') setMenu(false); });
  $('#year').textContent = new Date().getFullYear();

  // Repeat the ticker enough times to cover the viewport, then tune duration to a readable pace.
  const ticker = $('.ticker-track');
  if (ticker) {
    const seed = $('.ticker-group', ticker).cloneNode(true);
    const fillTicker = () => {
      ticker.replaceChildren();
      const first = seed.cloneNode(true);
      ticker.append(first);
      const targetWidth = window.innerWidth + 8;
      while (first.getBoundingClientRect().width < targetWidth) {
        [...seed.children].forEach(item => first.append(item.cloneNode(true)));
      }
      const second = first.cloneNode(true); second.setAttribute('aria-hidden', 'true'); ticker.append(second);
      ticker.style.animationDuration = `${first.getBoundingClientRect().width / 26}s`;
    };
    fillTicker();
    let tickerResizeTimer;
    window.addEventListener('resize', () => { clearTimeout(tickerResizeTimer); tickerResizeTimer = setTimeout(fillTicker, 160); }, { passive: true });
  }

  // Favorites stay on this device and can be combined with category and text search.
  let favorites = read('tani-lokal-favorites-v1', []);
  let activeFilter = 'all';
  const search = $('#product-search');
  const applyCatalog = () => {
    const query = search.value.trim().toLocaleLowerCase('id'); let shown = 0;
    cards.forEach(card => {
      const name = $('.product-info h3', card).textContent;
      const searchable = card.textContent.toLocaleLowerCase('id');
      const matchesCategory = activeFilter === 'all' || (activeFilter === 'favorites' ? favorites.includes(name) : card.dataset.category === activeFilter);
      const visible = matchesCategory && searchable.includes(query);
      card.classList.toggle('filtered-out', !visible); if (visible) shown++;
    });
    $('#cart-status').textContent = `${shown} produk ditemukan`;
    $('.empty-results').hidden = shown !== 0;
  };
  $$('.category').forEach(button => button.addEventListener('click', () => {
    activeFilter = button.dataset.filter;
    $$('.category').forEach(item => { item.classList.toggle('active', item === button); item.setAttribute('aria-pressed', String(item === button)); });
    applyCatalog();
  }));
  search.addEventListener('input', applyCatalog);
  $('#product-sort').addEventListener('change', event => {
    const mode = event.target.value;
    const sorted = [...cards].sort((a, b) => {
      const aName = $('.product-info h3', a).textContent.trim(), bName = $('.product-info h3', b).textContent.trim();
      const aPrice = Number($('.add-cart', a).dataset.price), bPrice = Number($('.add-cart', b).dataset.price);
      if (mode === 'price-low') return aPrice - bPrice;
      if (mode === 'price-high') return bPrice - aPrice;
      if (mode === 'name') return aName.localeCompare(bName, 'id');
      return cards.indexOf(a) - cards.indexOf(b);
    });
    sorted.forEach(card => $('.product-grid').append(card)); applyCatalog();
  });
  $('.reset-catalog')?.addEventListener('click', () => { search.value = ''; $('#product-sort').value = 'featured'; activeFilter = 'all'; $$('.category').forEach(button => { button.classList.toggle('active', button.dataset.filter === 'all'); button.setAttribute('aria-pressed', String(button.dataset.filter === 'all')); }); cards.forEach(card => $('.product-grid').append(card)); applyCatalog(); });
  $$('.favorite-toggle').forEach(button => {
    const card = button.closest('.product-card'), name = $('.product-info h3', card).textContent.trim();
    const sync = () => { const on = favorites.includes(name); button.classList.toggle('is-favorite', on); button.setAttribute('aria-pressed', String(on)); button.textContent = on ? '♥' : '♡'; };
    sync(); button.addEventListener('click', () => { favorites = favorites.includes(name) ? favorites.filter(item => item !== name) : [...favorites, name]; write('tani-lokal-favorites-v1', favorites); sync(); applyCatalog(); toast(favorites.includes(name) ? `${name} disimpan ke favorit` : `${name} dihapus dari favorit`); });
  });
  applyCatalog();

  // Product detail dialog.
  let selectedProduct = null;
  const productDialog = $('#product-dialog');
  let productDialogTrigger = null;
  $$('.quick-add').forEach(button => button.addEventListener('click', () => {
    const card = button.closest('.product-card');
    productDialogTrigger = button;
    selectedProduct = { name: $('.product-info h3', card).textContent.trim(), price: Number($('.add-cart', card).dataset.price), image: $('img', card).src, alt: $('img', card).alt, origin: $('.origin', card).textContent.trim(), farmer: $('.farmer', card).textContent.trim(), unit: $('.price small', card).textContent.trim() };
    $('.dialog-image', productDialog).src = selectedProduct.image; $('.dialog-image', productDialog).alt = selectedProduct.alt;
    $('.dialog-content .origin', productDialog).textContent = selectedProduct.origin;
    $('.dialog-content h2', productDialog).textContent = selectedProduct.name;
    $('.dialog-farmer', productDialog).textContent = selectedProduct.farmer;
    $('.dialog-description', productDialog).textContent = `Dipanen di ${selectedProduct.origin.toLocaleLowerCase('id')}, lalu dikirim langsung dari petani. Satuan ${selectedProduct.unit.replace('/', '').trim()}.`;
    $('.dialog-price', productDialog).textContent = `${money(selectedProduct.price)} ${selectedProduct.unit}`;
    productDialog.showModal();
  }));
  $('.product-dialog .dialog-close').addEventListener('click', event => {
    event.preventDefault(); event.stopImmediatePropagation();
    if (productDialog.open) productDialog.close('dismiss');
  });
  productDialog.addEventListener('click', event => {
    if (event.target === productDialog) productDialog.close('backdrop');
  });
  productDialog.addEventListener('close', () => {
    selectedProduct = null;
    if (productDialogTrigger?.isConnected) productDialogTrigger.focus({ preventScroll: true });
    productDialogTrigger = null;
  });

  // Cart persists across refreshes, with quantity, remove, subtotal and checkout steps.
  const cartDialog = $('#cart-dialog'), paymentDialog = $('#payment-dialog'), checkoutDialog = $('#checkout-dialog');
  const checkoutForm = $('#checkout-form');
  let cart = read('tani-lokal-cart-v1', {}), checkoutData = null;
  let activeOrderId = null;
  const persistCart = () => write('tani-lokal-cart-v1', cart);
  const cartCount = () => Object.values(cart).reduce((sum, item) => sum + Math.max(0, Number(item.quantity) || 0), 0);
  const subtotal = () => Object.values(cart).reduce((sum, item) => sum + (Number(item.price) || 0) * (Number(item.quantity) || 0), 0);
  const renderCart = () => {
    const list = $('.cart-items', cartDialog); list.replaceChildren();
    Object.entries(cart).forEach(([name, item]) => {
      if (!item.quantity) return;
      const row = document.createElement('article'); row.className = 'cart-item';
      const image = document.createElement('img'); image.src = photoUrl(productPhotos[name]); image.alt = `${name}, hasil panen petani lokal`;
      const details = document.createElement('div'); details.className = 'cart-item-info';
      const title = document.createElement('b'); title.textContent = name;
      const price = document.createElement('small'); price.textContent = `${money(item.price)} / item`;
      const controls = document.createElement('div'); controls.className = 'quantity-controls';
      const minus = document.createElement('button'); minus.type = 'button'; minus.textContent = '−'; minus.setAttribute('aria-label', `Kurangi ${name}`); minus.addEventListener('click', () => adjust(name, -1));
      const quantity = document.createElement('span'); quantity.textContent = item.quantity;
      const plus = document.createElement('button'); plus.type = 'button'; plus.textContent = '+'; plus.setAttribute('aria-label', `Tambah ${name}`); plus.addEventListener('click', () => adjust(name, 1));
      const remove = document.createElement('button'); remove.type = 'button'; remove.className = 'remove-item'; remove.textContent = 'Hapus'; remove.addEventListener('click', () => { delete cart[name]; persistCart(); renderCart(); toast(`${name} dihapus dari keranjang`); });
      controls.append(minus, quantity, plus, remove); details.append(title, price, controls); row.append(image, details); list.append(row);
    });
    $$('.cart-count').forEach(el => el.textContent = cartCount());
    $('.cart-total').textContent = money(subtotal());
    $('.cart-empty').hidden = cartCount() > 0;
    $('.cart-footer').classList.toggle('has-items', cartCount() > 0);
    $('.checkout-button').disabled = cartCount() === 0;
  };
  const adjust = (name, delta) => { cart[name].quantity += delta; if (cart[name].quantity <= 0) delete cart[name]; persistCart(); renderCart(); };
  const addProduct = product => {
    if (!cart[product.name]) cart[product.name] = { price: product.price, image: product.image, quantity: 0 };
    cart[product.name].quantity++; persistCart(); renderCart(); toast(`${product.name} ditambahkan · ${cart[product.name].quantity} di keranjang`);
  };
  cards.forEach(card => $('.add-cart', card).addEventListener('click', () => addProduct({ name: $('.product-info h3', card).textContent.trim(), price: Number($('.add-cart', card).dataset.price), image: $('img', card).src })));
  $('.dialog-add').addEventListener('click', () => { if (selectedProduct) addProduct(selectedProduct); productDialog.close(); });
  $$('.cart-trigger').forEach(button => button.addEventListener('click', () => { renderCart(); cartDialog.showModal(); }));
  $('[data-close-cart]').addEventListener('click', () => { cartDialog.close(); $('#produk').scrollIntoView({ behavior: 'smooth' }); });
  $('.checkout-button').addEventListener('click', () => {
    if (!cartCount()) return;
    cartDialog.close(); checkoutForm.hidden = false; $('.order-review').hidden = true; $('.order-success').hidden = true; $('.checkout-dialog#checkout-dialog .checkout-progress').classList.add('step-three');
    $('#payment-subtotal').textContent = money(subtotal());
    const draft = read('tani-lokal-checkout-draft-v1', {}), form = $('#checkout-form');
    Object.entries(draft).forEach(([key, value]) => { const field = form.elements.namedItem(key); if (field && field.type !== 'radio') field.value = value; });
    paymentDialog.showModal();
  });

  function drawDemoQR(target, seed = 'TANI-LOKAL-DEMO') {
    const grid = document.createElement('div'); grid.className = 'demo-qr-grid';
    const seedValue = [...seed].reduce((sum, char) => sum + char.charCodeAt(0), 0);
    const inFinder = (x, y, left, top) => {
      const dx = x - left, dy = y - top;
      return dx >= 0 && dx < 7 && dy >= 0 && dy < 7 && (dx === 0 || dx === 6 || dy === 0 || dy === 6 || (dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4));
    };
    for (let y = 0; y < 21; y++) for (let x = 0; x < 21; x++) {
      const cell = document.createElement('i');
      const finder = inFinder(x, y, 0, 0) || inFinder(x, y, 14, 0) || inFinder(x, y, 0, 14);
      const noisy = ((x * 31 + y * 17 + seedValue + x * y) % 7) < 3;
      if (finder || noisy) cell.className = 'on';
      grid.append(cell);
    }
    const watermark = document.createElement('b'); watermark.textContent = 'DEMO';
    target.replaceChildren(grid, watermark); target.setAttribute('role', 'img'); target.setAttribute('aria-label', 'Ilustrasi QRIS demo, tidak dapat dipindai');
  }
  function updatePaymentDetails() {
    const selected = $('input[name="payment"]:checked', paymentDialog)?.value || 'qris_demo';
    $$('[data-payment-panel]', paymentDialog).forEach(panel => { panel.hidden = panel.dataset.paymentPanel !== selected; });
    if (selected === 'qris_demo') drawDemoQR($('#demo-qr'), 'TANI-LOKAL-DEMO');
  }
  $$('input[name="payment"]', paymentDialog).forEach(radio => radio.addEventListener('change', updatePaymentDetails));
  updatePaymentDetails();
  $('.payment-continue').addEventListener('click', () => { paymentDialog.close(); checkoutDialog.showModal(); });

  // Checkout: payment -> delivery details -> review -> create a local web order and show confirmation.
  checkoutForm.addEventListener('input', () => { const data = Object.fromEntries(new FormData(checkoutForm)); write('tani-lokal-checkout-draft-v1', data); });
  checkoutForm.addEventListener('change', () => { const data = Object.fromEntries(new FormData(checkoutForm)); write('tani-lokal-checkout-draft-v1', data); });
  checkoutForm.addEventListener('submit', event => {
    event.preventDefault(); if (!cartCount()) return;
    checkoutData = Object.fromEntries(new FormData(checkoutForm));
    checkoutData.payment = $('input[name="payment"]:checked', paymentDialog)?.value || 'qris_demo';
    checkoutData.bank = $('select[name="bank"]', paymentDialog)?.value || 'BCA';
    checkoutData.ewallet = $('select[name="ewallet"]', paymentDialog)?.value || 'GoPay';
    const customer = $('.review-customer'); customer.replaceChildren();
    const receiver = document.createElement('b'); receiver.textContent = checkoutData.name;
    const contact = document.createElement('span'); contact.textContent = checkoutData.phone;
    const email = checkoutData.email ? document.createElement('span') : null;
    if (email) email.textContent = checkoutData.email;
    const address = document.createElement('span'); address.textContent = `${checkoutData.address}, ${checkoutData.district}, ${checkoutData.city}`;
    const paymentNames = { qris_demo: 'QRIS Demo', mbanking_demo: `M-Banking Demo (${checkoutData.bank || 'BCA'})`, ewallet_demo: `E-Wallet Demo (${checkoutData.ewallet || 'GoPay'})`, cod: 'Bayar saat diterima' };
    const payment = document.createElement('span'); payment.textContent = `Metode pembayaran: ${paymentNames[checkoutData.payment] || checkoutData.payment}`;
    customer.append(receiver, contact);
    if (email) customer.append(email);
    customer.append(address, payment);
    if (checkoutData.notes) { const note = document.createElement('span'); note.textContent = `Catatan: ${checkoutData.notes}`; customer.append(note); }
    const review = $('.review-items'); review.replaceChildren();
    Object.entries(cart).forEach(([name, item]) => { const row = document.createElement('p'); const desc = document.createElement('span'); desc.textContent = `${item.quantity} × ${name}`; const amount = document.createElement('b'); amount.textContent = money(item.price * item.quantity); row.append(desc, amount); review.append(row); });
    $('.review-total b').textContent = money(subtotal());
    $('#checkout-form').hidden = true; $('.order-review').hidden = false;
    $('.checkout-dialog#checkout-dialog .checkout-progress').classList.add('step-three');
  });
  $('.edit-order').addEventListener('click', () => { $('.order-review').hidden = true; checkoutForm.hidden = false; $('.checkout-dialog#checkout-dialog .checkout-progress').classList.add('step-three'); });
  $('.send-order').addEventListener('click', () => {
    if (!checkoutData || !cartCount()) return;
    const orders = read('tani-lokal-orders-v1', []);
    const order = {
      id: `TL-${new Date().toISOString().slice(2, 10).replaceAll('-', '')}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`,
      createdAt: new Date().toISOString(),
      customer: checkoutData,
      items: Object.entries(cart).map(([name, item]) => ({ name, quantity: item.quantity, price: item.price })),
      subtotal: subtotal(),
      paymentMethod: checkoutData.payment,
      bank: checkoutData.bank || '',
      ewallet: checkoutData.ewallet || '',
      paymentStatus: checkoutData.payment === 'cod' ? 'Bayar saat diterima' : 'Belum dibayar (demo)',
      status: checkoutData.payment === 'cod' ? 'Menunggu konfirmasi pesanan' : 'Menunggu pembayaran (demo)'
    };
    orders.unshift(order);
    if (!write('tani-lokal-orders-v1', orders)) { toast('Browser tidak dapat menyimpan pesanan. Coba lagi.'); return; }
    $('#order-number').textContent = order.id;
    $('#order-total').textContent = money(order.subtotal);
    $('#order-success-name').textContent = checkoutData.name;
    $('#order-success-address').textContent = `${checkoutData.address}, ${checkoutData.district}, ${checkoutData.city}`;
    $('#order-success-status').textContent = order.status;
    activeOrderId = order.id;
    $('.simulate-payment').hidden = checkoutData.payment === 'cod';
    $('.simulate-payment').disabled = false; $('.simulate-payment').textContent = 'Simulasikan pembayaran berhasil';
    const paymentResult = $('#payment-result'); paymentResult.replaceChildren();
    if (checkoutData.payment === 'qris_demo') {
      const title = document.createElement('b'); title.textContent = 'QRIS Demo · tidak dapat dipindai';
      const qr = document.createElement('div'); qr.className = 'demo-qr success-qr'; drawDemoQR(qr, order.id);
      const note = document.createElement('small'); note.textContent = 'Ilustrasi untuk demonstrasi. Tidak ada pembayaran sungguhan.';
      paymentResult.append(title, qr, note);
    } else if (checkoutData.payment === 'mbanking_demo') {
      const title = document.createElement('b'); title.textContent = `${checkoutData.bank || 'BCA'} · M-Banking Demo`;
      const account = document.createElement('strong'); account.textContent = '0000 0000 0000';
      const note = document.createElement('small'); note.textContent = 'Nomor rekening contoh. Jangan digunakan untuk transfer sungguhan.';
      paymentResult.append(title, account, note);
    } else if (checkoutData.payment === 'ewallet_demo') {
      const title = document.createElement('b'); title.textContent = `${checkoutData.ewallet || 'GoPay'} · E-Wallet Demo`;
      const account = document.createElement('strong'); account.textContent = '08XX XXXX XXXX';
      const note = document.createElement('small'); note.textContent = 'Nomor tujuan contoh. Tidak ada pembayaran nyata.';
      paymentResult.append(title, account, note);
    } else {
      const note = document.createElement('p'); note.textContent = 'Bayar setelah pesanan dan ongkos kirim dikonfirmasi.'; paymentResult.append(note);
    }
    checkoutForm.hidden = true; $('.order-review').hidden = true; $('.order-success').hidden = false;
    $('.checkout-dialog#checkout-dialog .checkout-progress').classList.add('step-three');
    cart = {}; persistCart(); renderCart();
    toast('Pesanan berhasil dicatat di situs ini.');
  });
  $('.simulate-payment').addEventListener('click', () => {
    if (!activeOrderId) return;
    const orders = read('tani-lokal-orders-v1', []), order = orders.find(item => item.id === activeOrderId);
    if (!order) return;
    order.status = 'Pembayaran simulasi berhasil'; order.paymentStatus = 'Lunas (simulasi)';
    if (!write('tani-lokal-orders-v1', orders)) { toast('Status simulasi tidak dapat disimpan.'); return; }
    $('#order-success-status').textContent = order.status;
    $('.simulate-payment').disabled = true; $('.simulate-payment').textContent = 'Pembayaran demo selesai';
    toast('Pembayaran simulasi berhasil. Tidak ada transaksi sungguhan.');
  });
  $('.finish-order').addEventListener('click', () => {
    checkoutDialog.close(); $('.order-success').hidden = true; checkoutForm.reset(); checkoutForm.hidden = false;
    $('.checkout-dialog#checkout-dialog .checkout-progress').classList.remove('step-three'); write('tani-lokal-checkout-draft-v1', {});
  });
  renderCart();

  const historyDialog = $('#order-history-dialog');
  $('.order-history-trigger').addEventListener('click', () => {
    setMenu(false);
    const list = $('.order-history-list', historyDialog); list.replaceChildren();
    const orders = read('tani-lokal-orders-v1', []);
    if (!orders.length) {
      const empty = document.createElement('div'); empty.className = 'history-empty';
      const title = document.createElement('b'); title.textContent = 'Belum ada pesanan';
      const desc = document.createElement('p'); desc.textContent = 'Pesanan yang kamu buat dari browser ini akan muncul di sini.';
      const shop = document.createElement('a'); shop.href = '#produk'; shop.className = 'button button-dark'; shop.textContent = 'Mulai belanja';
      shop.addEventListener('click', () => historyDialog.close()); empty.append(title, desc, shop); list.append(empty);
    } else orders.forEach(order => {
      const card = document.createElement('article'); card.className = 'history-order';
      const head = document.createElement('div'); head.className = 'history-order-head';
      const id = document.createElement('b'); id.textContent = order.id;
      const status = document.createElement('span'); status.textContent = order.status;
      const date = document.createElement('small'); date.textContent = new Intl.DateTimeFormat('id-ID', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(order.createdAt));
      head.append(id, status); card.append(head, date);
      order.items.forEach(item => { const line = document.createElement('p'); line.textContent = `${item.quantity} × ${item.name} · ${money(item.price * item.quantity)}`; card.append(line); });
      const total = document.createElement('strong'); total.textContent = `Total produk: ${money(order.subtotal)}`; card.append(total); list.append(card);
    });
    historyDialog.showModal();
  });

  // Newsletter prototype stores its list locally; it does not imply a server subscription.
  $('#newsletter-form').addEventListener('submit', event => {
    event.preventDefault(); const email = $('#email').value.trim().toLocaleLowerCase('id');
    const list = read('tani-lokal-newsletter-v1', []);
    if (list.includes(email)) { toast('Email ini sudah tercatat di perangkat ini.'); return; }
    list.push(email); const saved = write('tani-lokal-newsletter-v1', list);
    toast(saved ? 'Email tersimpan di perangkat ini. Terima kasih!' : 'Penyimpanan browser tidak tersedia.'); event.currentTarget.reset();
  });

  $$('.dialog-close').forEach(button => {
    const dialog = button.closest('dialog');
    if (dialog === productDialog) return;
    button.addEventListener('click', () => dialog?.close('dismiss'));
  });
  $$('dialog').filter(dialog => dialog !== productDialog).forEach(dialog => dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close('backdrop'); }));
  const topButton = $('.to-top');
  window.addEventListener('scroll', () => topButton.classList.toggle('show', scrollY > 500), { passive: true });
  topButton.addEventListener('click', () => window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }));
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    $$('.product-card,.manifesto-copy').forEach(element => { element.setAttribute('data-reveal', ''); const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } }), { threshold: .1 }); observer.observe(element); });
  }
})();
