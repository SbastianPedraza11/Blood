const API_URL = "http://localhost:5000/api/products";
const list = document.getElementById("product-list");

async function loadProducts() {
  const res = await fetch(API_URL);
  const products = await res.json();

  list.innerHTML = products.map(p => `
  <div class="col-12 col-sm-6 col-md-4 col-lg-3 mb-4">
    <div class="card product-card h-100 border-0 shadow-sm">
      <img src="${p.image}" class="product-image" alt="${p.name}">
      <div class="card-body text-center">
        <h5 class="product-title">${p.name}</h5>
        <p class="product-price">$${p.price.toLocaleString()}</p>
        <p class="text-muted small">${p.description || ""}</p>
        <button class="btn btn-dark btn-sm" onclick="addToCart('${p._id}', '${p.name}', ${p.price}, '${p.image}')">
          Agregar al carrito 🛒
        </button>
      </div>
    </div>
  </div>
  `).join("");
}

loadProducts();



