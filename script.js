/* =====================================================
   1. PERSONALIZA TU INVITACIÓN DE NOCHEBUENA AQUÍ
   ===================================================== */
const CONFIG = {
  // Paleta fija: Clásico cálido
  tema: "clasico",

  // Textos principales
  tituloPrincipal: "Feliz Navidad",
  subtitulo: "Reunión Familiar de Nochebuena · 24 de Diciembre",
  subtituloRegalo: "Nochebuena en Familia · 24 de Dic",
  etiquetaCarta: "INVITACIÓN FAMILIAR DE NOCHEBUENA",

  // Fecha y hora del evento (formato AAAA-MM-DDTHH:MM:SS para la cuenta regresiva)
  fechaObjetivo: "2026-12-24T20:00:00",

  // Detalles que aparecen en la tarjeta de invitación
  evento: {
    fecha: "Jueves 24 de diciembre de 2026",
    hora: "8:00 PM",
    lugar: "Casa de: Papá Julio y Mamá Toribia",
    detalleExtraTitulo: "Color familiar, dulces y regalos",
    detalleExtra: "Ven vestido del color de tu familia, trae 30 unidades de alguna golosina de ese color y tu obsequio para el Intercambio de regalos 2026 🍬🎁"
  },

  // Firma al final de la carta
  firma: "Con todo nuestro cariño, ¡los esperamos! ✨",

  // Nombre de la canción si agregas musica.mp3 o chuntunquis.mp3 en esta carpeta
  cancion: "Chuntunquis de mi tierra · Nueva Vida y Misión de Fe",

  // Mensaje de la invitación (100 % familiar)
  carta: [
    "Llega la noche más especial del año y nuestra mayor alegría es celebrarla unidos como familia. Los esperamos en casa de Papá Julio y Mamá Toribia para compartir una Nochebuena llena de abrazos, risas y buenos deseos.",
    "Recuerden venir vestidos con el color asignado a su familia y traer su obsequio preparado para nuestro esperado Intercambio de regalos 2026 (pueden revisar ambas listas aquí mismo).",
    "Además, cada persona deberá traer 30 unidades de alguna golosina del color asignado a su familia, para que al final de la noche todos nos llevemos nuestra propia bolsita de dulces. 🍬✨",
    "¡Nada se compara con celebrar juntos el 24 de diciembre! Los esperamos con el corazón abierto."
  ],

  // Colores de vestimenta por familia (costado izquierdo de la carta)
  coloresFamilias: [
    { color: "Rojo",     hex: "#e63946", familia: "Familia Pahe Urquiola" },
    { color: "Morado",   hex: "#a855f7", familia: "Familia Quispe Pahe" },
    { color: "Celeste",  hex: "#38bdf8", familia: "Familia Victor y Jenny" },
    { color: "Azul",     hex: "#2563eb", familia: "Familia Rudy y Suelen" },
    { color: "Amarillo", hex: "#facc15", familia: "Familia Rondo Pahe" },
    { color: "Verde",    hex: "#22c55e", familia: "Familia Huanca Pahe" },
    { color: "Naranja",  hex: "#fb923c", familia: "Familia Paucara Pahe" }
  ],

  // Sorteo Intercambio 2026 (costado derecho de la carta: izquierda regala a derecha)
  intercambio2026: [
    ["Julio", "Esmeralda"],
    ["Toribia", "Rudy"],
    ["Bladimir", "Rene"],
    ["Roberto", "Ruby"],
    ["Rene", "Luis"],
    ["Leo", "Jenny"],
    ["Diana", "Carmen"],
    ["Estefany", "Jade"],
    ["Celeste", "Franco"],
    ["Victor", "Cory"],
    ["Jenny", "Roger"],
    ["Esmeralda", "Toribia"],
    ["Jade", "Estefany"],
    ["Ruby", "Suelen"],
    ["Rudy", "Brayan"],
    ["Suelen", "Victor"],
    ["Roger", "Liang"],
    ["Arminda", "Julio"],
    ["Brayan", "Abel"],
    ["Miranda", "Ruben"],
    ["Jessica", "Roberto"],
    ["Rodolfo", "Bladimir"],
    ["Cory", "Arminda"],
    ["Ruben", "Diana"],
    ["Liang", "Miranda"],
    ["Abel", "Leo"],
    ["Carmen", "Jessica"],
    ["Luis", "Rodolfo"],
    ["Franco", "Celeste"]
  ],

  // Escena sorpresa: programa de la noche
  tituloSorpresa: "Nuestra Nochebuena ✨",
  programa: [
    { ico: "🥂", titulo: "8:00 PM · Bienvenida en familia", desc: "Nos reunimos en casa de Papá Julio y Mamá Toribia con fotos en familia por color." },
    { ico: "🍽️", titulo: "9:30 PM · Cena de Nochebuena", desc: "Compartimos la mesa y los sabores tradicionales de Navidad." },
    { ico: "🎁", titulo: "11:00 PM · Intercambio de regalos", desc: "Entrega de obsequios, risas y momentos inolvidables." },
    { ico: "🎄", titulo: "12:00 AM · ¡Feliz Navidad!", desc: "Brindis de medianoche y abrazos para toda la familia." }
  ],
  notaSorpresa: "Que la paz y el amor de esta Nochebuena bendigan a toda nuestra familia ✨🎄"
};

/* =====================================================
   2. PALETAS 3D Y PERSONALIZACIÓN POR ENLACE (?para=...)
   ===================================================== */
const PALETAS_3D = {
  nocturno: {
    fondo: 0x050812,
    hojasA: "#22a85b",
    hojasB: "#0b4223",
    nucleo: 0x051c0f,
    guirnalda: "#ffd666",
    esferas: ["#ff3b5c", "#f6c95b", "#fff3c4", "#ff6b8b"],
    baseA: "#fff2c2",
    baseB: "#f6c95b",
    baseC: "#5c1123",
    textoA: "#ffe082",
    textoB: "#ff9eb5",
    fuegos: ["#f6c95b", "#fff2c2", "#ff3b5c", "#ffffff", "#4ade80"]
  },
  clasico: {
    fondo: 0x061710,
    hojasA: "#27b865",
    hojasB: "#0d4a28",
    nucleo: 0x062112,
    guirnalda: "#ffd24d",
    esferas: ["#e63946", "#f3c64f", "#fff4cc", "#ff7b54"],
    baseA: "#fff3c7",
    baseB: "#d62828",
    baseC: "#14452b",
    textoA: "#ffe28a",
    textoB: "#ffb3a7",
    fuegos: ["#f3c64f", "#e63946", "#fff3c7", "#38b000", "#ffffff"]
  },
  invierno: {
    fondo: 0x050e1f,
    hojasA: "#7ad5ff",
    hojasB: "#1c5794",
    nucleo: 0x092140,
    guirnalda: "#ffffff",
    esferas: ["#ffffff", "#7dd3fc", "#38bdf8", "#e0f2fe"],
    baseA: "#ffffff",
    baseB: "#7dd3fc",
    baseC: "#123463",
    textoA: "#ffffff",
    textoB: "#93dcff",
    fuegos: ["#ffffff", "#c7ecff", "#58b8ff", "#93c5fd", "#e0f2fe"]
  }
};

const $ = id => document.getElementById(id);
const params = new URLSearchParams(window.location.search);
const invitado = (params.get("para") || "").trim().slice(0, 48);
const temaUrl = (params.get("tema") || "").trim().toLowerCase();
let temaActual = PALETAS_3D[temaUrl] ? temaUrl : (PALETAS_3D[CONFIG.tema] ? CONFIG.tema : "nocturno");

function normalizar(str) {
  return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}

function activarClickYTeclado(el, handler) {
  el.addEventListener("click", handler);
  el.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handler(e);
    }
  });
}

// Poblar textos iniciales y las dos listas laterales de la carta
function inicializarTextos() {
  document.title = invitado
    ? `Invitación de Nochebuena para ${invitado} 🎄`
    : `${CONFIG.tituloPrincipal} · ${CONFIG.subtitulo}`;

  $("para").textContent = invitado ? `Para: ${invitado} 🎄` : "Para nuestra familia 🎄";
  $("subRegalo").textContent = CONFIG.subtituloRegalo;
  $("tituloPrincipal").textContent = CONFIG.tituloPrincipal;
  $("subtituloEvento").textContent = invitado
    ? `${invitado}, te esperamos · 24 de Diciembre`
    : CONFIG.subtitulo;

  $("etiquetaEvento").textContent = CONFIG.etiquetaCarta;
  $("saludo").textContent = invitado ? `¡Hola, ${invitado}!` : "¡Querida familia!";

  const contTexto = $("texto");
  contTexto.textContent = "";
  CONFIG.carta.forEach(parrafo => {
    const p = document.createElement("p");
    p.textContent = parrafo;
    contTexto.appendChild(p);
  });

  $("detFecha").textContent = CONFIG.evento.fecha;
  $("detHora").textContent = CONFIG.evento.hora;
  $("detLugar").textContent = CONFIG.evento.lugar;
  if (CONFIG.evento.detalleExtra) {
    $("detExtraTitulo").textContent = CONFIG.evento.detalleExtraTitulo || "Detalle";
    $("detExtra").textContent = CONFIG.evento.detalleExtra;
  } else {
    $("filaDetalleExtra").classList.add("oculto");
  }

  $("firma").textContent = CONFIG.firma;

  // Decoración superior de la carta (estrella navideña)
  let rayos = "";
  for (let i = 0; i < 8; i++) {
    const largo = i % 2 === 0 ? 4 : 18;
    rayos += `<path d="M50 ${largo} L55 44 L45 44 Z" fill="${i % 2 ? "#e5b749" : "#f6c95b"}" transform="rotate(${i * 45} 50 50)"/>`;
  }
  $("cartaDecoracion").innerHTML = `
    <svg class="carta-estrella-svg" viewBox="0 0 100 100">
      ${rayos}
      <circle cx="50" cy="50" r="11" fill="#fff6cc"/>
    </svg>`;

  renderizarFamilias();
  renderizarIntercambio("");
}

function renderizarFamilias() {
  const ul = $("listaFamilias");
  ul.textContent = "";
  CONFIG.coloresFamilias.forEach(item => {
    const li = document.createElement("li");
    li.className = "item-familia";

    const badge = document.createElement("span");
    badge.className = "color-badge";
    badge.style.backgroundColor = item.hex;
    badge.style.color = item.hex;

    const info = document.createElement("div");
    info.className = "familia-info";
    const fam = document.createElement("strong");
    fam.textContent = item.familia;
    const col = document.createElement("span");
    col.textContent = `Color: ${item.color}`;
    col.style.color = item.hex;

    info.append(fam, col);
    li.append(badge, info);
    ul.appendChild(li);
  });
}

function renderizarIntercambio(filtro) {
  const ul = $("listaIntercambio");
  ul.textContent = "";
  const q = normalizar(filtro || "");
  const invNorm = normalizar(invitado);

  const filtrados = CONFIG.intercambio2026.filter(([da, recibe]) => {
    if (!q) return true;
    return normalizar(da).includes(q) || normalizar(recibe).includes(q);
  });

  if (!filtrados.length) {
    const vacio = document.createElement("li");
    vacio.className = "intercambio-vacio";
    vacio.textContent = "No se encontró ese nombre.";
    ul.appendChild(vacio);
    return;
  }

  filtrados.forEach(([da, recibe]) => {
    const li = document.createElement("li");
    li.className = "item-intercambio";
    if (invNorm && (normalizar(da) === invNorm || normalizar(da).includes(invNorm))) {
      li.classList.add("destacado");
    }

    const sDa = document.createElement("span");
    sDa.className = "da";
    sDa.textContent = da;

    const sFlecha = document.createElement("span");
    sFlecha.className = "flecha";
    sFlecha.textContent = "→";

    const sRecibe = document.createElement("span");
    sRecibe.className = "recibe";
    sRecibe.textContent = recibe;

    li.append(sDa, sFlecha, sRecibe);
    ul.appendChild(li);
  });
}

$("buscarIntercambio").addEventListener("input", e => {
  renderizarIntercambio(e.target.value);
});

inicializarTextos();

/* =====================================================
   3. CUENTA REGRESIVA EN VIVO HACIA EL 24 DE DICIEMBRE
   ===================================================== */
function actualizarCuentaRegresiva() {
  const destino = new Date(CONFIG.fechaObjetivo).getTime();
  const diff = destino - Date.now();

  if (Number.isNaN(destino) || diff <= 0) {
    $("countdown").classList.add("oculto");
    $("cdMensaje").textContent = "🎄 ¡Llegó la Nochebuena! ¡Feliz Navidad! ✨";
    $("cdMensaje").classList.remove("oculto");
    return;
  }

  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff / 3600000) % 24);
  const m = Math.floor((diff / 60000) % 60);
  const s = Math.floor((diff / 1000) % 60);
  const pad = n => String(n).padStart(2, "0");

  $("cdDias").textContent = pad(d);
  $("cdHoras").textContent = pad(h);
  $("cdMin").textContent = pad(m);
  $("cdSeg").textContent = pad(s);
}
actualizarCuentaRegresiva();
setInterval(actualizarCuentaRegresiva, 1000);

