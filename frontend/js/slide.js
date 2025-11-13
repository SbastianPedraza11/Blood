async function cargarNuevaColeccion() {
  try {
    const res = await fetch("http://localhost:5000/api/products");
    const products = await res.json();

    // Filtrar solo los de categoría "nueva-coleccion"
    const nuevaColeccion = products.filter(p => p.categoria === "nueva-coleccion");

    // Seleccionar el contenedor del carrusel
    const carousel = document.querySelector("#carouselNuevaColeccion .carousel-inner");
    carousel.innerHTML = "";

    // Crear los slides dinámicos
    for (let i = 0; i < nuevaColeccion.length; i += 4) {
      const grupo = nuevaColeccion.slice(i, i + 4);
      const activeClass = i === 0 ? "active" : "";

      const slide = `
        <div class="carousel-item ${activeClass}">
          <div class="row justify-content-center">
            ${grupo.map(p => `
              <div class="col-10 col-md-3 position-relative product-card text-center">
                <img src="${p.image}" alt="${p.name}" class="img-fluid rounded shadow-sm">
                <span class="badge-new">Nuevo</span>
                <div class="product-info text-center mt-2">
                  <p class="product-name fw-bold">${p.name}</p>
                  <p class="product-price text-muted">$${p.price.toLocaleString()}</p>
                  <button 
                    class="btn btn-dark btn-sm mt-2" 
                    onclick="addToCart('${p._id}', '${p.name}', ${p.price}, '${p.image}')">
                    Agregar al carrito 🛒
                  </button>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      `;
      carousel.innerHTML += slide;
    }

    if (nuevaColeccion.length === 0) {
      carousel.innerHTML = `<p class="text-center text-muted my-4">No hay productos en la nueva colección.</p>`;
    }

  } catch (error) {
    console.error("Error cargando nueva colección:", error);
  }
}

cargarNuevaColeccion();

