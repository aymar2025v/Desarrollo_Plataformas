document.addEventListener('DOMContentLoaded', () => {
  const contenedor = document.getElementById('galeriaDestinos');
  const botones = document.querySelectorAll('.filtro-btn');
  let destinos = [];

  // Cargar JSON
  fetch('js/data.json')
    .then(res => res.json())
    .then(data => {
      destinos = data.destinos;
      renderizarDestinos('todos');
    })
    .catch(err => {
      console.error('Error cargando destinos:', err);
      contenedor.innerHTML = '<p class="text-danger">Error al cargar destinos.</p>';
    });

  function renderizarDestinos(categoria) {
    if (!destinos.length) return;
    const filtrados = categoria === 'todos' 
      ? destinos 
      : destinos.filter(d => d.categoria === categoria);
    
    if (filtrados.length === 0) {
      contenedor.innerHTML = '<p class="text-center">No hay destinos en esta categoría.</p>';
      return;
    }

    contenedor.innerHTML = filtrados.map(d => `
      <div class="card h-100">
        <img src="${d.imagen}" class="card-img-top" alt="${d.nombre}" style="height: 200px; object-fit: cover;">
        <div class="card-body">
          <h5 class="card-title">${d.nombre}</h5>
          <p class="card-text">${d.descripcion}</p>
          <span class="badge bg-secondary">${d.categoria}</span>
        </div>
      </div>
    `).join('');
  }

  // Eventos de filtro
  botones.forEach(btn => {
    btn.addEventListener('click', () => {
      // Actualizar estilo de botones
      botones.forEach(b => b.classList.replace('btn-primary', 'btn-outline-primary'));
      btn.classList.replace('btn-outline-primary', 'btn-primary');
      // Filtrar
      renderizarDestinos(btn.dataset.categoria);
    });
  });
});