/* ============================================================
   ANDIE'S RESTAURANT — app.js
   ============================================================ */

/* ============================================================
   1. NAVIGATION & PAGE ROUTING
   ============================================================ */
const pages    = document.querySelectorAll('.page');
const navLinks = document.querySelectorAll('.nav-link');
const navbar   = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu   = document.getElementById('nav-links');

function showPage(id) {
  pages.forEach(p => p.classList.toggle('active', p.id === id));
  navLinks.forEach(l => l.classList.toggle('active', l.dataset.page === id));
  window.scrollTo({ top: 0, behavior: 'smooth' });
  // Close mobile menu
  navMenu.classList.remove('open');
  hamburger.classList.remove('open');

  if (id === 'menu') renderMenu(currentCat);
  if (id === 'gallery') renderGallery(currentFilter);
}

// Nav link clicks
navLinks.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    showPage(link.dataset.page);
  });
});

// Logo
document.querySelector('.logo').addEventListener('click', e => {
  e.preventDefault();
  showPage('home');
});

// Inline triggers (buttons inside sections)
document.addEventListener('click', e => {
  const trigger = e.target.closest('.nav-trigger');
  if (trigger) {
    e.preventDefault();
    showPage(trigger.dataset.target);
  }
});

// Hamburger
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navMenu.classList.toggle('open');
});

// Scroll shadow
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

/* ============================================================
   2. MENU DATA & RENDER
   ============================================================ */
const menuData = {
  breakfast: [
    { emoji: '🥞', name: "Classic Pancake Stack", price: "$7.99", desc: "Fluffy buttermilk pancakes with butter and warm maple syrup.", tag: "popular" },
    { emoji: '🍳', name: "Farmer's Dish", price: "$9.49", desc: "2 eggs, 2 sausage links, biscuits & gravy, and crispy hash browns.", tag: "popular" },
    { emoji: '🍞', name: "French Toast", price: "$7.49", desc: "Thick-cut bread dipped in cinnamon egg batter, golden-fried to perfection.", tag: "" },
    { emoji: '🥚', name: "2-Egg Breakfast", price: "$6.99", desc: "2 eggs any style with choice of toast, hash browns, and a side of meat.", tag: "" },
    { emoji: '🥓', name: "Country Scramble", price: "$8.99", desc: "Scrambled eggs with bacon, cheddar, peppers and onions.", tag: "" },
    { emoji: '🧇', name: "Biscuits & Gravy", price: "$5.99", desc: "Homestyle flaky biscuits smothered in rich sausage gravy.", tag: "popular" },
    { emoji: '🍳', name: "Omelette of the Day", price: "$8.49", desc: "Ask your server for today's fresh-stuffed omelette creation.", tag: "" },
    { emoji: '☕', name: "Breakfast Combo", price: "$10.99", desc: "Pancakes or French toast + 2 eggs + meat + coffee. Best deal on the menu.", tag: "popular" },
  ],
  lunch: [
    { emoji: '🍔', name: "Andie's Classic Burger", price: "$8.99", desc: "1/3 lb beef patty, lettuce, tomato, onion, pickles on a toasted bun.", tag: "popular" },
    { emoji: '🥪', name: "Club Sandwich", price: "$9.49", desc: "Triple-decker with turkey, ham, bacon, Swiss, lettuce, and tomato.", tag: "" },
    { emoji: '🍲', name: "Ham & Beans", price: "$7.99", desc: "Slow-cooked ham hock and beans served with a slice of homemade cornbread.", tag: "wednesday" },
    { emoji: '🥗', name: "Chef Salad", price: "$8.49", desc: "Crisp greens with ham, turkey, cheese, eggs, tomatoes, and your choice of dressing.", tag: "" },
    { emoji: '🥓', name: "BLT Sandwich", price: "$7.49", desc: "Thick-cut bacon, fresh lettuce, ripe tomato on toasted white bread.", tag: "" },
    { emoji: '🍟', name: "Patty Melt", price: "$9.99", desc: "Seasoned beef patty on rye bread with grilled onions and Swiss cheese.", tag: "popular" },
  ],
  specials: [
    { emoji: '📅', name: "Monday: Meatloaf Plate", price: "$9.99", desc: "Homestyle meatloaf with mashed potatoes, green beans, and dinner roll.", tag: "daily" },
    { emoji: '📅', name: "Tuesday: Chicken Fried Steak", price: "$10.99", desc: "Tender breaded steak with cream gravy, two sides, and a roll.", tag: "daily" },
    { emoji: '📅', name: "Wednesday: Ham & Beans", price: "$7.99", desc: "Classic ham hock and bean soup with skillet cornbread. A fan favorite.", tag: "popular" },
    { emoji: '📅', name: "Thursday: Pork Chop Dinner", price: "$10.49", desc: "Bone-in pork chop grilled to order with applesauce and two sides.", tag: "daily" },
    { emoji: '📅', name: "Friday: Fish Fry", price: "$9.99", desc: "Golden beer-battered cod with tartar sauce, coleslaw, and fries.", tag: "daily" },
    { emoji: '📅', name: "Weekend: Farmer's Special", price: "$11.99", desc: "Full farm breakfast — eggs, meat, pancakes, biscuits, gravy, and coffee.", tag: "popular" },
  ],
  drinks: [
    { emoji: '☕', name: "Fresh Brewed Coffee", price: "$2.49", desc: "Bottomless hot coffee served all morning. Light, medium, or dark roast.", tag: "popular" },
    { emoji: '🍊', name: "Fresh Orange Juice", price: "$2.99", desc: "Chilled orange juice, freshly squeezed. Served in a tall glass.", tag: "" },
    { emoji: '🥛', name: "Chocolate Milk", price: "$2.49", desc: "Rich, creamy chocolate milk. Kids' favorite!", tag: "" },
    { emoji: '🧃', name: "Assorted Juices", price: "$2.49", desc: "Apple, grape, cranberry, or tomato. Ask your server for availability.", tag: "" },
    { emoji: '🥤', name: "Soft Drinks", price: "$2.29", desc: "Coke, Diet Coke, Sprite, Root Beer, Iced Tea — free refills.", tag: "" },
    { emoji: '🍵', name: "Hot Tea", price: "$1.99", desc: "Assorted tea bags with hot water and honey on request.", tag: "" },
  ]
};

