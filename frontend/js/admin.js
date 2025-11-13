const API_URL = "http://localhost:5000/api/products";
const table = document.getElementById("product-table");
const form = document.getElementById("product-form");
const cancelBtn = document.getElementById("cancel-edit");
let editingId = null;

// 🟢 Cargar productos
async function loadProducts() {
  const res = await fetch(API_URL);
  const products = await res.json();
  table.innerHTML = products.map(p => `
    <tr>
      <td>${p.name}</td>
      <td>$${p.price.toLocaleString()}</td>
      <td>${p.stock}</td>
      <td><img src="${p.image}" width="60" height="60" style="object-fit:cover;"></td>
      <td>${p.description || ""}</td>
      <td>
        <button class="btn btn-warning btn-sm" onclick="editProduct('${p._id}')">✏️</button>
        <button class="btn btn-danger btn-sm" onclick="deleteProduct('${p._id}')">🗑️</button>
      </td>
    </tr>
  `).join("");
}

// 🟢 Crear o actualizar producto
form.addEventListener("submit", async e => {
  e.preventDefault();

  const data = {
    name: form.name.value,
    price: form.price.value,
    stock: form.stock.value,
    image: form.image.value,
    description: form.description.value,
    categoria: form.categoria.value // 👈 AQUI agregas la nueva línea
  };

  if (editingId) {
    await fetch(`${API_URL}/${editingId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
  } else {
    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
  }

  form.reset();
  editingId = null;
  loadProducts();
});

// 🟡 Editar producto
async function editProduct(id) {
  const res = await fetch(`${API_URL}`);
  const products = await res.json();
  const p = products.find(prod => prod._id === id);

  form.name.value = p.name;
  form.price.value = p.price;
  form.stock.value = p.stock;
  form.image.value = p.image;
  form.description.value = p.description;
  form.categoria.value = p.categoria || "general"; // 👈 también agregas esto para que cargue la categoría al editar
  editingId = id;
}

// 🔴 Eliminar producto
async function deleteProduct(id) {
  if (!confirm("¿Seguro que deseas eliminar este producto?")) return;
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  loadProducts();
}

// 🔄 Cancelar edición
cancelBtn.addEventListener("click", () => {
  editingId = null;
  form.reset();
});

loadProducts();
