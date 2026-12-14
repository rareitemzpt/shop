const PRODUCTS = [
  {
    id: "ZPT-001",
    name: "Cyber Shogun Armor Set",
    category: "outfit",
    rarity: "Mythic",
    rarityClass: "rarity-mythic",
    stock: "Sisa 3",
    price: 75000,
    zem: "85 ZEM",
    img: "images/p1.svg",
    desc: "Set armor samurai futuristik edisi terbatas dengan efek aura ungu-emas."
  },
  {
    id: "ZPT-002",
    name: "Astral Dragon Wings",
    category: "aksesoris",
    rarity: "Legendary",
    rarityClass: "rarity-legendary",
    stock: "Sisa 5",
    price: 60000,
    zem: "65 ZEM",
    img: "images/p2.svg",
    desc: "Sayap naga kristal bercahaya emas & ungu untuk avatar ZEPETO."
  },
  {
    id: "ZPT-003",
    name: "Crown of Eclipse",
    category: "aksesoris",
    rarity: "Mythic",
    rarityClass: "rarity-mythic",
    stock: "Sisa 2",
    price: 90000,
    zem: "100 ZEM",
    img: "images/p3.svg",
    desc: "Mahkota gerhana ultra-rare, item event lawas yang sudah tidak rilis di shop."
  },
  {
    id: "ZPT-004",
    name: "Void Katana & Aura FX",
    category: "efek",
    rarity: "Epic",
    rarityClass: "rarity-epic",
    stock: "Ready",
    price: 45000,
    zem: "50 ZEM",
    img: "images/p4.svg",
    desc: "Pedang katana bayangan lengkap dengan partikel tebasan ungu neon."
  },
  {
    id: "ZPT-005",
    name: "Royal Phantom Streetwear",
    category: "outfit",
    rarity: "Legendary",
    rarityClass: "rarity-legendary",
    stock: "Sisa 4",
    price: 55000,
    zem: "60 ZEM",
    img: "images/p5.svg",
    desc: "Jaket & celana hypebeast dark-gold eksklusif kolektor ZEPETO."
  },
  {
    id: "ZPT-006",
    name: "Golden Celestial Halo",
    category: "aksesoris",
    rarity: "Mythic",
    rarityClass: "rarity-mythic",
    stock: "Sisa 1",
    price: 110000,
    zem: "120 ZEM",
    img: "images/p6.svg",
    desc: "Halo emas melayang dengan cincin rune berputar di atas kepala."
  },
  {
    id: "ZPT-007",
    name: "Shadow Sovereign Bundle",
    category: "bundle",
    rarity: "Legendary",
    rarityClass: "rarity-legendary",
    stock: "Hot Deal",
    price: 135000,
    zem: "150 ZEM",
    img: "images/p7.svg",
    desc: "Paket hemat Full Outfit Mythic + Sayap + Pose Animasi Eksklusif."
  },
  {
    id: "ZPT-008",
    name: "VIP Sultan Gift Pass",
    category: "bundle",
    rarity: "Mythic",
    rarityClass: "rarity-mythic",
    stock: "Limited",
    price: 200000,
    zem: "230 ZEM",
    img: "images/p8.svg",
    desc: "Prioritas request item rare wishlist + diskon 20% semua katalog 30 hari."
  }
];

let cart = [];
let activeFilter = "all";
let searchQuery = "";

const formatRp = (num) => "Rp " + num.toLocaleString("id-ID");