let currentCat = 'breakfast';

function renderMenu(cat) {
  currentCat = cat;
  const grid = document.getElementById('menu-grid');
  const items = menuData[cat];
  grid.innerHTML = '';

  items.forEach((item, i) => {
    const el = document.createElement('div');
    el.className = 'menu-item';
    el.style.animationDelay = `${i * 0.05}s`;
    el.style.opacity = '0';

    let tagHTML = '';
    if (item.tag === 'popular') tagHTML = `<span class="menu-tag popular">⭐ Popular</span>`;
    else if (item.tag === 'daily')   tagHTML = `<span class="menu-tag">Daily Special</span>`;
    else if (item.tag === 'wednesday') tagHTML = `<span class="menu-tag">Wed Special</span>`;

    el.innerHTML = `
      <div class="menu-emoji">${item.emoji}</div>
      <div class="menu-item-top">
        <h3>${item.name}</h3>
        <span class="menu-price">${item.price}</span>
      </div>
      <p>${item.desc}</p>
      ${tagHTML}
    `;
    grid.appendChild(el);
  });

  // Tab active state
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.cat === cat);
  });
}

// Tab click
document.getElementById('menu-tabs').addEventListener('click', e => {
  const btn = e.target.closest('.tab-btn');
  if (btn) renderMenu(btn.dataset.cat);
});

/* ============================================================
   3. GALLERY DATA & RENDER
   ============================================================ */
const galleryItems = [
  { emoji: '🥞', label: "Pancake Stack", cat: "food", height: 220 },
  { emoji: '🍳', label: "Farmer's Dish", cat: "food", height: 180 },
  { emoji: '☕', label: "Morning Coffee", cat: "food", height: 200 },
  { emoji: '🍔', label: "Classic Burger", cat: "food", height: 190 },
  { emoji: '🏠', label: "Our Cozy Interior", cat: "interior", height: 260 },
  { emoji: '🪑', label: "Vintage Booths", cat: "interior", height: 200 },
  { emoji: '📅', label: "Wednesday Ham & Beans", cat: "specials", height: 180 },
  { emoji: '🧇', label: "Biscuits & Gravy", cat: "food", height: 200 },
  { emoji: '🏪', label: "Our Storefront", cat: "interior", height: 220 },
  { emoji: '📅', label: "Friday Fish Fry", cat: "specials", height: 190 },
  { emoji: '🍞', label: "French Toast", cat: "food", height: 180 },
  { emoji: '🥗', label: "Fresh Chef Salad", cat: "food", height: 200 },
  { emoji: '📅', label: "Meatloaf Monday", cat: "specials", height: 220 },
  { emoji: '🪟', label: "Window Seating", cat: "interior", height: 200 },
  { emoji: '🥓', label: "Country Scramble", cat: "food", height: 190 },
  { emoji: '📅', label: "Weekend Farmer's Special", cat: "specials", height: 220 },
];

