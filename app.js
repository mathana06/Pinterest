// ===== M Finds — Real Products Only =====
const finds = [
  {
    title: "Dervin Retro Rectangular Sunglasses — Black, UV400 Protected",
    price: "₹350",
    originalPrice: "₹1,999",
    image: "https://m.media-amazon.com/images/I/51lpj-ngx3L._SX679_.jpg",
    source: "amazon",
    category: "fashion",
    link: "https://amzn.to/4skcjap",
    description: "Retro rectangular sunglasses with high-quality PC material — lightweight, drop-resistant, and durable. UV400 lenses protect from glare while keeping colours true. Comfortable one-piece nose pads for all-day wear."
  },
  {
    title: "Dervin Retro Rectangular Sunglasses — White-Black",
    price: "₹399",
    originalPrice: "₹1,999",
    image: "https://m.media-amazon.com/images/I/41N-B3QhsgL._SX679_.jpg",
    source: "amazon",
    category: "fashion",
    link: "https://amzn.to/41fAH28",
    description: "Kendall Jenner-inspired white-black frame. UV400 protected, scratch-proof polycarbonate lenses. Lightweight at just 35g — perfect for driving, shopping, or vacation."
  },
  {
    title: "Dervin Retro Rectangular Sunglasses — Brown",
    price: "₹399",
    originalPrice: "₹1,999",
    image: "https://m.media-amazon.com/images/I/51tH85WK-XL._SX679_.jpg",
    source: "amazon",
    category: "fashion",
    link: "https://amzn.to/4sVnAiT",
    description: "Warm brown tinted lenses with retro rectangular frame. UV400 protection, scratch-proof lenses, comfortable nose pads. Suits all face types."
  },
  {
    title: "Dervin Retro Rectangular Sunglasses — Leopard-Brown, Bestseller",
    price: "₹350",
    originalPrice: "₹1,999",
    image: "https://m.media-amazon.com/images/I/51-Pi5QloDL._SX679_.jpg",
    source: "amazon",
    category: "fashion",
    link: "https://amzn.to/4seshTq",
    description: "The bestselling leopard-brown variant — 200+ bought in past month. Retro rectangular frame with UV400 protection. Comes with a protective case."
  },
  {
    title: "Zebronics NS1000 Foldable Laptop Stand — 6 Adjustable Levels",
    price: "₹229",
    originalPrice: "₹1,399",
    image: "https://m.media-amazon.com/images/I/51B4emQb6yL._SX679_.jpg",
    source: "amazon",
    category: "electronics",
    link: "https://amzn.to/47I6KeL",
    description: "Foldable laptop stand with 6 adjustable angles, anti-slip silicone pads, ergonomic design. Supports up to 5kg and 17-inch laptops. 4K+ bought in past month."
  },
  {
    title: "Lakmé Forever Matte Liquid Lip Colour — Fuschia Chic",
    price: "₹225",
    originalPrice: "₹295",
    image: "https://m.media-amazon.com/images/I/41eYW18UUNL._SX679_.jpg",
    source: "amazon",
    category: "makeup",
    link: "https://amzn.to/4tsyCfd",
    description: "Amazon's Choice liquid lipstick with a smooth matte finish. Long-lasting, lightweight formula that doesn't dry out your lips. 100+ bought in past month."
  },
  {
    title: "Hyphen 18% Brightening + 20% Collagen Face Serum — 50ml",
    price: "₹561",
    originalPrice: "₹649",
    image: "https://m.media-amazon.com/images/I/614M7aJAe8L._SX679_.jpg",
    source: "amazon",
    category: "skincare",
    link: "https://amzn.to/4trdiql",
    description: "Dual-phase serum with 11% Mandarin, 5% Niacinamide, 2% PGA & Bakuchiol. Brightens, hydrates, and boosts collagen. 4.4 stars, 10K+ bought in past month. Amazon's Choice."
  },
  {
    title: "Aqualogica Illuminate+ Protect & Hydrate Kit — SPF 50+ Sunscreen + Moisturizer",
    price: "₹453",
    originalPrice: "₹948",
    image: "https://m.media-amazon.com/images/I/51u+Xa4dHFL._SX679_PIbundle-2,TopRight,0,0_AA679SH20_.jpg",
    source: "amazon",
    category: "skincare",
    link: "https://amzn.to/4ccqFnt",
    description: "SPF 50+ PA++++ dewy sunscreen + hydra gel moisturizer combo. Wild Berries, Alpha Arbutin & Hyaluronic Acid. UVA/UVB + blue light protection with a lit-from-within glow. No white cast."
  },
  {
    title: "PLIX Pomegranate Youth Renewal Anti-Aging Body Lotion — RetiSTAR™",
    price: "₹269",
    originalPrice: "₹500",
    image: "https://m.media-amazon.com/images/I/61AGj5eWA9L._SX679_.jpg",
    source: "amazon",
    category: "skincare",
    link: "https://amzn.to/4tsyGLZ",
    description: "Lightweight anti-aging body lotion with stabilized retinol (RetiSTAR), Pomegranate Extract, Rosehip Oil & Shea Butter. Reduces fine lines, firms skin, and restores radiance. Dermatologically tested, PETA approved."
  }
];

// ===== State =====
let activeCategory = "all";

// ===== Render Cards =====
function renderFinds(list) {
  const grid = document.getElementById("findsGrid");
  const empty = document.getElementById("emptyState");

  if (list.length === 0) {
    grid.innerHTML = "";
    empty.style.display = "block";
    return;
  }

  empty.style.display = "none";
  grid.innerHTML = list.map(item => `
    <article class="find-card">
      <div class="find-card-img">
        <img src="${item.image}" alt="${item.title}" loading="lazy">
        <span class="source-tag source-${item.source}">${item.source}</span>
      </div>
      <div class="find-card-body">
        <h3>${item.title}</h3>
        ${item.description ? `<p class="find-desc">${item.description}</p>` : ""}
        <div class="price-row">
          <span class="price">${item.price}</span>
          <span class="original-price">${item.originalPrice}</span>
        </div>
        <span class="cat-label">${item.category}</span>
        <a href="${item.link}" class="find-btn" target="_blank" rel="noopener noreferrer">View Deal →</a>
      </div>
    </article>
  `).join("");
}

// ===== Filter Logic =====
function getFilteredFinds() {
  return finds.filter(item => {
    return activeCategory === "all" || item.category === activeCategory;
  });
}

// ===== Category Click =====
document.getElementById("categoryPills").addEventListener("click", (e) => {
  const pill = e.target.closest(".pill");
  if (!pill) return;

  document.querySelectorAll(".pill").forEach(p => p.classList.remove("active"));
  pill.classList.add("active");
  activeCategory = pill.dataset.cat;
  renderFinds(getFilteredFinds());
});

// ===== Mobile Menu =====
document.getElementById("menuBtn").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("open");
});

// ===== Init =====
renderFinds(finds);
