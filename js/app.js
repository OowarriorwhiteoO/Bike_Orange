// Bike Orange Tour - prototipo ENE (AIEP)
// aqui va la logica: cambio de perfil, recorrido con paradas y la reserva

// rutas de prueba para cada perfil (RF-01, RF-06)
// despues la idea es traerlas desde una BD
const routesData = {
  turista: [
    {
      name: "Circuito Patrimonial Santiago Centro",
      badge: "Imperdible • 4 Hitos Interactivos",
      meta: "8.5 km • 1h 30m • Operador: Bike Orange",
      stops: [
        "🎧 Plaza de Armas: Audioguía histórica (2 min) + Trivia",
        "📸 Palacio de La Moneda: Desafío fotográfico interactivo",
        "🌳 Cerro Santa Lucía: Mirador y datos culturales"
      ]
    },
    {
      name: "Ruta Parques y Costanera",
      badge: "Ciclovía Segura • Libre",
      meta: "11 km • 2h • Operador: Santiago BiciPatrimonio",
      stops: [
        "🎧 Parque Forestal: Museo de Bellas Artes",
        "☕ Barrio Lastarria: Parada gastronómica sugerida",
        "🌿 Parque Bicentenario: Cierre ecológico"
      ]
    }
  ],
  ciudadano: [
    {
      name: "Santiago Oculto: Murales y Cafés",
      badge: "Rompe-Rutina • Descubrimiento",
      meta: "7 km • 1h 15m • Operador: Bike Orange",
      stops: [
        "🎨 Barrio Yungay: Mapa de murales y arquitectura",
        "🎧 Pasaje Adriana Cousiño: Historia desconocida",
        "☕ Café independiente con 15% dcto. ciclista"
      ]
    },
    {
      name: "Ruta Sorpresa de Fin de Semana",
      badge: "Modo Aleatorio • Nuevo Barrio",
      meta: "9 km • 1h 45m • Operador: Andes Pedal Urbano",
      stops: [
        "🧭 Barrio Italia: Galerías y diseño local",
        "🚲 Ciclovía Pocuro: Tramo recreativo",
        "🌳 Parque Inés de Suárez: Punto de encuentro"
      ]
    }
  ]
};

// parte en turista
let currentProfile = 'turista';

// cambia entre turista y ciudadano, marca el boton y oculta el tour si habia uno abierto
function setProfile(profile) {
  currentProfile = profile;
  document.getElementById('btnTurista').classList.toggle('active', profile === 'turista');
  document.getElementById('btnCiudadano').classList.toggle('active', profile === 'ciudadano');
  document.getElementById('activeTour').classList.remove('show');
  renderRoutes();
}

// dibuja las tarjetas de rutas segun el perfil
function renderRoutes() {
  const container = document.getElementById('routesContainer');
  container.innerHTML = routesData[currentProfile].map((route, index) => `
    <div class="card">
      <span class="badge">${route.badge}</span>
      <h3>${route.name}</h3>
      <div class="meta">${route.meta}</div>
      <button class="btn" onclick="startTour(${index})">Iniciar Recorrido Interactivo</button>
      <button class="btn btn-outline" onclick="openModal('${route.name}')">Reservar Bicicleta</button>
    </div>
  `).join('');
}

// muestra el panel del recorrido con las paradas (RF-02 y RF-03)
// el GPS por ahora es simulado
function startTour(index) {
  const route = routesData[currentProfile][index];
  document.getElementById('tourTitle').innerText = route.name;
  document.getElementById('tourStops').innerHTML = route.stops
    .map(stop => `<div class="stop">${stop}</div>`)
    .join('');
  document.getElementById('activeTour').classList.add('show');
}

// abre el modal de reserva con el nombre de la ruta (RF-04)
function openModal(routeName) {
  document.getElementById('modalRouteName').innerText = "Ruta: " + routeName;
  document.getElementById('reserveModal').classList.add('show');
}

function closeModal() {
  document.getElementById('reserveModal').classList.remove('show');
}

// por ahora solo muestra un alert, falta conectarlo al backend
function confirmBooking() {
  const operator = document.getElementById('operatorSelect').value;
  alert("¡Reserva confirmada con " + operator + "! Recibirás tu código QR para retirar la bicicleta.");
  closeModal();
}

// carga las rutas apenas abre la pagina
renderRoutes();
