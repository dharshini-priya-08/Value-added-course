// Product Card Management System - JavaScript (ES6+)
const STORAGE_KEY = "shopzone_products";

const starterProducts = [
  { id: "p1", name: "Wireless Headphones", price: 1499, category: "Electronics", image: "" },
  { id: "p2", name: "Smart Watch", price: 2199, category: "Electronics", image: "" },
  { id: "p3", name: "Travel Backpack", price: 899, category: "Accessories", image: "" }
];

// If storage is empty, show starter products and save them.
let products = JSON.parse(localStorage.getItem(STORAGE_KEY));
if (!Array.isArray(products)) {
  products = starterProducts;
  saveProducts();
}

const productForm = document.getElementById("productForm");
const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const productCount = document.getElementById("productCount");
const emptyMessage = document.getElementById("emptyMessage");

function saveProducts() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
}

function safeText(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  }[character]));
}

const renderProducts = (items = products) => {
  productGrid.innerHTML = "";

  items.forEach((product) => {
    const card = document.createElement("article");
    card.className = "product-card";

    const imageMarkup = product.image
      ? `<img src="${safeText(product.image)}" alt="${safeText(product.name)}" onerror="this.src='https://placehold.co/300x200?text=Product'">`
      : `<img src="https://placehold.co/300x200?text=Product" alt="Product placeholder">`;

    card.innerHTML = `
      ${imageMarkup}
      <h3>${safeText(product.name)}</h3>
      <p class="category">${safeText(product.category)}</p>
      <p class="price">₹${Number(product.price).toLocaleString("en-IN")}</p>
      <button class="delete-btn" data-id="${product.id}">Delete Product</button>
    `;
    productGrid.appendChild(card);
  });

  productCount.textContent = `${items.length} product${items.length === 1 ? "" : "s"}`;
  emptyMessage.hidden = items.length !== 0;
}

// Add a new product object to the products array.
productForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const product = {
    id: crypto.randomUUID(),
    name: document.getElementById("productName").value.trim(),
    price: Number(document.getElementById("productPrice").value),
    category: document.getElementById("productCategory").value.trim(),
    image: document.getElementById("productImage").value.trim()
  };

  if (!product.name || !product.category || product.price <= 0) {
    alert("Enter a product name, category and a price greater than zero.");
    return;
  }

  products.push(product);
  saveProducts();
  renderProducts();
  productForm.reset();
});

// Search by product name or category using filter().
searchInput.addEventListener("input", () => {
  const keyword = searchInput.value.trim().toLowerCase();
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(keyword) ||
    product.category.toLowerCase().includes(keyword)
  );
  renderProducts(filteredProducts);
});

// Delete a product using its ID.
productGrid.addEventListener("click", (event) => {
  if (!event.target.classList.contains("delete-btn")) return;

  const productId = event.target.dataset.id;
  products = products.filter((product) => product.id !== productId);
  saveProducts();
  renderProducts();
});

renderProducts();
