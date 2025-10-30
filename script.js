
// Bean Boutique - script.js (common)
document.addEventListener('DOMContentLoaded', () => {
  // simple cart using localStorage
  const CART_KEY = 'bean_cart_v1';
  function getCart() { return JSON.parse(localStorage.getItem(CART_KEY) || '[]') }
  function saveCart(c) { localStorage.setItem(CART_KEY, JSON.stringify(c)); updateCartUI(); }
  function updateCartUI() {
    const count = getCart().reduce((s, i) => s + i.qty, 0);
    document.querySelectorAll('#cart-count').forEach(el => el.textContent = count);
    const area = document.getElementById('cart-area');
    if (area) {
      const items = getCart();
      if (items.length === 0) { area.innerHTML = '<p class=\"muted\">Your cart is empty.</p>'; return }
      let html = '<div>';
      items.forEach(it => { html += `<div style=\"display:flex;justify-content:space-between;align-items:center;margin-bottom:8px\"><div><strong>${it.title}</strong><div class='muted'>${it.type}</div></div><div>${it.qty} x $${it.price}</div></div>` });
      html += '</div><p style=\"margin-top:12px\"><button id=\"clear-cart\">Clear cart</button></p>';
      area.innerHTML = html;
      document.getElementById('clear-cart')?.addEventListener('click', () => { localStorage.removeItem(CART_KEY); updateCartUI(); });
    }
  }
  document.body.addEventListener('click', e => {
    const add = e.target.closest('[data-add]');
    if (add) {
      const id = add.getAttribute('data-add');
      const title = add.getAttribute('data-title') || 'Item';
      const price = Number(add.getAttribute('data-price') || 0);
      const type = add.getAttribute('data-type') || 'Product';
      const cart = getCart(); const found = cart.find(i => i.id === id);
      if (found) { found.qty++ } else { cart.push({ id, title, price, qty: 1, type }) }
      saveCart(cart);
    }
  });
  updateCartUI();

  // modal (subscribe)
  const modal = document.getElementById('modal');
  const modalClose = document.getElementById('modal-close');
  const modalForm = document.getElementById('modal-form');
  function openModal() { if (modal) modal.classList.add('open'); document.getElementById('modal-email')?.focus(); }
  function closeModal() { if (modal) modal.classList.remove('open'); }
  modalClose?.addEventListener('click', closeModal);
  modalForm?.addEventListener('submit', e => { e.preventDefault(); localStorage.setItem('subscribed', '1'); closeModal(); alert('Thanks — 10% code: WELCOME10'); });
  if (!localStorage.getItem('subscribed')) setTimeout(openModal, 1200);

  // carousel controls on pages
  document.querySelectorAll('.carousel').forEach(car => {
    const slides = car.querySelector('.slides');
    const next = car.querySelector('.next');
    const prev = car.querySelector('.prev');
    let idx = 0;
    next?.addEventListener('click', () => { idx = (idx + 1) % slides.children.length; slides.style.transform = `translateX(-${idx * 100}%)`; });
    prev?.addEventListener('click', () => { idx = (idx - 1 + slides.children.length) % slides.children.length; slides.style.transform = `translateX(-${idx * 100}%)`; });
    setInterval(() => { idx = (idx + 1) % slides.children.length; slides.style.transform = `translateX(-${idx * 100}%)`; }, 6000);
  });

  // product search (animated text search)
  const search = document.getElementById('search-input');
  if (search) {
    search.addEventListener('input', e => {
      const q = e.target.value.toLowerCase();
      document.querySelectorAll('.product-card').forEach(card => {
        const txt = card.getAttribute('data-title').toLowerCase();
        if (q && txt.includes(q)) { card.style.transform = 'scale(1.02)'; card.style.transition = 'transform .18s'; card.style.opacity = '1'; }
        else if (q) { card.style.opacity = '0.35'; card.style.transform = 'scale(1)'; }
        else { card.style.opacity = '1'; card.style.transform = 'scale(1)'; }
      });
    });
  }
  // mobile nav toggle (hamburger)
  const navToggle = document.querySelector('.nav-toggle');
  const mainNav = document.getElementById('main-nav');
  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      const open = mainNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    // close nav when a link is clicked (mobile)
    mainNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      if (mainNav.classList.contains('open')) {
        mainNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    }));
  }
});
