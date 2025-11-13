// cart.js
function addToCart(id, name, price, image) {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ id, name, price, image, quantity: 1 });
  }

  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
  renderCart(); // 🔥 <--- ESTA LÍNEA ES LA CLAVE (actualiza el panel del carrito al instante)
}

// Actualiza el contador del ícono del carrito
function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const countElement = document.getElementById('cart-count');
  if (countElement) countElement.textContent = count;
}

// Renderiza el carrito dentro del modal o panel lateral
function renderCart() {
  const cartContainer = document.getElementById('cart-items') || document.getElementById('cart-container');
  const totalElement = document.getElementById('cart-total');
  const cart = JSON.parse(localStorage.getItem('cart')) || [];

  if (!cartContainer) return;

  if (cart.length === 0) {
    cartContainer.innerHTML = '<p class="text-muted">Tu carrito está vacío.</p>';
    if (totalElement) totalElement.textContent = '0';
    return;
  }

  let total = 0;
  cartContainer.innerHTML = cart.map(item => {
    total += item.price * item.quantity;
    return `
      <div class="d-flex align-items-center mb-3">
        <img src="${item.image}" alt="${item.name}" class="me-2 rounded" style="width:60px;height:60px;object-fit:cover;">
        <div class="flex-grow-1">
          <h6 class="mb-0">${item.name}</h6>
          <small>$${item.price.toLocaleString()} x ${item.quantity}</small>
        </div>
        <button class="btn btn-sm btn-outline-danger" onclick="removeFromCart('${item.id}')">🗑️</button>
      </div>
    `;
  }).join('');

  if (totalElement) totalElement.textContent = total.toLocaleString();
}

// Elimina un producto del carrito
function removeFromCart(id) {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  cart = cart.filter(item => item.id !== id);
  localStorage.setItem('cart', JSON.stringify(cart));
  renderCart();
  updateCartCount();
}

// Finalizar compra
function checkout() {
  alert('Gracias por tu compra 🩷');
  localStorage.removeItem('cart');
  renderCart();
  updateCartCount();
}

// Inicializa
document.addEventListener('DOMContentLoaded', () => {
  updateCartCount();
  renderCart();
});