/* =====================================================
   4. MUNDO 3D NAVIDEÑO (Árbol nítido sin luna + Grinch y Max)
   ===================================================== */
function crearMundoNavidad3D(temaInicial) {
  let pal = PALETAS_3D[temaInicial];

  const escena = new THREE.Scene();
  escena.fog = new THREE.FogExp2(pal.fondo, 0.025);

  const camara = new THREE.PerspectiveCamera(48, innerWidth / innerHeight, 0.1, 300);
  const esCelular = innerWidth / innerHeight < 0.85 || innerWidth < 768;
  camara.position.set(0, esCelular ? 2.2 : 2.6, esCelular ? 15.2 : 11.4);

  const render = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
  render.setPixelRatio(Math.min(devicePixelRatio, esCelular ? 2 : 2));
  render.setSize(innerWidth, innerHeight);
  render.setClearColor(pal.fondo);
  render.domElement.className = "webgl-bg";
  document.body.prepend(render.domElement);

  const controles = new THREE.OrbitControls(camara, render.domElement);
  controles.target.set(0, esCelular ? -0.15 : -0.1, 0);
  controles.enableDamping = true;
  controles.enablePan = false;
  controles.minDistance = 5.5;
  controles.maxDistance = 22;
  controles.autoRotate = true;
  controles.autoRotateSpeed = 0.5;

  // Luces para dar reflejo real a las esferas 3D y regalos
  escena.add(new THREE.AmbientLight(0xdce8ff, 0.65));
  const luzEstrella = new THREE.PointLight(0xffe184, 2.4, 15);
  luzEstrella.position.set(0, 3.0, 0.6);
  escena.add(luzEstrella);
  const luzFrente = new THREE.DirectionalLight(0xfff4dc, 1.05);
  luzFrente.position.set(3, 4.5, 6);
  escena.add(luzFrente);

  function texturaRadial(colores, tam = 128) {
    const c = document.createElement("canvas");
    c.width = c.height = tam;
    const g = c.getContext("2d");
    const m = tam / 2;
    const grad = g.createRadialGradient(m, m, 0, m, m, m);
    colores.forEach(([p, col]) => grad.addColorStop(p, col));
    g.fillStyle = grad;
    g.fillRect(0, 0, tam, tam);
    const tex = new THREE.CanvasTexture(c);
    tex.anisotropy = 4;
    return tex;
  }

  // Textura de brillito SÚPER NÍTIDO (punto cristalino definido, nada borroso)
  function texturaBrillitoNitido() {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const g = c.getContext("2d");
    // Halo muy contenido y limpio
    const grad = g.createRadialGradient(64, 64, 0, 64, 64, 52);
    grad.addColorStop(0, "rgba(255,255,255,1)");
    grad.addColorStop(0.24, "rgba(255,255,255,0.95)");
    grad.addColorStop(0.45, "rgba(255,255,255,0.28)");
    grad.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = grad;
    g.fillRect(0, 0, 128, 128);
    // Centro sólido ultra nítido
    g.fillStyle = "#ffffff";
    g.beginPath();
    g.arc(64, 64, 15, 0, Math.PI * 2);
    g.fill();
    const tex = new THREE.CanvasTexture(c);
    tex.anisotropy = 4;
    return tex;
  }

  // Textura de chispa/estrella de 4 puntas muy afilada para las lucecitas y guirnalda
  function texturaChispaNitida() {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const g = c.getContext("2d");
    g.translate(64, 64);
    const grad = g.createRadialGradient(0, 0, 0, 0, 0, 48);
    grad.addColorStop(0, "rgba(255,255,255,1)");
    grad.addColorStop(0.25, "rgba(255,255,255,0.6)");
    grad.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = grad;
    g.beginPath(); g.arc(0, 0, 48, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#ffffff";
    g.beginPath();
    g.moveTo(0, -56); g.quadraticCurveTo(3, -3, 56, 0);
    g.quadraticCurveTo(3, 3, 0, 56);
    g.quadraticCurveTo(-3, 3, -56, 0);
    g.quadraticCurveTo(-3, -3, 0, -56);
    g.closePath();
    g.fill();
    const tex = new THREE.CanvasTexture(c);
    tex.anisotropy = 4;
    return tex;
  }

  function texturaEstrella(color) {
    const c = document.createElement("canvas");
    c.width = c.height = 256;
    const g = c.getContext("2d");
    g.translate(128, 128);
    g.fillStyle = color;
    g.shadowColor = color;
    g.shadowBlur = 24;
    g.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 ? 36 : 96;
      const a = -Math.PI / 2 + i * Math.PI / 5;
      g.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    g.closePath();
    g.fill();
    // Centro más brillante y definido
    g.shadowBlur = 0;
    g.fillStyle = "#ffffff";
    g.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 ? 18 : 48;
      const a = -Math.PI / 2 + i * Math.PI / 5;
      g.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    g.closePath();
    g.fill();
    const tex = new THREE.CanvasTexture(c);
    tex.anisotropy = 4;
    return tex;
  }

  const texNitido = texturaBrillitoNitido();
  const texChispa = texturaChispaNitida();
  const texNieve = texturaRadial([
    [0, "rgba(255,255,255,1)"],
    [0.35, "rgba(235,246,255,.85)"],
    [1, "rgba(200,230,255,0)"]
  ], 64);

  /* ---------- GRUPO PRINCIPAL DEL ÁRBOL DE BRILLITOS ULTRA NÍTIDOS ---------- */
  const grupoArbol = new THREE.Group();
  grupoArbol.position.y = -0.58; // encuadrado debajo del contador sin tapar la estrella
  escena.add(grupoArbol);

  // Núcleo interior oscuro y sutil para darle volumen sólido y contraste nítido a los brillitos
  const matNucleo = new THREE.MeshBasicMaterial({
    color: pal.nucleo,
    transparent: true,
    opacity: 0.72
  });
  const nucleoArbol = new THREE.Mesh(new THREE.ConeGeometry(1.92, 4.9, 28, 1, false), matNucleo);
  nucleoArbol.position.y = 0.25;
  grupoArbol.add(nucleoArbol);

  // 1) Follaje del árbol con 7 pisos escalonados y brillitos finos y súper nítidos
  const cantHojas = esCelular ? 5000 : 8200;
  const posHojas = new Float32Array(cantHojas * 3);
  const colHojas = new Float32Array(cantHojas * 3);
  const metaHojas = new Float32Array(cantHojas);
  const esPuntaHoja = new Uint8Array(cantHojas);

  const niveles = 7;
  for (let i = 0; i < cantHojas; i++) {
    const hNorm = Math.pow(Math.random(), 0.78);
    const nivelExacto = hNorm * niveles;
    const fracNivel = nivelExacto - Math.floor(nivelExacto);
    const perfilPiso = 0.62 + 0.45 * Math.pow(fracNivel, 0.85);
    const ang = Math.random() * Math.PI * 2;
    const ramasPorPiso = 7 + Math.floor(hNorm * 5);
    const ondaRama = 0.85 + 0.15 * Math.cos(ang * ramasPorPiso + Math.floor(nivelExacto) * 1.3);

    const radioBaseNivel = (0.12 + hNorm * 2.42) * perfilPiso * ondaRama;
    const prof = Math.pow(Math.random(), 0.36); // bien concentrado en la silueta exterior
    const r = radioBaseNivel * (0.35 + 0.65 * prof);
    const caida = prof * fracNivel * 0.22;
    const y = 2.98 - hNorm * 5.2 - caida + (Math.random() - 0.5) * 0.08;

    posHojas[i * 3] = Math.cos(ang) * r;
    posHojas[i * 3 + 1] = y;
    posHojas[i * 3 + 2] = Math.sin(ang) * r;
    metaHojas[i] = 1 - prof * 0.82;
    esPuntaHoja[i] = prof > 0.9 && Math.random() < 0.22 ? 1 : 0;
  }
  const geoHojas = new THREE.BufferGeometry();
  geoHojas.setAttribute("position", new THREE.BufferAttribute(posHojas, 3));
  geoHojas.setAttribute("color", new THREE.BufferAttribute(colHojas, 3));
  const matHojas = new THREE.PointsMaterial({
    size: esCelular ? 0.095 : 0.082,
    map: texNitido,
    vertexColors: true,
    transparent: true,
    opacity: 0.96,
    alphaTest: 0.02,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });
  grupoArbol.add(new THREE.Points(geoHojas, matHojas));

  // 2) Doble guirnalda espiral luminosa súper fina y definida
  const cantGuirnalda = esCelular ? 1100 : 1700;
  const posGuir = new Float32Array(cantGuirnalda * 3);
  for (let i = 0; i < cantGuirnalda; i++) {
    const hebra = i % 2;
    const p = i / cantGuirnalda;
    const hNorm = 1 - p;
    const nivelExacto = hNorm * niveles;
    const fracNivel = nivelExacto - Math.floor(nivelExacto);
    const perfilPiso = 0.68 + 0.4 * Math.pow(fracNivel, 0.85);
    const radio = (0.14 + hNorm * 2.46) * perfilPiso + 0.07;
    const ang = p * Math.PI * 13 + hebra * Math.PI;
    const y = 2.95 - hNorm * 5.15 + Math.sin(p * Math.PI * 26) * 0.05;
    posGuir[i * 3] = Math.cos(ang) * radio + (Math.random() - 0.5) * 0.03;
    posGuir[i * 3 + 1] = y + (Math.random() - 0.5) * 0.03;
    posGuir[i * 3 + 2] = Math.sin(ang) * radio + (Math.random() - 0.5) * 0.03;
  }
  const geoGuir = new THREE.BufferGeometry();
  geoGuir.setAttribute("position", new THREE.BufferAttribute(posGuir, 3));
  const matGuir = new THREE.PointsMaterial({
    size: esCelular ? 0.11 : 0.098,
    map: texNitido,
    color: new THREE.Color(pal.guirnalda),
    transparent: true,
    opacity: 1,
    alphaTest: 0.02,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });
  grupoArbol.add(new THREE.Points(geoGuir, matGuir));

  // 3) Esferas 3D metálicas brillantes colgando en las ramas
  const esferasMesh3D = [];
  const geoEsfera = new THREE.SphereGeometry(0.118, 20, 20);
  const cantEsferasMesh = esCelular ? 38 : 48;
  for (let i = 0; i < cantEsferasMesh; i++) {
    const hNorm = 0.12 + (i / cantEsferasMesh) * 0.82;
    const nivelExacto = hNorm * niveles;
    const fracNivel = nivelExacto - Math.floor(nivelExacto);
    const perfilPiso = 0.66 + 0.42 * Math.pow(fracNivel, 0.85);
    const radio = (0.14 + hNorm * 2.42) * perfilPiso + 0.05;
    const ang = i * 2.39996;
    const y = 2.92 - hNorm * 5.12 - fracNivel * 0.12;

    const col = new THREE.Color(pal.esferas[i % pal.esferas.length]);
    const mat = new THREE.MeshStandardMaterial({
      color: col,
      emissive: col,
      emissiveIntensity: 0.28,
      roughness: 0.16,
      metalness: 0.82
    });
    const bola = new THREE.Mesh(geoEsfera, mat);
    bola.scale.setScalar(0.84 + (i % 3) * 0.18);
    bola.position.set(Math.cos(ang) * radio, y, Math.sin(ang) * radio);
    grupoArbol.add(bola);
    esferasMesh3D.push(bola);
  }

  // Lucecitas de estrella afilada titilando con nitidez entre las ramas
  const esferas3D = [];
  const cantLuces = esCelular ? 62 : 92;
  for (let i = 0; i < cantLuces; i++) {
    const hNorm = 0.06 + Math.random() * 0.9;
    const nivelExacto = hNorm * niveles;
    const fracNivel = nivelExacto - Math.floor(nivelExacto);
    const perfilPiso = 0.65 + 0.42 * Math.pow(fracNivel, 0.85);
    const radio = (0.14 + hNorm * 2.46) * perfilPiso + 0.08;
    const ang = Math.random() * Math.PI * 2;
    const y = 2.94 - hNorm * 5.15;
    const mat = new THREE.SpriteMaterial({
      map: texChispa,
      color: new THREE.Color(i % 2 === 0 ? "#fff6cc" : pal.esferas[i % pal.esferas.length]),
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const s = new THREE.Sprite(mat);
    s.position.set(Math.cos(ang) * radio, y, Math.sin(ang) * radio);
    s.userData = { idx: i, fase: Math.random() * 6.28, baseTam: 0.17 + Math.random() * 0.14 };
    grupoArbol.add(s);
    esferas3D.push(s);
  }

  // 4) Tronco y regalitos 3D con moño al pie del árbol
  const tronco = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.36, 0.82, 16),
    new THREE.MeshStandardMaterial({ color: 0x4d2d18, roughness: 0.9 })
  );
  tronco.position.y = -2.56;
  grupoArbol.add(tronco);

  const regalosBase = [
    { x: 1.08, z: 0.86, w: 0.58, h: 0.45, d: 0.58, col: 0xd92b4b, cin: 0xf6c95b, rot: 0.35 },
    { x: -1.16, z: 0.72, w: 0.62, h: 0.5, d: 0.5, col: 0x1e6f43, cin: 0xffd766, rot: -0.4 },
    { x: 0.18, z: 1.34, w: 0.5, h: 0.39, d: 0.5, col: 0xf6c95b, cin: 0xd92b4b, rot: 0.18 },
    { x: -0.46, z: -1.2, w: 0.58, h: 0.46, d: 0.54, col: 0x2a66a8, cin: 0xffffff, rot: 0.62 },
    { x: 1.14, z: -0.8, w: 0.52, h: 0.42, d: 0.46, col: 0xa82a54, cin: 0xffe49c, rot: -0.25 },
    { x: -1.32, z: -0.4, w: 0.46, h: 0.36, d: 0.46, col: 0xe76f51, cin: 0xfff1b5, rot: 0.5 }
  ];
  regalosBase.forEach(r => {
    const box = new THREE.Group();
    const caja = new THREE.Mesh(
      new THREE.BoxGeometry(r.w, r.h, r.d),
      new THREE.MeshStandardMaterial({ color: r.col, roughness: 0.42, metalness: 0.12 })
    );
    const matCinta = new THREE.MeshStandardMaterial({ color: r.cin, roughness: 0.25, metalness: 0.6, emissive: r.cin, emissiveIntensity: 0.15 });
    const c1 = new THREE.Mesh(new THREE.BoxGeometry(r.w + 0.025, r.h + 0.025, 0.085), matCinta);
    const c2 = new THREE.Mesh(new THREE.BoxGeometry(0.085, r.h + 0.025, r.d + 0.025), matCinta);
    const mono = new THREE.Mesh(new THREE.TorusKnotGeometry(0.075, 0.022, 24, 6, 2, 3), matCinta);
    mono.position.y = r.h / 2 + 0.045;
    box.add(caja, c1, c2, mono);
    box.position.set(r.x, -2.88 + r.h / 2, r.z);
    box.rotation.y = r.rot;
    grupoArbol.add(box);
  });

  // 5) Estrella brillante nítida en la cima
  const estrellaTop = new THREE.Sprite(new THREE.SpriteMaterial({
    map: texturaEstrella("#fff4b0"),
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  }));
  estrellaTop.position.set(0, 3.24, 0);
  estrellaTop.scale.setScalar(1.32);
  grupoArbol.add(estrellaTop);

  const haloEstrella = new THREE.Sprite(new THREE.SpriteMaterial({
    map: texturaRadial([
      [0, "rgba(255,250,215,.72)"],
      [0.32, "rgba(255,215,105,.28)"],
      [1, "rgba(255,200,80,0)"]
    ]),
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  }));
  haloEstrella.position.copy(estrellaTop.position);
  haloEstrella.scale.setScalar(2.65);
  grupoArbol.add(haloEstrella);

  /* ---------- BASE NEVADA ESPIRAL NÍTIDA ---------- */
  const cantBase = esCelular ? 5800 : 11500;
  const radioBase = 9.5;
  const brazos = 3;
  const posBase = new Float32Array(cantBase * 3);
  const colBase = new Float32Array(cantBase * 3);
  const metaBase = new Float32Array(cantBase);

  for (let i = 0; i < cantBase; i++) {
    const r = Math.pow(Math.random(), 1.35) * radioBase;
    const ang = (i % brazos) / brazos * Math.PI * 2 + r * 0.9;
    const disp = () => Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * r * 0.25;
    posBase[i * 3] = Math.cos(ang) * r + disp();
    posBase[i * 3 + 1] = disp() * 0.22;
    posBase[i * 3 + 2] = Math.sin(ang) * r + disp();
    metaBase[i] = r / radioBase;
  }
  const geoBase = new THREE.BufferGeometry();
  geoBase.setAttribute("position", new THREE.BufferAttribute(posBase, 3));
  geoBase.setAttribute("color", new THREE.BufferAttribute(colBase, 3));
  const baseGalaxia = new THREE.Points(geoBase, new THREE.PointsMaterial({
    size: 0.065,
    map: texNitido,
    vertexColors: true,
    transparent: true,
    opacity: 0.88,
    alphaTest: 0.02,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  }));
  baseGalaxia.position.y = -3.48;
  escena.add(baseGalaxia);

  /* ---------- NIEVE 3D Y CIELO ESTRELLADO (SIN LUNA) ---------- */
  const cantNieve = esCelular ? 380 : 650;
  const posNieve = new Float32Array(cantNieve * 3);
  const velNieve = new Float32Array(cantNieve);
  for (let i = 0; i < cantNieve; i++) {
    posNieve[i * 3] = (Math.random() - 0.5) * 24;
    posNieve[i * 3 + 1] = -3.5 + Math.random() * 14.5;
    posNieve[i * 3 + 2] = (Math.random() - 0.5) * 24;
    velNieve[i] = 0.012 + Math.random() * 0.02;
  }
  const geoNieve = new THREE.BufferGeometry();
  geoNieve.setAttribute("position", new THREE.BufferAttribute(posNieve, 3));
  const nieve3D = new THREE.Points(geoNieve, new THREE.PointsMaterial({
    size: 0.13,
    map: texNieve,
    color: 0xffffff,
    transparent: true,
    opacity: 0.85,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  }));
  escena.add(nieve3D);

  const posEstrellas = [];
  for (let i = 0; i < 1800; i++) {
    const r = 28 + Math.random() * 55;
    const a = Math.random() * Math.PI * 2;
    const b = Math.acos(2 * Math.random() - 1);
    posEstrellas.push(r * Math.sin(b) * Math.cos(a), r * Math.cos(b), r * Math.sin(b) * Math.sin(a));
  }
  const geoEst = new THREE.BufferGeometry();
  geoEst.setAttribute("position", new THREE.Float32BufferAttribute(posEstrellas, 3));
  const estrellasFondo = new THREE.Points(geoEst, new THREE.PointsMaterial({
    size: 0.28,
    map: texNitido,
    transparent: true,
    depthWrite: false,
    color: 0xfff6e0
  }));
  escena.add(estrellasFondo);

  const fugaces3D = [];
  for (let i = 0; i < 3; i++) {
    const f = new THREE.Mesh(
      new THREE.PlaneGeometry(2.4, 0.04),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    f.userData = { inicio: 3 + i * 5.2, x0: 0, y0: 0 };
    escena.add(f);
    fugaces3D.push(f);
  }

  /* ---------- EL GRINCH Y MAX MEJORADOS (SIEMPRE VOLANDO HACIA ADELANTE) ---------- */
  function crearTexturaGrinchYMax() {
    const c = document.createElement("canvas");
    c.width = 1024;
    c.height = 384;
    const g = c.getContext("2d");
    g.scale(1.6, 1.6);
    g.lineJoin = "round";
    g.lineCap = "round";

    // Resplandor mágico suave detrás del trineo y de Max
    const aura = g.createRadialGradient(235, 132, 20, 235, 132, 195);
    aura.addColorStop(0, "rgba(130, 245, 95, 0.22)");
    aura.addColorStop(0.55, "rgba(255, 224, 130, 0.09)");
    aura.addColorStop(1, "rgba(0, 0, 0, 0)");
    g.fillStyle = aura;
    g.fillRect(0, 0, 640, 240);

    const auraMax = g.createRadialGradient(502, 126, 14, 502, 126, 108);
    auraMax.addColorStop(0, "rgba(255, 234, 185, 0.20)");
    auraMax.addColorStop(1, "rgba(0, 0, 0, 0)");
    g.fillStyle = auraMax;
    g.fillRect(380, 10, 260, 220);

    // 1) Patines dorados curvos elegantes (mirando hacia la derecha)
    g.strokeStyle = "#f7cc54";
    g.lineWidth = 6.5;
    g.beginPath();
    g.moveTo(56, 202);
    g.bezierCurveTo(145, 212, 245, 204, 294, 186);
    g.quadraticCurveTo(318, 176, 310, 154);
    g.quadraticCurveTo(304, 144, 295, 152);
    g.stroke();
    g.lineWidth = 4.5;
    g.beginPath();
    g.moveTo(116, 203); g.lineTo(128, 175);
    g.moveTo(234, 197); g.lineTo(226, 172);
    g.stroke();

    // 2) Saco gigante de regalos y arbolito asomando detrás del Grinch
    // Mini pino con esferitas
    g.fillStyle = "#1d8a4b";
    g.strokeStyle = "#0b3d20";
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(52, 112); g.lineTo(94, 52); g.lineTo(112, 124);
    g.closePath();
    g.fill();
    g.stroke();
    g.fillStyle = "#ff4265"; g.beginPath(); g.arc(82, 86, 3.5, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#ffd666"; g.beginPath(); g.arc(95, 74, 3.2, 0, Math.PI * 2); g.fill();

    // Saco de tela con volumen
    const gradSaco = g.createRadialGradient(126, 98, 8, 134, 112, 56);
    gradSaco.addColorStop(0, "#a85c32");
    gradSaco.addColorStop(1, "#5c2e14");
    g.fillStyle = gradSaco;
    g.strokeStyle = "#2b1408";
    g.lineWidth = 2.6;
    g.beginPath();
    g.ellipse(134, 116, 48, 40, -0.15, 0, Math.PI * 2);
    g.fill();
    g.stroke();

    // Cajas de regalo con degradado y moñitos
    const regalos = [
      [86, 98, 28, 26, "#ef233c", "#ffd166", -0.22],
      [120, 72, 30, 26, "#0ea5e9", "#ffffff", 0.12],
      [154, 78, 26, 26, "#f59e0b", "#d92b4b", 0.22],
      [100, 120, 26, 22, "#9333ea", "#fde047", -0.08]
    ];
    regalos.forEach(([x, y, w, h, col, cin, rot]) => {
      g.save();
      g.translate(x, y);
      g.rotate(rot);
      g.fillStyle = col;
      g.strokeStyle = "rgba(0,0,0,.35)";
      g.lineWidth = 1.6;
      g.fillRect(-w / 2, -h / 2, w, h);
      g.strokeRect(-w / 2, -h / 2, w, h);
      g.fillStyle = cin;
      g.fillRect(-3.2, -h / 2, 6.4, h);
      g.fillRect(-w / 2, -3.2, w, 6.4);
      g.restore();
    });

    // 3) Cuerpo del trineo con degradado rojo rubí y adornos dorados
    const gradTrineo = g.createLinearGradient(76, 122, 286, 184);
    gradTrineo.addColorStop(0, "#e01e3c");
    gradTrineo.addColorStop(0.55, "#b3122d");
    gradTrineo.addColorStop(1, "#7d0a1e");
    g.fillStyle = gradTrineo;
    g.strokeStyle = "#ffd666";
    g.lineWidth = 4;
    g.beginPath();
    g.moveTo(74, 130);
    g.bezierCurveTo(118, 152, 182, 150, 214, 144);
    g.lineTo(282, 124);
    g.quadraticCurveTo(298, 156, 262, 182);
    g.lineTo(106, 182);
    g.quadraticCurveTo(72, 174, 74, 130);
    g.closePath();
    g.fill();
    g.stroke();
    // Detalle curvo dorado en el costado del trineo
    g.strokeStyle = "rgba(255, 225, 130, 0.75)";
    g.lineWidth = 2.2;
    g.beginPath();
    g.moveTo(106, 166);
    g.quadraticCurveTo(186, 172, 256, 154);
    g.stroke();

    // 4) EL GRINCH (más bonito, expresivo y mirando claramente hacia adelante/derecha)
    // Bufanda roja ondeando hacia atrás (izquierda) por la velocidad del vuelo
    g.fillStyle = "#c91835";
    g.beginPath();
    g.moveTo(212, 102);
    g.quadraticCurveTo(182, 92, 156, 104);
    g.quadraticCurveTo(174, 114, 210, 114);
    g.closePath();
    g.fill();

    // Abrigo rojo de Santa
    const gradAbrigo = g.createLinearGradient(204, 100, 246, 150);
    gradAbrigo.addColorStop(0, "#ef233c");
    gradAbrigo.addColorStop(1, "#a4132a");
    g.fillStyle = gradAbrigo;
    g.beginPath();
    g.ellipse(222, 126, 23, 29, 0.22, 0, Math.PI * 2);
    g.fill();

    // Cuello peludo blanco suave
    g.fillStyle = "#ffffff";
    g.beginPath();
    g.ellipse(228, 104, 20, 7.5, 0.16, 0, Math.PI * 2);
    g.fill();

    // Brazo extendido hacia adelante sosteniendo las riendas
    g.strokeStyle = "#e01e3c";
    g.lineWidth = 11.5;
    g.beginPath();
    g.moveTo(234, 118);
    g.quadraticCurveTo(256, 118, 276, 122);
    g.stroke();
    g.fillStyle = "#ffffff";
    g.beginPath(); g.arc(270, 121, 7.2, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#78e041";
    g.strokeStyle = "#225910";
    g.lineWidth = 1.8;
    g.beginPath(); g.arc(280, 122, 7.8, 0, Math.PI * 2); g.fill(); g.stroke();

    // Cabeza del Grinch con sombreado suave en degradado verde lima
    const gradGrinch = g.createRadialGradient(242, 76, 5, 234, 84, 34);
    gradGrinch.addColorStop(0, "#99f55b");
    gradGrinch.addColorStop(0.65, "#6ad134");
    gradGrinch.addColorStop(1, "#3b8c18");
    g.fillStyle = gradGrinch;
    g.strokeStyle = "#1f4f0c";
    g.lineWidth = 2.4;
    g.beginPath();
    g.moveTo(212, 86);
    g.bezierCurveTo(208, 60, 224, 52, 238, 54);
    g.bezierCurveTo(255, 56, 260, 70, 258, 82);
    g.bezierCurveTo(266, 94, 255, 106, 236, 106);
    g.bezierCurveTo(216, 106, 210, 98, 212, 86);
    g.closePath();
    g.fill();
    g.stroke();

    // Mechoncitos de pelaje suave en las mejillas
    g.strokeStyle = "#6ad134";
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(212, 90); g.lineTo(203, 93);
    g.moveTo(214, 96); g.lineTo(206, 101);
    g.stroke();

    // Ojos amarillos expresivos mirando hacia adelante + brillito blanco
    g.fillStyle = "#fff25c";
    g.strokeStyle = "#1e4d0c";
    g.lineWidth = 1.4;
    g.beginPath(); g.ellipse(238, 76, 5.2, 4.2, -0.18, 0, Math.PI * 2); g.fill(); g.stroke();
    g.beginPath(); g.ellipse(251, 76, 4.6, 4.0, 0.18, 0, Math.PI * 2); g.fill(); g.stroke();
    g.fillStyle = "#14260a";
    g.beginPath(); g.arc(240, 76, 2.2, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.arc(252.5, 76, 2.0, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#ffffff";
    g.beginPath(); g.arc(241, 74.8, 0.9, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.arc(253.5, 74.8, 0.85, 0, Math.PI * 2); g.fill();

    // Cejas peludas pícaras del Grinch
    g.strokeStyle = "#225710";
    g.lineWidth = 3.2;
    g.beginPath();
    g.moveTo(229, 68); g.quadraticCurveTo(237, 69, 243, 73);
    g.moveTo(259, 68); g.quadraticCurveTo(252, 69, 247, 73);
    g.stroke();

    // Naricita y sonrisa clásica traviesa del Grinch
    g.fillStyle = "#3b8c18";
    g.beginPath(); g.ellipse(247, 83, 2.5, 1.8, 0, 0, Math.PI * 2); g.fill();
    g.strokeStyle = "#183d0a";
    g.lineWidth = 2.6;
    g.beginPath();
    g.moveTo(226, 89);
    g.bezierCurveTo(236, 100, 250, 100, 259, 88);
    g.stroke();
    // Comisura traviesa
    g.beginPath();
    g.moveTo(224, 87); g.lineTo(228, 91);
    g.stroke();

    // Gorro de Santa del Grinch volando hacia atrás (izquierda) por el viento
    g.fillStyle = "#e01e3c";
    g.strokeStyle = "#8a0e22";
    g.lineWidth = 1.8;
    g.beginPath();
    g.moveTo(212, 63);
    g.bezierCurveTo(204, 38, 178, 42, 166, 56);
    g.quadraticCurveTo(202, 50, 254, 60);
    g.closePath();
    g.fill();
    g.stroke();
    g.fillStyle = "#ffffff";
    g.beginPath(); g.ellipse(233, 61, 23, 6.5, -0.06, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.arc(164, 57, 7.5, 0, Math.PI * 2); g.fill();

    // 5) Riendas doradas tensas hacia Max (hacia la derecha)
    g.strokeStyle = "rgba(255, 224, 118, 0.95)";
    g.lineWidth = 2.8;
    g.beginPath();
    g.moveTo(286, 122);
    g.quadraticCurveTo(378, 150, 474, 126);
    g.stroke();
    g.beginPath();
    g.moveTo(286, 134);
    g.quadraticCurveTo(380, 162, 470, 134);
    g.stroke();

    // 6) MAX (adorable perrito marrón corriendo hacia adelante con su cuernito de reno)
    g.save();
    g.translate(498, 126);
    g.scale(1.16, 1.16);

    // Colita feliz ondeando atrás
    g.strokeStyle = "#bd7a44";
    g.lineWidth = 6;
    g.beginPath();
    g.moveTo(-26, 2);
    g.quadraticCurveTo(-42, -12, -33, -22);
    g.stroke();

    // Patitas saltando hacia adelante
    g.strokeStyle = "#965828";
    g.lineWidth = 6.5;
    g.beginPath();
    g.moveTo(-16, 10); g.lineTo(-34, 26);
    g.moveTo(-8, 12);  g.lineTo(-20, 30);
    g.moveTo(16, 10);  g.lineTo(36, 20);
    g.moveTo(10, 12);  g.lineTo(26, 27);
    g.stroke();

    // Cuerpo peludo de Max con degradado cálido
    const gradMax = g.createRadialGradient(4, -2, 4, 0, 4, 34);
    gradMax.addColorStop(0, "#dfa068");
    gradMax.addColorStop(1, "#a66432");
    g.fillStyle = gradMax;
    g.strokeStyle = "#522d12";
    g.lineWidth = 2.2;
    g.beginPath();
    g.ellipse(0, 4, 28, 14.5, -0.08, 0, Math.PI * 2);
    g.fill();
    g.stroke();

    // Pañuelo/collar rojo navideño
    g.strokeStyle = "#ef233c";
    g.lineWidth = 5.5;
    g.beginPath();
    g.moveTo(17, -6); g.lineTo(24, 11);
    g.stroke();
    // Cascabelito dorado en el collar
    g.fillStyle = "#ffd666";
    g.beginPath(); g.arc(24, 13, 3.6, 0, Math.PI * 2); g.fill();

    // Cabeza tierna de Max
    g.fillStyle = "#d9945a";
    g.beginPath();
    g.ellipse(32, -8, 16.5, 13.5, 0.08, 0, Math.PI * 2);
    g.fill();
    g.stroke();

    // Hocico suave, naricita brillante y lengüita feliz
    g.fillStyle = "#ecc092";
    g.beginPath();
    g.ellipse(46, -5, 9.5, 6.8, 0.05, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = "#291409";
    g.beginPath(); g.arc(54.5, -7, 3.8, 0, Math.PI * 2); g.fill();
    g.fillStyle = "rgba(255,255,255,.65)";
    g.beginPath(); g.arc(53.5, -8.2, 1.2, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#ff6b8b";
    g.beginPath(); g.ellipse(47, 2.5, 3.4, 5.2, 0.2, 0, Math.PI * 2); g.fill();

    // Ojito grande y tierno con brillo
    g.fillStyle = "#1a0f08";
    g.beginPath(); g.arc(36.5, -11, 3.4, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#ffffff";
    g.beginPath(); g.arc(37.6, -12.2, 1.3, 0, Math.PI * 2); g.fill();

    // Oreja larga ondeando hacia atrás (izquierda) por el viento
    g.fillStyle = "#8f5122";
    g.strokeStyle = "#4d290f";
    g.lineWidth = 1.6;
    g.beginPath();
    g.ellipse(14, -9, 14.5, 6.5, -0.32, 0, Math.PI * 2);
    g.fill();
    g.stroke();

    // Listón rojo y el icónico cuernito único de reno de Max
    g.strokeStyle = "#ef233c";
    g.lineWidth = 3.8;
    g.beginPath();
    g.moveTo(27, -21); g.lineTo(30, 3);
    g.stroke();
    g.strokeStyle = "#7d4920";
    g.lineWidth = 5;
    g.beginPath();
    g.moveTo(29, -20); g.lineTo(33, -49);
    g.moveTo(31, -35); g.lineTo(20, -45);
    g.moveTo(32, -39); g.lineTo(44, -50);
    g.stroke();
    g.restore();

    // 7) Globo de diálogo propio del Grinch: "¡Esta Navidad es mía!"
    g.save();
    const bx = 266, by = 8, bw = 226, bh = 44, br = 16;
    g.fillStyle = "rgba(255, 253, 245, 0.96)";
    g.strokeStyle = "#2b7a16";
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(bx + br, by);
    g.lineTo(bx + bw - br, by);
    g.quadraticCurveTo(bx + bw, by, bx + bw, by + br);
    g.lineTo(bx + bw, by + bh - br);
    g.quadraticCurveTo(bx + bw, by + bh, bx + bw - br, by + bh);
    g.lineTo(bx + 32, by + bh);
    g.lineTo(bx - 4, by + bh + 16);
    g.lineTo(bx + 16, by + bh);
    g.lineTo(bx + br, by + bh);
    g.quadraticCurveTo(bx, by + bh, bx, by + bh - br);
    g.lineTo(bx, by + br);
    g.quadraticCurveTo(bx, by, bx + br, by);
    g.closePath();
    g.fill();
    g.stroke();

    g.fillStyle = "#b81430";
    g.font = '800 18.5px "Poppins", sans-serif';
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText("¡Esta Navidad es mía!", bx + bw / 2, by + bh / 2 + 1);
    g.restore();

    const tex = new THREE.CanvasTexture(c);
    tex.anisotropy = 4;
    return tex;
  }

  const grinchSprite = new THREE.Sprite(new THREE.SpriteMaterial({
    map: crearTexturaGrinchYMax(),
    transparent: true,
    opacity: 0,
    depthWrite: false
  }));
  grinchSprite.scale.set(esCelular ? 7.6 : 8.6, esCelular ? 2.85 : 3.22, 1);
  escena.add(grinchSprite);

  // Estela mágica verde-dorada nítida detrás del trineo del Grinch
  const estelaGrinch = [];
  for (let i = 0; i < 14; i++) {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({
      map: texChispa,
      color: i % 2 ? 0x8ef25c : 0xffe27a,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    }));
    sp.scale.setScalar(0.24 + (i % 3) * 0.1);
    sp.userData = { retraso: 0.014 + i * 0.011, dy: (Math.random() - 0.5) * 0.65 };
    escena.add(sp);
    estelaGrinch.push(sp);
  }

  /* ---------- COPOS CRISTALINOS Y DESTELLOS NÍTIDOS ORBITANDO (SIN BOKEH BORROSO) ---------- */
  function texturaCopoDetallado(color) {
    const c = document.createElement("canvas");
    c.width = c.height = 192;
    const g = c.getContext("2d");
    g.translate(96, 96);
    g.strokeStyle = color;
    g.shadowColor = color;
    g.shadowBlur = 6;
    g.lineCap = "round";
    for (let i = 0; i < 6; i++) {
      g.save();
      g.rotate((i * Math.PI) / 3);
      g.lineWidth = 4;
      g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -72); g.stroke();
      g.lineWidth = 3;
      g.beginPath();
      g.moveTo(0, -32); g.lineTo(-15, -44);
      g.moveTo(0, -32); g.lineTo(15, -44);
      g.moveTo(0, -54); g.lineTo(-12, -64);
      g.moveTo(0, -54); g.lineTo(12, -64);
      g.stroke();
      g.restore();
    }
    g.fillStyle = "#ffffff";
    g.beginPath(); g.arc(0, 0, 6.5, 0, Math.PI * 2); g.fill();
    const tex = new THREE.CanvasTexture(c);
    tex.anisotropy = 4;
    return tex;
  }

  function texturaDestelloDiamante(color) {
    const c = document.createElement("canvas");
    c.width = c.height = 192;
    const g = c.getContext("2d");
    g.translate(96, 96);
    g.fillStyle = color;
    g.shadowColor = color;
    g.shadowBlur = 12;
    g.beginPath();
    g.moveTo(0, -80); g.quadraticCurveTo(5, -5, 80, 0);
    g.quadraticCurveTo(5, 5, 0, 80);
    g.quadraticCurveTo(-5, 5, -80, 0);
    g.quadraticCurveTo(-5, -5, 0, -80);
    g.closePath();
    g.fill();
    g.fillStyle = "#ffffff";
    g.beginPath(); g.arc(0, 0, 9, 0, Math.PI * 2); g.fill();
    const tex = new THREE.CanvasTexture(c);
    tex.anisotropy = 4;
    return tex;
  }

  const flotantes = new THREE.Group();
  escena.add(flotantes);
  const objetosFlotantes = [];

  function crearFlotantes() {
    while (flotantes.children.length) {
      const child = flotantes.children[0];
      flotantes.remove(child);
      if (child.material) child.material.dispose();
    }
    objetosFlotantes.length = 0;

    const texCopo = texturaCopoDetallado("#ffffff");
    const texDestA = texturaDestelloDiamante(pal.textoA);
    const texDestB = texturaDestelloDiamante(pal.textoB);

    const total = esCelular ? 34 : 52;
    for (let i = 0; i < total; i++) {
      const esCopo = i % 2 === 0;
      const tex = esCopo ? texCopo : (i % 4 === 1 ? texDestA : texDestB);
      const s = new THREE.Sprite(new THREE.SpriteMaterial({
        map: tex,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      }));
      const baseTam = esCopo ? (0.24 + Math.random() * 0.2) : (0.18 + Math.random() * 0.24);
      s.scale.setScalar(baseTam);

      const r = 3.4 + Math.random() * 4.4;
      const a = Math.random() * Math.PI * 2;
      s.position.set(Math.cos(a) * r, -2.5 + Math.random() * 5.6, Math.sin(a) * r);
      s.userData = {
        y: s.position.y,
        baseTam,
        fase: Math.random() * 6.28,
        vel: 0.75 + Math.random() * 1.35,
        espera: Math.random() * 2.0
      };
      flotantes.add(s);
      objetosFlotantes.push(s);
    }
  }

  function aplicarColoresTema(nuevoTema) {
    pal = PALETAS_3D[nuevoTema] || PALETAS_3D.nocturno;
    render.setClearColor(pal.fondo);
    escena.fog.color.setHex(pal.fondo);
    matNucleo.color.setHex(pal.nucleo);

    // Recolorear brillitos del follaje
    const hA = new THREE.Color(pal.hojasA);
    const hB = new THREE.Color(pal.hojasB);
    const hPunta = new THREE.Color(pal.guirnalda);
    const attrH = geoHojas.attributes.color;
    for (let i = 0; i < cantHojas; i++) {
      const c = esPuntaHoja[i] ? hA.clone().lerp(hPunta, 0.58) : hA.clone().lerp(hB, metaHojas[i]);
      attrH.setXYZ(i, c.r, c.g, c.b);
    }
    attrH.needsUpdate = true;

    // Recolorear guirnalda, esferas 3D y lucecitas
    matGuir.color.set(pal.guirnalda);
    esferasMesh3D.forEach((m, i) => {
      const col = pal.esferas[i % pal.esferas.length];
      m.material.color.set(col);
      m.material.emissive.set(col);
    });
    esferas3D.forEach((s, i) => {
      s.material.color.set(i % 2 === 0 ? "#fff6cc" : pal.esferas[i % pal.esferas.length]);
    });

    // Recolorear base galáctica
    const b1 = new THREE.Color(pal.baseA);
    const b2 = new THREE.Color(pal.baseB);
    const b3 = new THREE.Color(pal.baseC);
    const attrB = geoBase.attributes.color;
    for (let i = 0; i < cantBase; i++) {
      const k = metaBase[i];
      const c = k < 0.45 ? b1.clone().lerp(b2, k / 0.45) : b2.clone().lerp(b3, (k - 0.45) / 0.55);
      attrB.setXYZ(i, c.r, c.g, c.b);
    }
    attrB.needsUpdate = true;

    crearFlotantes();
  }
  aplicarColoresTema(temaActual);

  const suave = x => 1 - Math.pow(1 - Math.min(Math.max(x, 0), 1), 3);
  const vecAdelante = new THREE.Vector3();
  const vecDerecha = new THREE.Vector3();
  const vecArriba = new THREE.Vector3(0, 1, 0);

  function actualizar(t, abierto, desde) {
    const k = abierto ? suave(desde / 2.4) : 0;
    grupoArbol.scale.setScalar(0.35 + k * 0.65);
    grupoArbol.rotation.y = t * 0.16;

    const pulso = 1 + 0.08 * Math.sin(t * 2.8);
    estrellaTop.scale.setScalar(1.32 * pulso);
    haloEstrella.scale.setScalar(2.65 * pulso);
    haloEstrella.material.opacity = 0.55 + 0.25 * Math.sin(t * 2.4);

    esferas3D.forEach(s => {
      const d = s.userData;
      const brillo = 0.55 + 0.45 * Math.sin(t * 3.4 + d.fase);
      s.scale.setScalar(d.baseTam * (0.82 + 0.3 * brillo));
      s.material.opacity = (0.28 + k * 0.72) * brillo;
    });

    // Nieve cayendo
    const arrN = geoNieve.attributes.position.array;
    for (let i = 0; i < cantNieve; i++) {
      arrN[i * 3 + 1] -= velNieve[i];
      arrN[i * 3] += Math.sin(t * 0.7 + i) * 0.004;
      if (arrN[i * 3 + 1] < -3.6) {
        arrN[i * 3 + 1] = 10.5;
        arrN[i * 3] = (Math.random() - 0.5) * 24;
        arrN[i * 3 + 2] = (Math.random() - 0.5) * 24;
      }
    }
    geoNieve.attributes.position.needsUpdate = true;

    baseGalaxia.rotation.y = t * 0.05;
    estrellasFondo.rotation.y = t * 0.004;

    controles.update();

    // Vuelo del Grinch SIEMPRE de izquierda a derecha frente a la cámara (nunca dando retro)
    if (abierto && desde > 0.7) {
      const cicloG = (desde - 0.7) % 17;
      const durVuelo = 10.5;
      if (cicloG < durVuelo) {
        camara.getWorldDirection(vecAdelante);
        vecAdelante.y = 0;
        if (vecAdelante.lengthSq() < 0.0001) vecAdelante.set(0, 0, -1);
        vecAdelante.normalize();
        vecDerecha.crossVectors(vecAdelante, vecArriba).normalize();

        const p = cicloG / durVuelo;
        const profAtras = 3.2; // siempre detrás del árbol respecto a la cámara
        const lateral = -11.5 + p * 23; // siempre izquierda -> derecha
        const altura = 1.65 + Math.sin(p * Math.PI) * 1.8 + Math.sin(t * 4.2) * 0.14;
        const fade = Math.min(p / 0.08, (1 - p) / 0.08, 1);

        grinchSprite.position.set(
          vecAdelante.x * profAtras + vecDerecha.x * lateral,
          altura,
          vecAdelante.z * profAtras + vecDerecha.z * lateral
        );
        grinchSprite.material.opacity = fade;
        grinchSprite.material.rotation = Math.cos(p * Math.PI) * 0.08;

        estelaGrinch.forEach((sp, idx) => {
          const pp = Math.max(0, p - sp.userData.retraso);
          const latSp = -11.5 + pp * 23 - 1.8;
          const altSp = 1.65 + Math.sin(pp * Math.PI) * 1.8 + sp.userData.dy;
          const fadeSp = Math.min(pp / 0.08, (1 - pp) / 0.08, 1);
          sp.position.set(
            vecAdelante.x * (profAtras + 0.15) + vecDerecha.x * latSp,
            altSp,
            vecAdelante.z * (profAtras + 0.15) + vecDerecha.z * latSp
          );
          sp.material.opacity = fadeSp * (0.4 + 0.45 * Math.abs(Math.sin(t * 5 + idx)));
        });
      } else {
        grinchSprite.material.opacity = 0;
        estelaGrinch.forEach(sp => { sp.material.opacity = 0; });
      }
    }

    fugaces3D.forEach(f => {
      const ciclo = (t + f.userData.inicio) % 15;
      if (ciclo < 0.03) {
        f.userData.x0 = -7 + Math.random() * 7;
        f.userData.y0 = 6.5 + Math.random() * 3;
      }
      const p = ciclo / 1.15;
      f.material.opacity = p < 1 ? Math.sin(p * Math.PI) * 0.85 : 0;
      f.position.set(f.userData.x0 + p * 7.5, f.userData.y0 - p * 3.2, -7);
      f.rotation.z = -0.4;
    });

    // Copos cristalinos y destellos nítidos orbitando
    flotantes.rotation.y = -t * 0.05;
    objetosFlotantes.forEach(s => {
      const d = s.userData;
      s.position.y = d.y + Math.sin(t * 0.75 + d.fase) * 0.2;
      const visible = abierto ? suave((desde - 0.8 - d.espera) / 1.8) : 0;
      const pulsoFlot = 0.55 + 0.45 * Math.sin(t * d.vel + d.fase);
      s.material.opacity = visible * 0.82 * pulsoFlot;
      s.scale.setScalar(d.baseTam * (0.86 + 0.2 * pulsoFlot));
    });

    render.render(escena, camara);
  }

  function ajustar() {
    camara.aspect = innerWidth / innerHeight;
    camara.updateProjectionMatrix();
    render.setSize(innerWidth, innerHeight);
  }

  return { actualizar, ajustar, aplicarTema: aplicarColoresTema };
}

let mundo = null;
try {
  if (window.THREE) mundo = crearMundoNavidad3D(temaActual);
} catch (error) {
  console.error("No se pudo iniciar la escena 3D:", error);
}

/* =====================================================
   5. FUEGOS ARTIFICIALES, CHISPAS Y COPOS 2D (#fuegos)
   ===================================================== */
const lienzo = $("fuegos");
const ctx = lienzo.getContext("2d");
let W = innerWidth, H = innerHeight;

function ajustarLienzo() {
  const dpr = Math.min(devicePixelRatio, 2);
  W = innerWidth;
  H = innerHeight;
  lienzo.width = W * dpr;
  lienzo.height = H * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
ajustarLienzo();

const azar = (a, b) => a + Math.random() * (b - a);
let cohetes = [], chispas = [], copos = [];

function coloresFuegos() {
  return (PALETAS_3D[temaActual] || PALETAS_3D.nocturno).fuegos;
}

function lanzarCohete() {
  const cols = coloresFuegos();
  cohetes.push({
    x: azar(W * .15, W * .85),
    y: H + 10,
    destino: azar(H * .12, H * .42),
    color: cols[Math.floor(Math.random() * cols.length)]
  });
}

function explotar(x, y, color, cantidad = 78) {
  const anillo = Math.random() < .35;
  for (let i = 0; i < cantidad; i++) {
    const a = (i / cantidad) * Math.PI * 2;
    const v = anillo ? 4.0 : azar(1.1, 5.2);
    chispas.push({
      x, y,
      vx: Math.cos(a) * v,
      vy: Math.sin(a) * v,
      vida: 1,
      gasto: azar(.011, .021),
      color: Math.random() < .28 ? "#ffffff" : color
    });
  }
  sonidoExplosion();
}

function lluviaNavidena(cantidad = 90) {
  const cols = coloresFuegos();
  for (let i = 0; i < cantidad; i++) {
    copos.push({
      x: Math.random() * W,
      y: azar(-H * .55, -10),
      vx: azar(-.45, .45),
      vy: azar(1.2, 2.8),
      r: azar(2.2, 5.2),
      fase: Math.random() * 6,
      estrella: Math.random() < .45,
      color: Math.random() < .55 ? "#ffffff" : cols[Math.floor(Math.random() * cols.length)]
    });
  }
}

function fiesta(n = 6) {
  lluviaNavidena(85);
  for (let i = 0; i < n; i++) setTimeout(lanzarCohete, 180 + i * 320);
}

function dibujarFuegos() {
  ctx.clearRect(0, 0, W, H);
  ctx.globalCompositeOperation = "lighter";

  cohetes = cohetes.filter(c => {
    c.y += (c.destino - c.y) * .055 - 1.5;
    ctx.fillStyle = c.color;
    ctx.beginPath();
    ctx.arc(c.x, c.y, 2.5, 0, Math.PI * 2);
    ctx.fill();
    if (c.y <= c.destino + 3) {
      explotar(c.x, c.y, c.color);
      return false;
    }
    return true;
  });

  chispas = chispas.filter(p => {
    const px = p.x, py = p.y;
    p.vx *= .965;
    p.vy = p.vy * .965 + .045;
    p.x += p.vx;
    p.y += p.vy;
    p.vida -= p.gasto;
    ctx.globalAlpha = Math.max(p.vida, 0);
    ctx.strokeStyle = p.color;
    ctx.lineWidth = 2.1 * p.vida + .5;
    ctx.beginPath();
    ctx.moveTo(px - p.vx * 2, py - p.vy * 2);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    return p.vida > 0;
  });

  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = "source-over";

  copos = copos.filter(c => {
    c.x += c.vx + Math.sin(c.y / 38 + c.fase) * .7;
    c.y += c.vy;
    ctx.fillStyle = c.color;
    if (c.estrella) {
      ctx.save();
      ctx.translate(c.x, c.y);
      ctx.rotate(c.y * 0.02);
      ctx.beginPath();
      ctx.moveTo(0, -c.r * 1.4); ctx.lineTo(c.r * .45, -c.r * .45);
      ctx.lineTo(c.r * 1.4, 0); ctx.lineTo(c.r * .45, c.r * .45);
      ctx.lineTo(0, c.r * 1.4); ctx.lineTo(-c.r * .45, c.r * .45);
      ctx.lineTo(-c.r * 1.4, 0); ctx.lineTo(-c.r * .45, -c.r * .45);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    } else {
      ctx.beginPath();
      ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
      ctx.fill();
    }
    return c.y < H + 20;
  });
}

/* =====================================================
   6. MÚSICA NAVIDEÑA: NOCHE DE PAZ + CHUNTUNQUI NAVIDEÑO
   ===================================================== */
let audio = null, volumen = null, busEco = null, silencio = false, timerMusica = null, pistaActual = 0;

function iniciarAudio() {
  if (audio) {
    if (audio.state === "suspended") audio.resume();
    return;
  }
  try {
    audio = new (window.AudioContext || window.webkitAudioContext)();
    volumen = audio.createGain();
    volumen.gain.value = .68;
    volumen.connect(audio.destination);

    // Eco cálido y suave tipo sala navideña
    const delay = audio.createDelay(1.0);
    delay.delayTime.value = 0.26;
    const feedback = audio.createGain();
    feedback.gain.value = 0.25;
    const filtro = audio.createBiquadFilter();
    filtro.type = "lowpass";
    filtro.frequency.value = 2500;
    busEco = audio.createGain();
    busEco.gain.value = 0.30;

    busEco.connect(delay);
    delay.connect(filtro);
    filtro.connect(feedback);
    feedback.connect(delay);
    filtro.connect(volumen);

    $("mute").classList.remove("oculto");
  } catch (e) {}
}

function nota(frec, inicio, dur, vol = .16, tipo = "sine", conEco = false) {
  if (!audio || !frec) return;
  const o = audio.createOscillator();
  const g = audio.createGain();
  o.type = tipo;
  o.frequency.value = frec;
  g.gain.setValueAtTime(.0001, inicio);
  g.gain.linearRampToValueAtTime(vol, inicio + .018);
  g.gain.exponentialRampToValueAtTime(.0001, inicio + dur);
  o.connect(g);
  g.connect(volumen);
  if (conEco && busEco) g.connect(busEco);
  o.start(inicio);
  o.stop(inicio + dur + .06);
}

// Timbre de celesta / cajita musical cálida
function notaCelesta(frec, inicio, dur, vol = .14) {
  nota(frec, inicio, dur, vol, "sine", true);
  nota(frec * 2, inicio, dur * 0.55, vol * 0.26, "triangle", true);
  nota(frec * 3, inicio, dur * 0.25, vol * 0.08, "sine", false);
}

// Timbre de quena / zampoña dulce andina para el Chuntunqui
function notaQuena(frec, inicio, dur, vol = .14) {
  if (!audio || !frec) return;
  const o = audio.createOscillator();
  const o2 = audio.createOscillator();
  const g = audio.createGain();
  o.type = "sine";
  o2.type = "triangle";
  o.frequency.value = frec;
  o2.frequency.value = frec * 2;
  const g2 = audio.createGain();
  g2.gain.value = 0.22;
  g.gain.setValueAtTime(.0001, inicio);
  g.gain.linearRampToValueAtTime(vol, inicio + .035);
  g.gain.setValueAtTime(vol * 0.88, inicio + Math.max(.05, dur * 0.72));
  g.gain.exponentialRampToValueAtTime(.0001, inicio + dur);
  o.connect(g);
  o2.connect(g2).connect(g);
  g.connect(volumen);
  if (busEco) g.connect(busEco);
  o.start(inicio); o2.start(inicio);
  o.stop(inicio + dur + .05); o2.stop(inicio + dur + .05);
}

// Timbre brillante de charango rasgueado/arpegiado
function notaCharango(frec, inicio, dur = .28, vol = .065) {
  if (!audio || !frec) return;
  const o = audio.createOscillator();
  const g = audio.createGain();
  o.type = "triangle";
  o.frequency.value = frec;
  g.gain.setValueAtTime(.0001, inicio);
  g.gain.linearRampToValueAtTime(vol, inicio + .006);
  g.gain.exponentialRampToValueAtTime(.0001, inicio + dur);
  o.connect(g);
  g.connect(volumen);
  if (busEco) g.connect(busEco);
  o.start(inicio);
  o.stop(inicio + dur + .04);
}

// Bombo andino suave
function golpeBombo(inicio, vol = .16) {
  if (!audio) return;
  const o = audio.createOscillator();
  const g = audio.createGain();
  o.type = "sine";
  o.frequency.setValueAtTime(118, inicio);
  o.frequency.exponentialRampToValueAtTime(52, inicio + .14);
  g.gain.setValueAtTime(.0001, inicio);
  g.gain.linearRampToValueAtTime(vol, inicio + .01);
  g.gain.exponentialRampToValueAtTime(.0001, inicio + .2);
  o.connect(g).connect(volumen);
  o.start(inicio);
  o.stop(inicio + .22);
}

// Cascabeles / chajchas navideñas
let bufChajcha = null;
function golpeChajcha(inicio, vol = .04) {
  if (!audio) return;
  if (!bufChajcha) {
    const len = Math.floor(audio.sampleRate * .055);
    bufChajcha = audio.createBuffer(1, len, audio.sampleRate);
    const d = bufChajcha.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.2);
  }
  const src = audio.createBufferSource();
  const hp = audio.createBiquadFilter();
  hp.type = "highpass";
  hp.frequency.value = 4600;
  const g = audio.createGain();
  g.gain.value = vol;
  src.buffer = bufChajcha;
  src.connect(hp).connect(g).connect(volumen);
  src.start(inicio);
}

const NOTAS_MUSICALES = {
  A2: 110.00, B2: 123.47,
  C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, G3: 196.00, Gs3: 207.65, A3: 220.00, B3: 246.94,
  C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.00, Gs4: 415.30, A4: 440.00, B4: 493.88,
  C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, Gs5: 830.61, A5: 880.00, B5: 987.77,
  C6: 1046.50
};

// CANCIÓN 1: Arreglo completo y armonizado de "Noche de Paz" (Celesta)
function cajaMusicalNavidad() {
  if (!audio || silencio || document.hidden) return;
  const N = NOTAS_MUSICALES;
  const pulso = 0.44; // vals 3/4
  const t0 = audio.currentTime + 0.18;

  const melodia = [
    [0, "G4", "E4", 1.5], [1.5, "A4", "F4", 0.5], [2, "G4", "E4", 1], [3, "E4", "C4", 3],
    [6, "G4", "E4", 1.5], [7.5, "A4", "F4", 0.5], [8, "G4", "E4", 1], [9, "E4", "C4", 3],
    [12, "D5", "B4", 2], [14, "D5", "B4", 1], [15, "B4", "G4", 3],
    [18, "C5", "G4", 2], [20, "C5", "G4", 1], [21, "G4", "E4", 3],
    [24, "A4", "F4", 2], [26, "A4", "F4", 1], [27, "C5", "A4", 1.5], [28.5, "B4", "G4", 0.5], [29, "A4", "F4", 1],
    [30, "G4", "E4", 1.5], [31.5, "A4", "F4", 0.5], [32, "G4", "E4", 1], [33, "E4", "C4", 3],
    [36, "A4", "F4", 2], [38, "A4", "F4", 1], [39, "C5", "A4", 1.5], [40.5, "B4", "G4", 0.5], [41, "A4", "F4", 1],
    [42, "G4", "E4", 1.5], [43.5, "A4", "F4", 0.5], [44, "G4", "E4", 1], [45, "E4", "C4", 3],
    [48, "D5", "B4", 2], [50, "D5", "B4", 1], [51, "F5", "D5", 1.5], [52.5, "D5", "B4", 0.5], [53, "B4", "G4", 1],
    [54, "C5", "G4", 3], [57, "E5", "C5", 3],
    [60, "C5", "E4", 1.5], [61.5, "G4", "E4", 0.5], [62, "E4", "C4", 1],
    [63, "G4", "D4", 1.5], [64.5, "F4", "D4", 0.5], [65, "D4", "B3", 1],
    [66, "C4", "E4", 4.5],
    [70.5, "G5", "E5", 1.2], [72, "C6", "E5", 3.5]
  ];

  const acordes = [
    ["C3", "G3", "C4"], ["C3", "G3", "C4"], ["C3", "G3", "C4"], ["C3", "G3", "C4"],
    ["G3", "B3", "D4"], ["G3", "B3", "D4"], ["C3", "G3", "C4"], ["C3", "G3", "C4"],
    ["F3", "A3", "C4"], ["F3", "A3", "C4"], ["C3", "G3", "C4"], ["C3", "G3", "C4"],
    ["F3", "A3", "C4"], ["F3", "A3", "C4"], ["C3", "G3", "C4"], ["C3", "G3", "C4"],
    ["G3", "B3", "F4"], ["G3", "B3", "D4"], ["C3", "G3", "C4"], ["C3", "G3", "E4"],
    ["C3", "G3", "C4"], ["G3", "B3", "F4"], ["C3", "G3", "C4"], ["C3", "E4", "G4"]
  ];

  melodia.forEach(([p, m, h, d]) => {
    const inicio = t0 + p * pulso;
    const dur = Math.max(0.55, d * pulso * 1.15);
    notaCelesta(N[m], inicio, dur, 0.145);
    if (h) nota(N[h], inicio, dur * 0.95, 0.055, "sine", true);
  });

  acordes.forEach((triada, compas) => {
    const base = t0 + compas * 3 * pulso;
    triada.forEach((n, idx) => {
      nota(N[n], base + idx * pulso, pulso * 1.9, idx === 0 ? 0.075 : 0.048, "triangle", true);
    });
  });
}

// CANCIÓN 2: Chuntunqui Navideño tradicional en 6/8 (Quena + Charango + Bombo + Cascabeles)
function chuntunquiNavidad() {
  if (!audio || silencio || document.hidden) return;
  const N = NOTAS_MUSICALES;
  const c = 0.195; // 1 corchea (6 corcheas = 1 compás de 6/8 = 1.17s)
  const t0 = audio.currentTime + 0.18;

  // Melodía alegre de Chuntunqui en La menor / Do mayor: [corcheaInicio, nota, armonia, durCorcheas]
  const melodia = [
    // Tema A (compases 0-3)
    [0, "E5", "C5", 2], [2, "A5", "E5", 1], [3, "A5", "E5", 1], [4, "G5", "E5", 1], [5, "E5", "C5", 1],
    [6, "G5", "E5", 2], [8, "E5", "C5", 1], [9, "D5", "B4", 1], [10, "C5", "G4", 2],
    [12, "D5", "B4", 1], [13, "E5", "C5", 1], [14, "D5", "B4", 1], [15, "C5", "A4", 1], [16, "B4", "Gs4", 2],
    [18, "A4", "E4", 2], [20, "C5", "A4", 1], [21, "E5", "C5", 3],

    // Tema A repetición con cierre dulce (compases 4-7)
    [24, "E5", "C5", 2], [26, "A5", "E5", 1], [27, "A5", "E5", 1], [28, "G5", "E5", 1], [29, "E5", "C5", 1],
    [30, "F5", "C5", 2], [32, "E5", "C5", 1], [33, "D5", "A4", 1], [34, "C5", "G4", 2],
    [36, "D5", "A4", 1], [37, "C5", "A4", 1], [38, "B4", "Gs4", 1], [39, "C5", "A4", 1], [40, "B4", "Gs4", 1], [41, "Gs4", "E4", 1],
    [42, "A4", "E4", 3], [45, "A4", "C4", 2],

    // Estribillo B festivo en Do mayor (compases 8-11)
    [48, "G5", "E5", 2], [50, "G5", "E5", 1], [51, "E5", "C5", 1], [52, "G5", "E5", 1], [53, "A5", "E5", 1],
    [54, "G5", "D5", 2], [56, "F5", "D5", 1], [57, "E5", "B4", 1], [58, "D5", "B4", 2],
    [60, "F5", "C5", 2], [62, "F5", "C5", 1], [63, "E5", "C5", 1], [64, "D5", "A4", 1], [65, "C5", "G4", 1],
    [66, "D5", "B4", 2], [68, "B4", "G4", 1], [69, "C5", "G4", 3],

    // Estribillo B repetición resolviendo en La menor (compases 12-15)
    [72, "G5", "E5", 2], [74, "G5", "E5", 1], [75, "E5", "C5", 1], [76, "G5", "E5", 1], [77, "A5", "E5", 1],
    [78, "A5", "F5", 2], [80, "G5", "E5", 1], [81, "F5", "C5", 1], [82, "E5", "C5", 2],
    [84, "D5", "A4", 1], [85, "E5", "B4", 1], [86, "F5", "D5", 1], [87, "E5", "B4", 1], [88, "D5", "Gs4", 1], [89, "B4", "Gs4", 1],
    [90, "A4", "E4", 2], [92, "C5", "A4", 1], [93, "A4", "E4", 3],

    // Coda zapateadita final (compases 16-19)
    [96, "C5", "G4", 1], [97, "E5", "C5", 1], [98, "G5", "E5", 1], [99, "A5", "E5", 2], [101, "G5", "E5", 1],
    [102, "F5", "C5", 1], [103, "A5", "F5", 1], [104, "G5", "E5", 1], [105, "E5", "C5", 2], [107, "D5", "A4", 1],
    [108, "E5", "B4", 1], [109, "D5", "B4", 1], [110, "C5", "A4", 1], [111, "B4", "Gs4", 2], [113, "Gs4", "E4", 1],
    [114, "A4", "E4", 1], [115, "C5", "A4", 1], [116, "E5", "C5", 1], [117, "A5", "E5", 3.5]
  ];

  // Acordes por compás para el rasgueo de charango + bajo
  const acordes = [
    ["A3", "C4", "E4", "A4"], ["C4", "E4", "G4", "C5"], ["E3", "Gs4", "B4", "E4"], ["A3", "C4", "E4", "A4"],
    ["A3", "C4", "E4", "A4"], ["F3", "A4", "C5", "F4"], ["E3", "Gs4", "B4", "E4"], ["A3", "C4", "E4", "A4"],
    ["C4", "E4", "G4", "C5"], ["G3", "B4", "D5", "G4"], ["F3", "A4", "C5", "F4"], ["C4", "E4", "G4", "C5"],
    ["C4", "E4", "G4", "C5"], ["F3", "A4", "C5", "F4"], ["E3", "Gs4", "B4", "E4"], ["A3", "C4", "E4", "A4"],
    ["C4", "E4", "G4", "C5"], ["F3", "A4", "C5", "F4"], ["E3", "Gs4", "B4", "E4"], ["A3", "C4", "E4", "A4"]
  ];

  melodia.forEach(([pos, m, h, d]) => {
    const inicio = t0 + pos * c;
    const dur = Math.max(0.2, d * c * 1.05);
    notaQuena(N[m], inicio, dur, 0.135);
    if (h) nota(N[h], inicio, dur * 0.9, 0.045, "sine", true);
  });

  // Ritmo característico del Chuntunqui: bombo + chajchas + rasgueo alegre de charango
  acordes.forEach((ac, compas) => {
    const base = t0 + compas * 6 * c;
    // Bombo en tiempos 0 y 4 del 6/8 (pulso sincopado clásico del chuntunqui)
    golpeBombo(base, 0.15);
    golpeBombo(base + 3.5 * c, 0.11);
    // Cascabeles/chajchas suaves
    golpeChajcha(base + 1 * c, 0.032);
    golpeChajcha(base + 2 * c, 0.028);
    golpeChajcha(base + 4 * c, 0.035);
    golpeChajcha(base + 5 * c, 0.028);

    // Arpegio / rasgueo de charango en 6/8
    [0, 1, 2, 3, 4, 5].forEach(step => {
      const notaCh = ac[step % ac.length];
      notaCharango(N[notaCh], base + step * c, 0.24, step === 0 || step === 3 ? 0.072 : 0.048);
    });
  });
}

function campanaNavidad(indice = 0) {
  if (!audio) return;
  const escala = [523.25, 587.33, 659.25, 783.99, 1046.5];
  const f = escala[indice % escala.length];
  notaCelesta(f, audio.currentTime, 1.15, .17);
}

function sonidoExplosion() {
  if (!audio || silencio) return;
  const largo = Math.floor(audio.sampleRate * .42);
  const buf = audio.createBuffer(1, largo, audio.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < largo; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / largo, 3);
  const src = audio.createBufferSource();
  const g = audio.createGain();
  g.gain.value = .14;
  src.buffer = buf;
  src.connect(g).connect(volumen);
  src.start();
}

// Alterna automáticamente: 1) Noche de Paz -> 2) Chuntunquis de mi tierra (MP3 si existe, o versión sintetizada)
let tieneMp3Chuntunqui = false;

function reproducirSiguientePista() {
  clearTimeout(timerMusica);
  if (pistaActual === 0) {
    $("cancionNombre").textContent = "Noche de Paz · Celesta 🎶";
    cajaMusicalNavidad();
    pistaActual = 1;
    timerMusica = setTimeout(reproducirSiguientePista, 34500);
  } else {
    pistaActual = 0;
    const ch = $("audioChuntunqui");
    if (tieneMp3Chuntunqui && ch) {
      $("cancionNombre").textContent = CONFIG.cancion + " 🎶";
      ch.currentTime = 0;
      ch.volume = .55;
      ch.muted = silencio;
      ch.onended = () => { timerMusica = setTimeout(reproducirSiguientePista, 900); };
      ch.play().catch(() => {
        $("cancionNombre").textContent = "Chuntunqui Navideño 🪕🎄";
        chuntunquiNavidad();
        timerMusica = setTimeout(reproducirSiguientePista, 25200);
      });
    } else {
      $("cancionNombre").textContent = "Chuntunqui Navideño 🪕🎄";
      chuntunquiNavidad();
      timerMusica = setTimeout(reproducirSiguientePista, 25200);
    }
  }
}

function musicaDeFondo() {
  const cancion = $("musica");
  const ch = $("audioChuntunqui");
  cancion.volume = .55;
  cancion.play()
    .then(() => { $("cancionNombre").textContent = CONFIG.cancion + " 🎶"; })
    .catch(() => {
      // Desbloquear chuntunquis.mp3 en celulares durante el toque inicial (si el archivo existe)
      if (ch) {
        ch.muted = true;
        ch.play().then(() => {
          ch.pause();
          ch.currentTime = 0;
          ch.muted = silencio;
          tieneMp3Chuntunqui = true;
        }).catch(() => {
          tieneMp3Chuntunqui = false;
        });
      }
      pistaActual = 0;
      reproducirSiguientePista();
    })
    .finally(() => $("sonando").classList.add("mostrar"));
}

$("mute").addEventListener("click", () => {
  silencio = !silencio;
  if (volumen) volumen.gain.value = silencio ? 0 : .68;
  $("musica").muted = silencio;
  if ($("audioChuntunqui")) $("audioChuntunqui").muted = silencio;
  $("mute").textContent = silencio ? "🔇" : "🔊";
});

/* =====================================================
   7. EXPLOSIÓN NAVIDEÑA AL ABRIR EL REGALO
   ===================================================== */
function copoSVG(color) {
  return `<svg width="34" height="34" viewBox="0 0 34 34"><g stroke="${color}" stroke-width="2.2" stroke-linecap="round">
    <path d="M17 3 v28 M3 17 h28 M7 7 l20 20 M27 7 l-20 20"/></g><circle cx="17" cy="17" r="3" fill="#fff"/></svg>`;
}
function estrellaSVG(color) {
  return `<svg width="32" height="32" viewBox="0 0 32 32"><path d="M16 2 L19.8 11.8 L30 16 L19.8 20.2 L16 30 L12.2 20.2 L2 16 L12.2 11.8 Z" fill="${color}"/></svg>`;
}
function esferaSVG(color) {
  return `<svg width="30" height="36" viewBox="0 0 30 36"><rect x="11" y="2" width="8" height="5" rx="1.5" fill="#f6c95b"/>
    <circle cx="15" cy="21" r="12" fill="${color}"/><ellipse cx="11" cy="16" rx="3" ry="4.5" fill="#fff" opacity=".45"/></svg>`;
}

function lanzarSorpresaCaja() {
  const r = $("regalo").getBoundingClientRect();
  const cx = r.left + r.width / 2;
  const cy = r.top + r.height * .42;
  const cols = coloresFuegos();
  const piezas = [];
  for (let i = 0; i < 12; i++) piezas.push(copoSVG("#ffffff"));
  for (let i = 0; i < 12; i++) piezas.push(estrellaSVG(cols[i % cols.length]));
  for (let i = 0; i < 8; i++) piezas.push(esferaSVG(cols[(i + 1) % cols.length]));

  piezas.forEach((svg, i) => {
    const el = document.createElement("div");
    el.className = "cosita";
    el.innerHTML = svg;
    const lado = i % 2 ? 1 : -1;
    const x = lado * (innerWidth * .28 + Math.random() * innerWidth * .42);
    const y = -(innerHeight * .12 + Math.random() * innerHeight * .48);
    el.style.cssText = `left:${cx}px; top:${cy}px; --x:${x}px; --y:${y}px; --r:${lado * (30 + Math.random() * 150)}deg; animation-delay:${i * .014}s`;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1700);
  });
}

/* =====================================================
   8. FLUJO NARRATIVO: REGALO → ÁRBOL 3D → LUCES → CARTA → SORPRESA
   ===================================================== */
let abierto = false;
let inicioAbierto = 0;
let sorpresaVista = false;
let tiemposLuces = [];
let tiemposCarta = [];
let tiemposSorpresa = [];
let intervaloNotaSorpresa = null;

const ahora = () => performance.now() / 1000;
const mostrar = id => $(id).classList.remove("oculto");
const ocultar = id => $(id).classList.add("oculto");
const limpiarTiempos = lista => { lista.forEach(clearTimeout); lista.length = 0; };

// Paso 1: Abrir la caja de regalo
activarClickYTeclado($("regalo"), () => {
  if (abierto) return;
  iniciarAudio();
  musicaDeFondo();
  $("regalo").classList.add("abierto");
  lanzarSorpresaCaja();
  campanaNavidad(2);

  setTimeout(() => {
    $("capaRegalo").classList.remove("activa");
    abierto = true;
    inicioAbierto = ahora();
  }, 950);

  setTimeout(() => $("titulo").classList.add("mostrar"), 2400);
  setTimeout(() => mostrar("bEncender"), 4800);
});

// Paso 2: Interacción "Enciende la Navidad" (5 esferas en el árbol)
const ESFERAS_ARBOL = [
  { x: 150, y: 120, color: "#ff4265" },
  { x: 118, y: 174, color: "#f6c95b" },
  { x: 184, y: 180, color: "#58b8ff" },
  { x: 102, y: 242, color: "#f6c95b" },
  { x: 196, y: 245, color: "#ff4265" }
];
let lucesEncendidas = 0;

function cambiarInstruccionLuces(html) {
  const el = $("instruccionLuces");
  el.classList.add("cambio");
  tiemposLuces.push(setTimeout(() => {
    el.innerHTML = html;
    el.classList.remove("cambio");
  }, 450));
}

function construirArbolInteractivo() {
  lucesEncendidas = 0;
  ocultar("bAbrirInvitacion");
  $("contadorLuces").textContent = `0 de ${ESFERAS_ARBOL.length} luces encendidas`;

  const esferasMarkup = ESFERAS_ARBOL.map((e, i) => `
    <g class="esfera-btn" data-idx="${i}" role="button" tabindex="0" aria-label="Encender luz ${i + 1}">
      <circle class="esfera-halo" cx="${e.x}" cy="${e.y}" r="22" fill="${e.color}" opacity=".35"/>
      <circle class="esfera-bola" cx="${e.x}" cy="${e.y}" r="13" fill="${e.color}" stroke="#fff" stroke-width="1.5"/>
      <ellipse cx="${e.x - 4}" cy="${e.y - 4}" rx="3.2" ry="4.5" fill="#fff" opacity=".55"/>
    </g>
  `).join("");

  $("arbolInteractivo").className = "arbol-interactivo";
  $("arbolInteractivo").innerHTML = `
    <svg viewBox="0 0 300 345">
      <defs>
        <linearGradient id="pinoGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#2ca560"/>
          <stop offset="100%" stop-color="#0f4729"/>
        </linearGradient>
      </defs>
      <ellipse cx="150" cy="322" rx="95" ry="12" fill="rgba(255,255,255,.16)"/>
      <rect x="134" y="278" width="32" height="42" rx="5" fill="#5c361c"/>
      <path d="M150 56 L78 164 L108 164 L58 232 L92 232 L42 292 L258 292 L208 232 L242 232 L192 164 L222 164 Z"
            fill="url(#pinoGrad)" stroke="rgba(255,240,180,.45)" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M108 156 Q 150 180 192 152 M84 222 Q 150 252 216 218"
            fill="none" stroke="rgba(255,230,130,.55)" stroke-width="3" stroke-dasharray="6 7" stroke-linecap="round"/>
      <g class="estrella-top">
        <path d="M150 12 L159 35 L184 37 L164 52 L171 76 L150 62 L129 76 L136 52 L116 37 L141 35 Z"
              fill="#ffe47a" stroke="#fff9d6" stroke-width="2"/>
      </g>
      ${esferasMarkup}
    </svg>
  `;

  document.querySelectorAll("#arbolInteractivo .esfera-btn").forEach((btn, i) => {
    const encender = () => {
      if (btn.classList.contains("encendida")) return;
      btn.classList.add("encendida");
      campanaNavidad(i);
      const rect = btn.getBoundingClientRect();
      explotar(rect.left + rect.width / 2, rect.top + rect.height / 2, ESFERAS_ARBOL[i].color, 30);

      lucesEncendidas++;
      $("contadorLuces").textContent = `${lucesEncendidas} de ${ESFERAS_ARBOL.length} luces encendidas`;

      if (lucesEncendidas === ESFERAS_ARBOL.length) {
        limpiarTiempos(tiemposLuces);
        $("arbolInteractivo").classList.add("arbol-encendido");
        $("instruccionLuces").innerHTML = "¡Feliz Navidad! ✨🎄";
        $("contadorLuces").textContent = "¡El árbol brilla para recibir a la familia!";
        fiesta(7);
        tiemposLuces.push(setTimeout(() => mostrar("bAbrirInvitacion"), 1600));
      }
    };
    activarClickYTeclado(btn, encender);
  });
}

$("bEncender").addEventListener("click", () => {
  ocultar("bEncender");
  limpiarTiempos(tiemposLuces);
  construirArbolInteractivo();
  $("capaLuces").classList.add("activa");
  $("instruccionLuces").innerHTML = "Pide un deseo navideño… ✨";
  tiemposLuces.push(setTimeout(() => {
    if (lucesEncendidas === 0) {
      cambiarInstruccionLuces("Enciende las luces del árbol 🎄<br><small>(toca cada esfera)</small>");
    }
  }, 2400));
});

$("bAbrirInvitacion").addEventListener("click", () => {
  limpiarTiempos(tiemposLuces);
  $("capaLuces").classList.remove("activa");
  abrirCarta();
});

// Paso 3: Sobre y Carta de Invitación + Listas a los costados
function abrirCarta() {
  limpiarTiempos(tiemposCarta);
  $("capaCarta").classList.remove("leyendo");
  $("sobreSobre").classList.remove("abierto");
  $("sobreCarta").classList.remove("fuera");
  $("buscarIntercambio").value = "";
  renderizarIntercambio("");
  $("capaCarta").classList.add("activa");
}

activarClickYTeclado($("sobreCarta"), () => {
  if ($("sobreSobre").classList.contains("abierto")) return;
  $("sobreSobre").classList.add("abierto");
  campanaNavidad(3);
  tiemposCarta.push(setTimeout(() => $("sobreCarta").classList.add("fuera"), 650));
  tiemposCarta.push(setTimeout(() => {
    $("capaCarta").classList.add("leyendo");
    $("capaCarta").scrollTop = 0;
    $("capaCarta").querySelector(".carta").scrollTop = 0;
    document.querySelectorAll("#texto p").forEach((p, i) => {
      p.classList.remove("ver");
      tiemposCarta.push(setTimeout(() => p.classList.add("ver"), 300 + i * 550));
    });
  }, 1150));
});

// En celular el botón va después de las dos listas; en computadora, dentro de la carta
const vistaAngosta = window.matchMedia("(max-width: 1020px)");
function ubicarBotonCerrar() {
  const destino = vistaAngosta.matches ? $("cartaLayout") : document.querySelector("#cartaLayout .carta");
  destino.appendChild($("bCerrarCarta"));
}
ubicarBotonCerrar();
if (vistaAngosta.addEventListener) vistaAngosta.addEventListener("change", ubicarBotonCerrar);
else vistaAngosta.addListener(ubicarBotonCerrar);

$("bCerrarCarta").addEventListener("click", () => {
  limpiarTiempos(tiemposCarta);
  $("capaCarta").classList.remove("activa");
  if (!sorpresaVista) {
    sorpresaVista = true;
    setTimeout(abrirSorpresa, 550);
    return;
  }
  terminar();
});

// Paso 4: Sorpresa animada (Trineo de Santa + Programa de Nochebuena)
function armarTrineoSVG() {
  return `
    <svg viewBox="0 0 400 175" aria-label="Trineo de Santa volando en Nochebuena">
      <circle cx="38" cy="28" r="1.8" fill="#fff" opacity=".8"/>
      <circle cx="96" cy="46" r="1.4" fill="#ffe999" opacity=".7"/>
      <circle cx="155" cy="24" r="2" fill="#fff" opacity=".85"/>
      <circle cx="242" cy="34" r="1.6" fill="#ffe999" opacity=".8"/>
      <circle cx="322" cy="36" r="1.8" fill="#fff" opacity=".85"/>
      <circle cx="362" cy="52" r="1.5" fill="#fff" opacity=".75"/>
      <g class="estela-estrella" style="animation-delay:.1s"><path d="M56 84 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z" fill="#ffe27a"/></g>
      <g class="estela-estrella" style="animation-delay:.4s"><path d="M90 76 l1.8 4.5 4.5 1.8 -4.5 1.8 -1.8 4.5 -1.8 -4.5 -4.5 -1.8 4.5 -1.8z" fill="#fff"/></g>
      <g class="estela-estrella" style="animation-delay:.7s"><path d="M126 86 l2.2 5.5 5.5 2.2 -5.5 2.2 -2.2 5.5 -2.2 -5.5 -5.5 -2.2 5.5 -2.2z" fill="#ffe27a"/></g>
      <g id="grupoTrineo">
        <path d="M118 96 Q 158 100 198 92 Q 208 88 205 80" fill="none" stroke="#f6c95b" stroke-width="3" stroke-linecap="round"/>
        <path d="M136 96 L138 86 M178 94 L176 84" stroke="#f6c95b" stroke-width="2.5"/>
        <path d="M124 88 L128 66 Q 140 76 164 76 L192 72 Q 198 86 184 90 L132 90 Z" fill="#d92b4b" stroke="#f6c95b" stroke-width="2"/>
        <circle cx="144" cy="68" r="11" fill="#8b5a2b"/>
        <rect x="134" y="60" width="9" height="9" fill="#22c55e" transform="rotate(-12 138 64)"/>
        <rect x="145" y="57" width="8" height="8" fill="#f6c95b" transform="rotate(14 149 61)"/>
        <circle cx="171" cy="66" r="8" fill="#d92b4b"/>
        <circle cx="172" cy="56" r="6" fill="#ffd9b3"/>
        <path d="M166 54 Q 172 44 180 52 Z" fill="#d92b4b"/>
        <circle cx="180" cy="51" r="2.3" fill="#fff"/>
        <path d="M168 58 Q 173 64 178 58" fill="#fff"/>
        <path d="M182 68 Q 214 78 240 68 M182 70 Q 238 82 288 66" fill="none" stroke="#f6c95b" stroke-width="1.2" opacity=".85"/>
        <g transform="translate(232 62)">
          <ellipse cx="14" cy="14" rx="13" ry="6.5" fill="#9c6236"/>
          <circle cx="27" cy="8" r="5" fill="#9c6236"/>
          <path d="M26 3 L24 -4 M26 -1 L29 -4 M28 3 L32 -3" stroke="#5c361c" stroke-width="1.6" stroke-linecap="round"/>
          <path d="M5 18 L0 26 M10 19 L8 27 M19 19 L23 27 M23 18 L29 25" stroke="#7a4824" stroke-width="2.2" stroke-linecap="round"/>
          <circle cx="32" cy="9" r="1.8" fill="#ff3b5c"/>
        </g>
        <g transform="translate(278 54)">
          <ellipse cx="14" cy="14" rx="13" ry="6.5" fill="#b07242"/>
          <circle cx="27" cy="8" r="5" fill="#b07242"/>
          <path d="M26 3 L24 -4 M26 -1 L29 -4 M28 3 L32 -3" stroke="#5c361c" stroke-width="1.6" stroke-linecap="round"/>
          <path d="M5 18 L0 26 M10 19 L8 27 M19 19 L23 27 M23 18 L29 25" stroke="#854f27" stroke-width="2.2" stroke-linecap="round"/>
          <circle cx="32.5" cy="9" r="2.6" fill="#ff2e4c"/>
        </g>
      </g>
      <path d="M0 148 Q 95 122 200 142 T 400 136 L400 175 L0 175 Z" fill="#182744"/>
      <path d="M0 156 Q 120 138 240 155 T 400 148 L400 175 L0 175 Z" fill="#dceeff" opacity=".92"/>
      <g transform="translate(48 122)">
        <rect x="0" y="10" width="28" height="20" fill="#2c3e5e"/>
        <polygon points="-3,10 14,-2 31,10" fill="#fff"/>
        <rect x="6" y="15" width="6" height="6" fill="#ffe27a"/>
        <rect x="16" y="15" width="6" height="6" fill="#ffe27a"/>
      </g>
      <g transform="translate(158 126)">
        <rect x="0" y="10" width="34" height="22" fill="#3a2944"/>
        <polygon points="-4,10 17,-4 38,10" fill="#fff"/>
        <rect x="7" y="16" width="7" height="7" fill="#ffe27a"/>
        <rect x="20" y="16" width="7" height="7" fill="#ffe27a"/>
      </g>
      <g transform="translate(308 120)">
        <rect x="0" y="10" width="30" height="22" fill="#243a54"/>
        <polygon points="-3,10 15,-2 33,10" fill="#fff"/>
        <rect x="11" y="16" width="8" height="8" fill="#ffe27a"/>
      </g>
    </svg>
  `;
}

function abrirSorpresa() {
  limpiarTiempos(tiemposSorpresa);
  clearInterval(intervaloNotaSorpresa);

  $("tituloSorpresa").textContent = CONFIG.tituloSorpresa;
  $("tituloSorpresa").classList.remove("ver");
  $("escenarioTrineo").className = "escenario-trineo";
  $("escenarioTrineo").innerHTML = armarTrineoSVG();
  $("notaSorpresa").textContent = "";
  ocultar("bCerrarSorpresa");

  const lista = $("programaLista");
  lista.textContent = "";
  CONFIG.programa.forEach(item => {
    const card = document.createElement("div");
    card.className = "programa-item";
    const ico = document.createElement("span");
    ico.className = "programa-ico";
    ico.textContent = item.ico;
    const info = document.createElement("div");
    const st = document.createElement("strong");
    st.textContent = item.titulo;
    const sp = document.createElement("span");
    sp.textContent = item.desc;
    info.append(st, sp);
    card.append(ico, info);
    lista.appendChild(card);
  });

  $("capaSorpresa").classList.add("activa");

  tiemposSorpresa.push(setTimeout(() => $("tituloSorpresa").classList.add("ver"), 250));
  tiemposSorpresa.push(setTimeout(() => {
    $("escenarioTrineo").classList.add("trineo-volando");
    campanaNavidad(0);
    setTimeout(() => campanaNavidad(2), 260);
    setTimeout(() => campanaNavidad(4), 520);
  }, 500));

  tiemposSorpresa.push(setTimeout(() => {
    $("escenarioTrineo").classList.add("trineo-flotando");
  }, 3950));

  document.querySelectorAll("#programaLista .programa-item").forEach((el, i) => {
    tiemposSorpresa.push(setTimeout(() => el.classList.add("ver"), 1100 + i * 480));
  });

  const inicioTexto = 1200 + CONFIG.programa.length * 480 + 400;
  tiemposSorpresa.push(setTimeout(() => {
    fiesta(5);
    const t0 = performance.now();
    intervaloNotaSorpresa = setInterval(() => {
      const i = Math.floor((performance.now() - t0) / 36);
      $("notaSorpresa").textContent = CONFIG.notaSorpresa.slice(0, i);
      if (i >= CONFIG.notaSorpresa.length) {
        clearInterval(intervaloNotaSorpresa);
        mostrar("bCerrarSorpresa");
      }
    }, 35);
  }, inicioTexto));
}

$("bCerrarSorpresa").addEventListener("click", () => {
  limpiarTiempos(tiemposSorpresa);
  clearInterval(intervaloNotaSorpresa);
  $("capaSorpresa").classList.remove("activa");
  terminar();
});

function terminar() {
  mostrar("bVerCarta");
  mostrar("bVerSorpresa");
  mostrar("bFuegos");
  fiesta(4);
}

$("bVerCarta").addEventListener("click", abrirCarta);
$("bVerSorpresa").addEventListener("click", abrirSorpresa);
$("bFuegos").addEventListener("click", () => fiesta(6));

/* =====================================================
   9. APLICAR TEMA CLÁSICO CÁLIDO
   ===================================================== */
function aplicarTema(nuevoTema) {
  if (!PALETAS_3D[nuevoTema]) return;
  temaActual = nuevoTema;
  document.body.setAttribute("data-tema", nuevoTema);
  const metaTema = document.querySelector('meta[name="theme-color"]');
  if (metaTema) metaTema.setAttribute("content", "#" + PALETAS_3D[nuevoTema].fondo.toString(16).padStart(6, "0"));
  if (mundo) mundo.aplicarTema(nuevoTema);
}
aplicarTema(temaActual);

/* =====================================================
   10. BUCLE PRINCIPAL DE ANIMACIÓN Y RESIZE
   ===================================================== */
function animar() {
  requestAnimationFrame(animar);
  const t = ahora();
  const tapado = document.querySelector("#capaCarta.activa, #capaSorpresa.activa");
  if (mundo && !tapado) {
    mundo.actualizar(t, abierto, abierto ? t - inicioAbierto : 0);
  }
  dibujarFuegos();
}
animar();

addEventListener("resize", () => {
  if (mundo) mundo.ajustar();
  ajustarLienzo();
});
