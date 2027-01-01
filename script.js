const sneakers = [
  {
    id: 1,
    name: "Air Max Pulse",
    category: "Running",
    price: 85000,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700"
  },
  {
    id: 2,
    name: "Cloud White",
    category: "Lifestyle",
    price: 65000,
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=700"
  },
  {
    id: 3,
    name: "Street Runner",
    category: "Running",
    price: 72000,
    image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=700"
  },
  {
    id: 4,
    name: "Court Vision",
    category: "Basketball",
    price: 95000,
    image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=700"
  },
  {
    id: 5,
    name: "Urban Classic",
    category: "Lifestyle",
    price: 58000,
    image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=700"
  },
  {
    id: 6,
    name: "Pro Basketball",
    category: "Basketball",
    price: 110000,
    image: "https://images.unsplash.com/photo-1519861531473-9200262188bf?w=700"
  }
];

let cart = [];
let currentCategory = "All";

function renderProducts() {
  const container = document.getElementById("products");
  const search = document.getElementById("search").value.toLowerCase();

  const filtered = sneakers.filter(item => {
    const categoryMatch =
      currentCategory === "All" || item.category === currentCategory;
    const searchMatch = item.name.toLowerCase().includes(search);
    return categoryMatch && searchMatch;
  });

  container.innerHTML = filtered.map(item => `
    <article class="product-card">
      <img src="${item.image}" alt="${item.name}">
      <div class="product-info">
        <h3>${item.name}</h3>
        <p>${item.category}</p>
        <div class="product-bottom">
          <strong>₦${item.price.toLocaleString()}</strong>
          <button onclick="addToCart(${item.id})">Add +</button>
        </div>
      </div>
    </article>
  `).join("");

  if (!filtered.length) {
    container.innerHTML = "<p>No sneakers found.</p>";
  }
}

function filterProducts(category, button) {
  currentCategory = category;
  document.querySelectorAll(".filters button")
    .forEach(btn => btn.classList.remove("active"));
  button.classList.add("active");
  renderProducts();
}

function addToCart(id) {
  const product = sneakers.find(item => item.id === id);
  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({...product, quantity: 1});
  }
  updateCart();
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  updateCart();
}

function updateCart() {
  const container = document.getElementById("cart-items");

  container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <strong>${item.name}</strong>
      <p>₦${item.price.toLocaleString()} × ${item.quantity}</p>
      <button onclick="removeFromCart(${item.id})">Remove</button>
    </div>
  `).join("");

  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  document.getElementById("cart-count").textContent = count;
  document.getElementById("cart-total").textContent =
    "Total: ₦" + total.toLocaleString();
}

function toggleCart() {
  document.getElementById("cart-panel").classList.toggle("open");
}

renderProducts();
