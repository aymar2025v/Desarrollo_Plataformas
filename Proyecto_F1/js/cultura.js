document.addEventListener('DOMContentLoaded', function() {
  const contenedorAcordeon = document.querySelector('#acordeonCultural');
  if (!contenedorAcordeon) return;

  fetch('js/data.json')
    .then(res => res.json())
    .then(data => {
      const festividades = data.festividades;
      if (!festividades || festividades.length === 0) {
        contenedorAcordeon.innerHTML = '<p class="text-warning">No hay festividades cargadas.</p>';
        return;
      }

      let acordeonHTML = '';
      festividades.forEach((fest, index) => {
        const itemId = `item${index}`;
        const expanded = index === 0 ? 'true' : 'false';
        const showCollapse = index === 0 ? 'show' : '';

        acordeonHTML += `
          <div class="accordion-item">
            <h2 class="accordion-header">
              <button class="accordion-button ${index !== 0 ? 'collapsed' : ''}" type="button" data-bs-toggle="collapse" data-bs-target="#${itemId}" aria-expanded="${expanded}">
                ${fest.titulo} ${fest.fecha ? `(${fest.fecha})` : ''}
              </button>
            </h2>
            <div id="${itemId}" class="accordion-collapse collapse ${showCollapse}" data-bs-parent="#acordeonCultural">
              <div class="accordion-body">
                <img src="${fest.imagen || 'assets/img/default.jpg'}" class="img-fluid mb-3" style="max-height: 200px;" alt="${fest.titulo}">
                <p>${fest.descripcion}</p>
                ${fest.danzas ? `<strong>Danzas típicas:</strong> ${fest.danzas}` : ''}
              </div>
            </div>
          </div>
        `;
      });

      contenedorAcordeon.innerHTML = acordeonHTML;
    })
    .catch(err => {
      console.error('Error cargando JSON:', err);
      contenedorAcordeon.innerHTML = '<p class="text-danger">Error al cargar datos culturales.</p>';
    });
});