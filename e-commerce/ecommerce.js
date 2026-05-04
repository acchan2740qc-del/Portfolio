const products = [
  { id: 1, name: "Headphones", price: 89.99 },
  { id: 2, name: "Wallet", price: 34.99 },
  { id: 3, name: "Shoes", price: 129.99 }
];

let cart = [];

// SECTION SWITCH
function showSection(id) {
  document.querySelectorAll(".section").forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

// RENDER PRODUCTS
function renderProducts() {
  const grid = document.getElementById("product-grid");

  grid.innerHTML = products.map(p => `
    <div class="product-card">
      <h3>${p.name}</h3>
      <p>$${p.price}</p>
      <button class="btn-add" onclick="addToCart(${p.id})">Add to Cart</button>
    </div>
  `).join("");
}

// ADD TO CART
function addToCart(id) {
  const product = products.find(p => p.id === id);
  cart.push(product);
  updateCart();
  showToast(product.name + " added!");
}

// UPDATE CART
function updateCart() {
  document.getElementById("cart-badge").textContent = cart.length;

  const list = document.getElementById("cart-items-list");
  list.innerHTML = cart.map(item => `
    <p>${item.name} - $${item.price}</p>
  `).join("");

  const total = cart.reduce((sum, i) => sum + i.price, 0);
  document.getElementById("cart-total").textContent = "$" + total.toFixed(2);
}

// CHECKOUT
function handleCheckout() {
  alert("Order placed!");
  cart = [];
  updateCart();
}

// TOAST
function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");

  setTimeout(() => toast.classList.remove("show"), 2000);
}

// INIT
renderProducts();
updateCart();