let currentFilter = 'all';
let currentLBIndex = 0;
let visibleItems = [];

const bgColors = [
  '#FFF3E0','#FBE9E7','#F3E5F5','#E8F5E9',
  '#FFF8E1','#FCE4EC','#E0F2F1','#EDE7F6',
  '#F9FBE7','#FFF3E0','#E3F2FD','#FBE9E7',
  '#FAFAFA','#FFF9C4','#F3E5F5','#E8EAF6'
];

function renderGallery(filter) {
  currentFilter = filter;
  const grid = document.getElementById('gallery-grid');
  grid.innerHTML = '';

  visibleItems = galleryItems.filter(item => filter === 'all' || item.cat === filter);

  visibleItems.forEach((item, i) => {
    const wrapper = document.createElement('div');
    wrapper.className = 'gallery-item';
    wrapper.dataset.index = i;
    wrapper.style.animationDelay = `${i * 0.04}s`;
    wrapper.style.opacity = '0';

    const bg = bgColors[i % bgColors.length];
    wrapper.innerHTML = `
      <div class="gallery-cell">
        <div class="gallery-thumb" style="height:${item.height}px; background:${bg};">
          ${item.emoji}
        </div>
        <div class="gallery-overlay">
          <span>${item.label}</span>
        </div>
      </div>
    `;

    wrapper.addEventListener('click', () => openLightbox(i));
    grid.appendChild(wrapper);
  });

  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filter === filter);
  });
}

function openLightbox(index) {
  currentLBIndex = index;
  const lb = document.getElementById('lightbox');
  lb.classList.add('open');
  updateLightboxContent();
}

function updateLightboxContent() {
  const item = visibleItems[currentLBIndex];
  const content = document.getElementById('lb-content');
  const bg = bgColors[currentLBIndex % bgColors.length];
  content.innerHTML = `
    <div class="lb-card" style="background:${bg};">
      <div style="font-size:7rem">${item.emoji}</div>
      <p>${item.label}</p>
    </div>
  `;
}

document.getElementById('lb-close').addEventListener('click', () => {
  document.getElementById('lightbox').classList.remove('open');
});
document.getElementById('lightbox').addEventListener('click', e => {
  if (e.target === document.getElementById('lightbox'))
    document.getElementById('lightbox').classList.remove('open');
});
document.getElementById('lb-prev').addEventListener('click', e => {
  e.stopPropagation();
  currentLBIndex = (currentLBIndex - 1 + visibleItems.length) % visibleItems.length;
  updateLightboxContent();
});
document.getElementById('lb-next').addEventListener('click', e => {
  e.stopPropagation();
  currentLBIndex = (currentLBIndex + 1) % visibleItems.length;
  updateLightboxContent();
});

// Keyboard nav for lightbox
document.addEventListener('keydown', e => {
  const lb = document.getElementById('lightbox');
  if (!lb.classList.contains('open')) return;
  if (e.key === 'ArrowLeft')  { currentLBIndex = (currentLBIndex - 1 + visibleItems.length) % visibleItems.length; updateLightboxContent(); }
  if (e.key === 'ArrowRight') { currentLBIndex = (currentLBIndex + 1) % visibleItems.length; updateLightboxContent(); }
  if (e.key === 'Escape')     lb.classList.remove('open');
});

// Gallery filter buttons
document.getElementById('gallery-filter').addEventListener('click', e => {
  const btn = e.target.closest('.filter-btn');
  if (btn) renderGallery(btn.dataset.filter);
});

/* ============================================================
   4. CONTACT FORM
   ============================================================ */
document.getElementById('contact-form').addEventListener('submit', function(e) {
  e.preventDefault();

  const fname = document.getElementById('fname').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!fname || !email || !message) {
    // Highlight empty fields
    [['fname', fname], ['email', email], ['message', message]].forEach(([id, val]) => {
      const el = document.getElementById(id);
      if (!val) {
        el.style.borderColor = '#C0392B';
        el.addEventListener('input', () => el.style.borderColor = '', { once: true });
      }
    });
    return;
  }

  // Simulate submission
  const btn = this.querySelector('button[type="submit"]');
  btn.textContent = 'Sending...';
  btn.disabled = true;

  setTimeout(() => {
    this.reset();
    btn.textContent = 'Send Message';
    btn.disabled = false;
    const success = document.getElementById('form-success');
    success.classList.add('show');
    setTimeout(() => success.classList.remove('show'), 5000);
  }, 1200);
});

/* ============================================================
   5. INIT
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  renderMenu('breakfast');
  renderGallery('all');
});
