document.addEventListener('DOMContentLoaded', function() {
  const form = document.getElementById('itinerarioForm');
  const resultadoDiv = document.getElementById('resultadoItinerario');

  form.addEventListener('submit', function(event) {
    event.preventDefault();
    
    // Obtener valores
    const nombre = document.getElementById('nombre').value.trim();
    const dias = parseInt(document.getElementById('dias').value);
    const personas = parseInt(document.getElementById('personas').value);
    const presupuestoDiario = parseFloat(document.getElementById('presupuesto').value);
    
    // Validaciones
    if (nombre === '') {
      mostrarAlerta('Por favor ingresa tu nombre', 'danger');
      return;
    }
    if (isNaN(dias) || dias < 1) {
      mostrarAlerta('Los días deben ser al menos 1', 'danger');
      return;
    }
    if (isNaN(personas) || personas < 1) {
      mostrarAlerta('El número de personas debe ser al menos 1', 'danger');
      return;
    }
    if (isNaN(presupuestoDiario) || presupuestoDiario < 50) {
      mostrarAlerta('El presupuesto diario mínimo es S/ 50', 'danger');
      return;
    }
    
    // Cálculo total
    const total = presupuestoDiario * dias * personas;
    
    // Generar itinerario básico
    let itinerarioHTML = `<div class="alert alert-success">
      <h4>¡Gracias ${nombre}!</h4>
      <p>Para ${personas} persona(s) durante ${dias} día(s):</p>
      <p><strong>Presupuesto total estimado: S/ ${total.toFixed(2)}</strong></p>
      <hr>
      <h5>Sugerencia de itinerario:</h5>
      <ul>`;
    
    const destinos = [
      'Día 1: Llegada y paseo por el Lago Titicaca',
      'Día 2: Visita a las Islas Flotantes de los Uros y Taquile',
      'Día 3: Recorrido por Sillustani y Cutimbo',
      'Día 4: Disfruta de la gastronomía local (cuy, trucha)',
      'Día 5: Participa en la festividad de la Candelaria (si es febrero)'
    ];
    
    for (let i = 0; i < dias && i < destinos.length; i++) {
      itinerarioHTML += `<li>${destinos[i]}</li>`;
    }
    if (dias > destinos.length) {
      itinerarioHTML += `<li>Días adicionales: explora Lampa o relájate en el altiplano</li>`;
    }
    
    itinerarioHTML += `</ul><button class="btn btn-sm btn-secondary" onclick="location.reload()">Nuevo cálculo</button></div>`;
    
    resultadoDiv.innerHTML = itinerarioHTML;
    
    // Limpiar alertas anteriores
    const existingAlerts = document.querySelectorAll('.alert-danger');
    existingAlerts.forEach(alert => alert.remove());
  });
  
  function mostrarAlerta(mensaje, tipo) {
    // Eliminar alerta anterior si existe
    const alertaExistente = document.querySelector('.alert-danger');
    if (alertaExistente) alertaExistente.remove();
    
    const alerta = document.createElement('div');
    alerta.className = `alert alert-${tipo} mt-3`;
    alerta.textContent = mensaje;
    form.parentNode.insertBefore(alerta, form.nextSibling);
    
    setTimeout(() => alerta.remove(), 3000);
  }
});