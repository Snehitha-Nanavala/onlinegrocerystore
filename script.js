// Product data
const products = [
  { id: 1, name: "Apples (1kg)", price: 120, img: "https://via.placeholder.com/200x150?text=Apples" },
  { id: 2, name: "Bananas (1 Dozen)", price: 80, img: "https://via.placeholder.com/200x150?text=Bananas" },
  { id: 3, name: "Milk (1L)", price: 60, img: "https://via.placeholder.com/200x150?text=Milk" },
  { id: 4, name: "Bread (1 Pack)", price: 40, img: "https://via.placeholder.com/200x150?text=Bread" },
  { id: 5, name: "Rice (5kg)", price: 400, img: "https://via.placeholder.com/200x150?text=Rice" },
  { id: 6, name: "Tomatoes (1kg)", price: 70, img: "https://via.placeholder.com/200x150?text=Tomatoes" }
];

// Local storage helpers
function getCart() {
  return JSON.parse(localStorage.getItem("cart") || "[]");
}
function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

// Render products on homepage
if (document.getElementById("product-list")) {
  const list = document.getElementById("product-list");
  products.forEach(p => {
    const div = document.createElement("div");
    div.className = "product";
    div.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>₹${p.price}</p>
      <button onclick="addToCart(${p.id})">Add to Cart</button>
    `;
    list.appendChild(div);
  });
}

// Add to cart
function addToCart(id) {
  let cart = getCart();
  const item = cart.find(c => c.id === id);
  if (item) {
    item.qty++;
  } else {
    const product = products.find(p => p.id === id);
    cart.push({ ...product, qty: 1 });
  }
  saveCart(cart);
  alert("Added to cart!");
}

// Update cart count in navbar
function updateCartCount() {
  const cart = getCart();
  const count = cart.reduce((sum, i) => sum + i.qty, 0);
  const el = document.getElementById("cart-count");
  if (el) el.textContent = count;
}

// Render cart page
if (document.getElementById("cart-items")) {
  const container = document.getElementById("cart-items");
  const totalEl = document.getElementById("cart-total");
  const cart = getCart();
  if (cart.length === 0) {
    container.innerHTML = "<p>Your cart is empty.</p>";
    totalEl.textContent = "";
  } else {
    let total = 0;
    cart.forEach(item => {
      total += item.price * item.qty;
      const div = document.createElement("div");
      div.className = "cart-item";
      div.innerHTML = `
        <span>${item.name} (x${item.qty})</span>
        <span>₹${item.price * item.qty}</span>
      `;
      container.appendChild(div);
    });
    totalEl.textContent = "Total: ₹" + total;
  }
  document.getElementById("checkout-btn").addEventListener("click", () => {
    alert("Checkout successful! (Demo)");
    localStorage.removeItem("cart");
    window.location.reload();
  });
}

updateCartCount();