function renderProducts() {
  const grid = document.getElementById("productGrid");
  if (!grid) return;

  const filtered = PRODUCTS.filter((p) => {
    const matchCat = activeFilter === "all" || p.category === activeFilter;
    const matchSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.rarity.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:30px 12px;color:#a199b8;font-size:14px;">Item rare tidak ditemukan. Coba kata kunci lain atau request via Telegram!</div>`;
    return;
  }

  grid.innerHTML = filtered
    .map(
      (item) => `
      <div class="card product">
        <div class="product-thumb">
          <img src="${item.img}" alt="${item.name}">
          <span class="rarity-badge ${item.rarityClass}">${item.rarity}</span>
          <span class="stock-tag">${item.stock}</span>
        </div>
        <div class="product-body">
          <div>
            <div class="item-code">[${item.id}] • ${item.category.toUpperCase()}</div>
            <h3>${item.name}</h3>
            <p>${item.desc}</p>
          </div>
          <div>
            <div class="price-row">
              <span class="price">${formatRp(item.price)}</span>
              <span class="price-zem">${item.zem}</span>
            </div>
            <div class="card-actions">
              <button class="btn btn-gold" onclick="quickOrder('${item.id}')">⚡ Beli</button>
              <button class="btn-cart-add" title="Tambah ke Keranjang" onclick="addToCart('${item.id}')">+🛒</button>
            </div>
          </div>
        </div>
      </div>
    `
    )
    .join("");
}

function addToCart(id) {
  const item = PRODUCTS.find((p) => p.id === id);
  if (!item) return;
  cart.push(item);
  updateCartUI();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCartUI();
}

function updateCartUI() {
  const countEl = document.getElementById("cartCount");
  const mobileCountEl = document.getElementById("mobileCartCount");
  if (countEl) countEl.textContent = cart.length;
  if (mobileCountEl) mobileCountEl.textContent = cart.length;

  const listEl = document.getElementById("cartItemsList");
  const totalEl = document.getElementById("cartTotal");
  if (!listEl || !totalEl) return;

  if (cart.length === 0) {
    listEl.innerHTML = `<p style="color:#a199b8;text-align:center;padding:18px 0;">Keranjang masih kosong. Pilih item rare dulu!</p>`;
    totalEl.textContent = "Rp 0";
    return;
  }

  let total = 0;
  listEl.innerHTML = cart
    .map((item, idx) => {
      total += item.price;
      return `
        <div class="cart-item">
          <div>
            <strong style="color:#fff;">${item.name}</strong><br>
            <span class="mono" style="font-size:12px;color:#fbbf24;">${formatRp(item.price)}</span>
          </div>
          <button onclick="removeFromCart(${idx})">Hapus</button>
        </div>
      `;
    })
    .join("");

  totalEl.textContent = formatRp(total);
}

function quickOrder(id) {
  const item = PRODUCTS.find((p) => p.id === id);
  if (!item) return;
  if (!cart.some((c) => c.id === id)) {
    cart.push(item);
  }
  updateCartUI();
  openCheckout();
}

function openCheckout() {
  document.getElementById("checkoutModal").classList.add("open");
}

function closeCheckout() {
  document.getElementById("checkoutModal").classList.remove("open");
}

function submitOrderToTelegram(e) {
  e.preventDefault();
  if (cart.length === 0) {
    alert("Pilih minimal 1 item rare terlebih dahulu!");
    return;
  }
  const zepetoId = document.getElementById("zepetoIdInput").value.trim() || "-";
  const payment = document.getElementById("paymentSelect").value;

  const itemsText = cart
    .map((item, i) => `${i + 1}. ${item.name} (${item.id}) - ${formatRp(item.price)}`)
    .join("%0A");
  const total = cart.reduce((acc, cur) => acc + cur.price, 0);

  const msg = `Halo Admin! Saya mau order Item Rare ZEPETO:%0A%0A${itemsText}%0A%0A*Total:* ${formatRp(total)}%0A*ZEPETO ID / Code:* ${encodeURIComponent(zepetoId)}%0A*Metode Bayar:* ${encodeURIComponent(payment)}`;
  window.open(`https://t.me/Userzepeto77?text=${msg}`, "_blank");
}

function handleSearch(val) {
  searchQuery = val;
  const dInput = document.getElementById("searchInput");
  const mInput = document.getElementById("mobileSearchInput");
  if (dInput && dInput.value !== val) dInput.value = val;
  if (mInput && mInput.value !== val) mInput.value = val;
  renderProducts();
}

document.addEventListener("DOMContentLoaded", () => {
  const yr = document.getElementById("yr");
  if (yr) yr.textContent = new Date().getFullYear();

  renderProducts();
  updateCartUI();

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeFilter = btn.dataset.filter;
      renderProducts();
    });
  });

  const searchInput = document.getElementById("searchInput");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => handleSearch(e.target.value));
  }

  const mobileSearchInput = document.getElementById("mobileSearchInput");
  if (mobileSearchInput) {
    mobileSearchInput.addEventListener("input", (e) => {
      handleSearch(e.target.value);
      const produkSec = document.getElementById("produk");
      if (produkSec && window.scrollY < produkSec.offsetTop - 160) {
        produkSec.scrollIntoView({ behavior: "smooth" });
      }
    });
  }
});

function filterByCategory(cat) {
  activeFilter = cat;
  document.querySelectorAll(".filter-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.filter === cat);
  });
  renderProducts();
  document.getElementById("produk").scrollIntoView({ behavior: "smooth" });
}
