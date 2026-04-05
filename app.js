// ===== Sample Finds Data =====
// Replace these with your real product finds!
const finds = [
  {
    title: "Dervin Retro Rectangular Sunglasses for Women — UV400, Lightweight & Drop-Resistant",
    price: "₹350",
    originalPrice: "₹1,999",
    image: "https://m.media-amazon.com/images/I/51lpj-ngx3L._SX679_.jpg",
    source: "amazon",
    category: "fashion",
    link: "https://amzn.to/4skcjap",
    description: "These Dervin retro rectangular sunglasses are made with high-quality PC material — lightweight, drop-resistant, and super durable. The integrated nose pad sits comfortably without pressing, so you can wear them all day. UV400 lenses protect your eyes from glare while keeping colours true and vision clear. Available in multiple shades to match any outfit. A great everyday accessory and an even better gift idea."
  },
  {
    title: "Dervin Retro Rectangular Sunglasses — White-Black, Kendall Jenner Inspired",
    price: "₹399",
    originalPrice: "₹1,999",
    image: "https://m.media-amazon.com/images/I/41N-B3QhsgL._SX679_.jpg",
    source: "amazon",
    category: "fashion",
    link: "https://amzn.to/41fAH28",
    description: "Chic white-black frame with a Kendall Jenner-inspired rectangular design. UV400 protected, scratch-proof polycarbonate lenses. Lightweight at just 35g — perfect for driving, shopping, or vacation."
  },
  {
    title: "Dervin Retro Rectangular Sunglasses — Brown, UV400 Protected",
    price: "₹399",
    originalPrice: "₹1,999",
    image: "https://m.media-amazon.com/images/I/51tH85WK-XL._SX679_.jpg",
    source: "amazon",
    category: "fashion",
    link: "https://amzn.to/4sVnAiT",
    description: "Warm brown tinted lenses with a retro rectangular frame. UV400 protection, scratch-proof polycarbonate lenses, and comfortable one-piece nose pads. Suits all face types — diamond, heart, oval, round, square."
  },
  {
    title: "Dervin Retro Rectangular Sunglasses — Leopard-Brown, Bestseller",
    price: "₹350",
    originalPrice: "₹1,999",
    image: "https://m.media-amazon.com/images/I/51-Pi5QloDL._SX679_.jpg",
    source: "amazon",
    category: "fashion",
    link: "https://amzn.to/4seshTq",
    description: "The bestselling leopard-brown variant — 200+ bought in past month. Retro rectangular frame with UV400 protection. Perfect for driving, shopping, and outdoor activities. Comes with a protective case."
  },
  {
    title: "Minimalist 10% Niacinamide Face Serum for Acne Marks",
    price: "₹349",
    originalPrice: "₹599",
    image: "https://placehold.co/400x300/FFE5D9/D4789B?text=🧴+Serum",
    source: "amazon",
    category: "skincare",
    link: "#"
  },
  {
    title: "Maybelline Fit Me Matte Foundation - 128 Warm Nude",
    price: "₹399",
    originalPrice: "₹550",
    image: "https://placehold.co/400x300/FCE4EC/FF3F6C?text=💄+Foundation",
    source: "nykaa",
    category: "makeup",
    link: "#"
  },
  {
    title: "MUJI Style Gel Pens - Pack of 12 Pastel Colors",
    price: "₹199",
    originalPrice: "₹450",
    image: "https://placehold.co/400x300/E8F4FD/2874F0?text=✏️+Pens",
    source: "amazon",
    category: "stationery",
    link: "#"
  },
  {
    title: "Aesthetic LED Desk Lamp - Rechargeable, 3 Modes",
    price: "₹599",
    originalPrice: "₹1,299",
    image: "https://placehold.co/400x300/C3EDC0/2D6A2E?text=🏡+Lamp",
    source: "flipkart",
    category: "home",
    link: "#"
  },
  {
    title: "Lakme 9to5 Primer + Matte Lip Color - Rosy Sunday",
    price: "₹275",
    originalPrice: "₹500",
    image: "https://placehold.co/400x300/FCE4EC/D4789B?text=💋+Lipstick",
    source: "myntra",
    category: "cosmetics",
    link: "#"
  },
  {
    title: "boAt Rockerz 450 Wireless Headphones - Luscious Black",
    price: "₹1,099",
    originalPrice: "₹2,990",
    image: "https://placehold.co/400x300/2D2A32/FFFFFF?text=🎧+boAt",
    source: "flipkart",
    category: "electronics",
    link: "#"
  },
  {
    title: "Pigeon Favourite Outer Lid Pressure Cooker - 3L",
    price: "₹749",
    originalPrice: "₹1,395",
    image: "https://placehold.co/400x300/F9D5A7/8B6914?text=🍳+Cooker",
    source: "amazon",
    category: "kitchen",
    link: "#"
  },
  {
    title: "Atomic Habits by James Clear - Paperback",
    price: "₹325",
    originalPrice: "₹699",
    image: "https://placehold.co/400x300/A8D8EA/1A5276?text=📚+Book",
    source: "amazon",
    category: "books",
    link: "#"
  },
  {
    title: "Kurtis Combo Pack of 3 - Cotton, Free Size",
    price: "₹599",
    originalPrice: "₹1,499",
    image: "https://placehold.co/400x300/BA90C6/FFFFFF?text=👗+Kurtis",
    source: "meesho",
    category: "fashion",
    link: "#"
  },
  {
    title: "Mee Mee Soft Baby Wipes - Pack of 5 (360 wipes)",
    price: "₹399",
    originalPrice: "₹650",
    image: "https://placehold.co/400x300/C3EDC0/2D6A2E?text=👶+Wipes",
    source: "flipkart",
    category: "baby",
    link: "#"
  },
  {
    title: "Boldfit Resistance Bands Set - 5 Levels",
    price: "₹349",
    originalPrice: "₹999",
    image: "https://placehold.co/400x300/FFE5D9/D4789B?text=💪+Bands",
    source: "amazon",
    category: "fitness",
    link: "#"
  },
  {
    title: "Tata Sampann Chana Dal - 1kg, Unpolished",
    price: "₹125",
    originalPrice: "₹180",
    image: "https://placehold.co/400x300/F9D5A7/8B6914?text=🥦+Dal",
    source: "flipkart",
    category: "grocery",
    link: "#"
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
  const query = document.getElementById("searchInput").value.toLowerCase().trim();
  return finds.filter(item => {
    const matchesCat = activeCategory === "all" || item.category === activeCategory;
    const matchesSearch = !query || item.title.toLowerCase().includes(query) || item.category.includes(query) || item.source.includes(query);
    return matchesCat && matchesSearch;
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

// ===== Search =====
document.getElementById("searchInput").addEventListener("input", () => {
  renderFinds(getFilteredFinds());
});

// ===== Mobile Menu =====
document.getElementById("menuBtn").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("open");
});

// ===== Init =====
renderFinds(finds);
