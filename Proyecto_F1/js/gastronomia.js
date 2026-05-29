// Esperar a que el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
  // Seleccionar el contenedor donde pondremos las cards
  const contenedor = document.querySelector('#contenedorGastronomia');
  
  // Si no existe el contenedor, lo creamos dentro del main
  if (!contenedor) {
    const main = document.querySelector('main');
    const div = document.createElement('div');
    div.id = 'contenedorGastronomia';
    div.className = 'row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4';
    main.appendChild(div);
  }
  
  const gridContainer = document.querySelector('#contenedorGastronomia');
  
  // Cargar el archivo JSON local
  fetch('js/data.json')
    .then(response => response.json())
    .then(data => {
      // data.gastronomia es el arreglo de platos
      const platos = data.gastronomia;
      
      // Generar las cards
      platos.forEach(plato => {
        const col = document.createElement('div');
        col.className = 'col';
        
        col.innerHTML = `
          <div class="card h-100" data-id="${plato.id}">
            <img src="${plato.imagen}" class="card-img-top" alt="${plato.nombre}" style="height: 200px; object-fit: cover;">
            <div class="card-body">
              <h5 class="card-title">${plato.nombre}</h5>
              <p class="card-text">${plato.descripcion || 'Plato típico de Puno'}</p>
              <button class="btn btn-primary btn-detalle" data-bs-toggle="modal" data-bs-target="#modalGastronomia">Ver receta</button>
            </div>
          </div>
        `;
        
        gridContainer.appendChild(col);
        
        // Asignar evento al botón después de crearlo
        const btn = col.querySelector('.btn-detalle');
        btn.addEventListener('click', function() {
          // Llenar el modal con los datos del plato
          document.getElementById('modalTitulo').innerText = plato.nombre;
          
          let contenidoModal = `<strong>Ingredientes:</strong><br>`;
          if (plato.ingredientes && Array.isArray(plato.ingredientes)) {
            contenidoModal += `<ul>${plato.ingredientes.map(i => `<li>${i}</li>`).join('')}</ul>`;
          } else {
            contenidoModal += `<p>${plato.ingredientes || 'No especificados'}</p>`;
          }
          
          contenidoModal += `<strong>Preparación:</strong><br><p>${plato.preparacion || 'Información no disponible'}</p>`;
          
          document.getElementById('modalCuerpo').innerHTML = contenidoModal;
        });
      });
    })
    .catch(error => {
      console.error('Error cargando el JSON:', error);
      gridContainer.innerHTML = '<p class="text-danger">No se pudieron cargar los datos gastronómicos.</p>';
    });
});