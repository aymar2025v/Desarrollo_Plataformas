

// main.js - Modo oscuro con localStorage
document.addEventListener('DOMContentLoaded', function() {
  const btn = document.getElementById('modoOscuroBtn');
  
  // Verificar si hay una preferencia guardada
  const temaGuardado = localStorage.getItem('tema');
  if (temaGuardado === 'oscuro') {
    document.body.setAttribute('data-theme', 'dark');
  }
  
  // Acción al hacer clic en el botón
  btn.addEventListener('click', function() {
    const esOscuro = document.body.hasAttribute('data-theme');
    if (esOscuro) {
      document.body.removeAttribute('data-theme');
      localStorage.setItem('tema', 'claro');
    } else {
      document.body.setAttribute('data-theme', 'dark');
      localStorage.setItem('tema', 'oscuro');
    }
  });

  // Resaltar enlace activo en el navbar
  const ruta = window.location.pathname.split('/').pop();
  document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
    if (link.getAttribute('href') === ruta) {
      link.classList.add('active');
    }
  });


  // Dentro de document.addEventListener('DOMContentLoaded', function() { ... })
  // Después del código del modo oscuro, agrega esto:

  // Mapa Leaflet
  if (document.getElementById('mapaPuno')) {
    const map = L.map('mapaPuno').setView([-15.8402, -70.0219], 8); // Centro en Puno
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    // Marcadores de lugares turísticos
    const lugares = [
      { nombre: "Lago Titicaca", coords: [-15.827, -69.974], popup: "El lago navegable más alto del mundo" },
      { nombre: "Islas Uros", coords: [-15.823, -69.969], popup: "Islas flotantes de totora" },
      { nombre: "Taquile", coords: [-15.775, -69.684], popup: "Isla conocida por sus textiles" },
      { nombre: "Sillustani", coords: [-15.795, -70.131], popup: "Chullpas funerarias" },
      { nombre: "Cutimbo", coords: [-16.000, -70.000], popup: "Sitio arqueológico con chullpas" },
      { nombre: "Lampa", coords: [-15.364, -70.365], popup: "La ciudad rosa del altiplano" }
    ];

    lugares.forEach(lugar => {
      L.marker(lugar.coords).addTo(map).bindPopup(`<b>${lugar.nombre}</b><br>${lugar.popup}`);
    });
  }


});