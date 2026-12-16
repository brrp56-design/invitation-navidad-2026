/* =====================================================
   1. PERSONALIZA TU INVITACIÓN DE NOCHEBUENA AQUÍ
   ===================================================== */
const CONFIG = {
  // Paleta inicial: "nocturno" | "clasico" | "invierno"
  tema: "nocturno",

  // Ponlo en false cuando ya hayas elegido tu color y vayas a enviar la invitación
  modoEditor: true,

  // Textos principales
  tituloPrincipal: "Feliz Navidad",
  subtitulo: "Reunión de Nochebuena · 24 de Diciembre",
  subtituloRegalo: "Nochebuena · 24 de Diciembre",
  etiquetaCarta: "INVITACIÓN ESPECIAL DE NOCHEBUENA",

  // Fecha y hora del evento (formato AAAA-MM-DDTHH:MM:SS para la cuenta regresiva)
  fechaObjetivo: "2026-12-24T20:00:00",

  // Detalles que aparecen en la tarjeta de invitación
  evento: {
    fecha: "Jueves 24 de diciembre de 2026",
    hora: "8:00 PM",
    lugar: "Nuestra casa · (edita aquí tu dirección)",
    detalleExtraTitulo: "Para compartir",
    detalleExtra: "Ven con tu mejor sonrisa; compartiremos cena, brindis y música navideña 🎄"
  },

  // Confirmación por WhatsApp (código de país + número, sin '+' ni espacios; ej: "59170000000")
  // Si lo dejas vacío "", abrirá WhatsApp para que el invitado elija a quién enviarlo.
  whatsappNumero: "",

  // Enlace de Google Maps (si lo dejas vacío "", el botón de mapa se oculta automáticamente)
  urlMapa: "https://maps.google.com/",

  // Firma al final de la carta
  firma: "Con mucho cariño, te esperamos ✨",

  // Nombre de la canción si agregas un archivo musica.mp3 en esta misma carpeta
  cancion: "Noche de Paz · Navidad",

  // Mensaje de la invitación (cada elemento es un párrafo)
  carta: [
    "Llega la noche más mágica del año y no sería lo mismo sin tu compañía. Queremos invitarte a celebrar juntos esta Nochebuena rodeados de risas, abrazos y buenos deseos.",
    "Hemos preparado una velada muy especial para compartir la cena, disfrutar buena música y recibir la medianoche brindando por todo lo vivido y lo hermoso que viene.",
    "¡Tu presencia es el mejor regalo que podríamos tener este 24 de diciembre!"
  ],

  // Escena sorpresa: programa de la noche
  tituloSorpresa: "Nuestra Nochebuena ✨",
  programa: [
    { ico: "🥂", titulo: "8:00 PM · Bienvenida y música", desc: "Recibimiento cálido, fotos y ambiente navideño." },
    { ico: "🍽️", titulo: "9:30 PM · Cena de Nochebuena", desc: "Compartimos la mesa y los sabores de Navidad." },
    { ico: "🎁", titulo: "11:00 PM · Juegos y detalles", desc: "Momentos divertidos, risas y buenos recuerdos." },
    { ico: "🎄", titulo: "12:00 AM · ¡Feliz Navidad!", desc: "Brindis de medianoche y abrazos para todos." }
  ],
  notaSorpresa: "Que la luz de esta Navidad ilumine tu hogar… ¡te esperamos el 24! ✨🎄"
};

/* =====================================================
   2. PALETAS 3D Y PERSONALIZACIÓN POR ENLACE (?para=...)
   ===================================================== */
const PALETAS_3D = {
  nocturno: {
    fondo: 0x060913,
    hojasA: "#1c7c48",
    hojasB: "#0f4729",
    guirnalda: "#f6c95b",
    esferas: ["#ff3b5c", "#f6c95b", "#fff3c4", "#ff7597"],
    baseA: "#fff2c2",
    baseB: "#f6c95b",
    baseC: "#691227",
    textoA: "#ffe082",
    textoB: "#ff9eb5",
    fuegos: ["#f6c95b", "#fff2c2", "#ff3b5c", "#ffffff", "#4ade80"]
  },
  clasico: {
    fondo: 0x071911,
    hojasA: "#229653",
    hojasB: "#114d2b",
    guirnalda: "#f3c64f",
    esferas: ["#e63946", "#f3c64f", "#fff4cc", "#ff7b54"],
    baseA: "#fff3c7",
    baseB: "#d62828",
    baseC: "#14452b",
    textoA: "#ffe28a",
    textoB: "#ffb3a7",
    fuegos: ["#f3c64f", "#e63946", "#fff3c7", "#38b000", "#ffffff"]
  },
  invierno: {
    fondo: 0x061021,
    hojasA: "#68c7f5",
    hojasB: "#1f5a99",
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

function activarClickYTeclado(el, handler) {
  el.addEventListener("click", handler);
  el.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handler(e);
    }
  });
}

// Poblar textos iniciales de forma segura (textContent)
function inicializarTextos() {
  document.title = invitado
    ? `Invitación de Nochebuena para ${invitado} 🎄`
    : `${CONFIG.tituloPrincipal} · ${CONFIG.subtitulo}`;

  $("para").textContent = invitado ? `Para: ${invitado} 🎄` : "Para ti 🎄";
  $("subRegalo").textContent = CONFIG.subtituloRegalo;
  $("tituloPrincipal").textContent = CONFIG.tituloPrincipal;
  $("subtituloEvento").textContent = invitado
    ? `${invitado}, estás invitado/a · 24 de Dic`
    : CONFIG.subtitulo;

  $("etiquetaEvento").textContent = CONFIG.etiquetaCarta;
  $("saludo").textContent = invitado ? `¡Hola, ${invitado}!` : "¡Querida familia y amigos!";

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

  // Enlace de confirmación por WhatsApp
  const msgRsvp = invitado
    ? `¡Hola! Soy ${invitado} 🎄 Confirmo mi asistencia a la reunión de Nochebuena el 24 de diciembre. ¡Nos vemos ahí! ✨`
    : `¡Hola! 🎄 Confirmo mi asistencia a la reunión de Nochebuena el 24 de diciembre. ¡Nos vemos ahí! ✨`;
  const numLimpio = CONFIG.whatsappNumero.replace(/\D/g, "");
  $("bWhatsapp").href = `https://wa.me/${numLimpio}?text=${encodeURIComponent(msgRsvp)}`;

  // Enlace de mapa
  if (CONFIG.urlMapa) {
    $("bMapa").href = CONFIG.urlMapa;
  } else {
    $("bMapa").classList.add("oculto");
  }

  // Decoración superior de la carta (estrella de Belén)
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
}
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
   4. EL MUNDO 3D NAVIDEÑO (Árbol de partículas + nieve + luna)
   ===================================================== */
function crearMundoNavidad3D(temaInicial) {
  let pal = PALETAS_3D[temaInicial];

  const escena = new THREE.Scene();
  escena.fog = new THREE.FogExp2(pal.fondo, 0.028);

  const camara = new THREE.PerspectiveCamera(50, innerWidth / innerHeight, 0.1, 300);
  const esCelular = innerWidth / innerHeight < 0.85 || innerWidth < 768;
  camara.position.set(0, esCelular ? 2.4 : 3.2, esCelular ? 14.5 : 10.5);

  const render = new THREE.WebGLRenderer({ antialias: !esCelular, powerPreference: "high-performance" });
  render.setPixelRatio(Math.min(devicePixelRatio, esCelular ? 1.5 : 2));
  render.setSize(innerWidth, innerHeight);
  render.setClearColor(pal.fondo);
  render.domElement.className = "webgl-bg";
  document.body.prepend(render.domElement);

  const controles = new THREE.OrbitControls(camara, render.domElement);
  controles.target.set(0, esCelular ? 0.15 : 0.4, 0);
  controles.enableDamping = true;
  controles.enablePan = false;
  controles.minDistance = 5.5;
  controles.maxDistance = 21;
  controles.autoRotate = true;
  controles.autoRotateSpeed = 0.55;

  // Luces
  escena.add(new THREE.AmbientLight(0xdce6ff, 0.55));
  const luzEstrella = new THREE.PointLight(0xffdf80, 2.4, 15);
  luzEstrella.position.set(0, 3.4, 0.5);
  escena.add(luzEstrella);
  const luzArbol = new THREE.PointLight(0xffefc2, 1.35, 14);
  luzArbol.position.set(3, 1.5, 5);
  escena.add(luzArbol);
  const luzSolarLuna = new THREE.DirectionalLight(0xeef2ff, 0.85);
  luzSolarLuna.position.set(-7, 4, 4);
  escena.add(luzSolarLuna);

  function texturaRadial(colores, tam = 128) {
    const c = document.createElement("canvas");
    c.width = c.height = tam;
    const g = c.getContext("2d");
    const m = tam / 2;
    const grad = g.createRadialGradient(m, m, 0, m, m, m);
    colores.forEach(([p, col]) => grad.addColorStop(p, col));
    g.fillStyle = grad;
    g.fillRect(0, 0, tam, tam);
    return new THREE.CanvasTexture(c);
  }

  const texPunto = texturaRadial([
    [0, "rgba(255,255,255,1)"],
    [0.35, "rgba(255,255,255,.65)"],
    [1, "rgba(255,255,255,0)"]
  ]);
  const texNieve = texturaRadial([
    [0, "rgba(255,255,255,1)"],
    [0.45, "rgba(230,245,255,.8)"],
    [1, "rgba(200,230,255,0)"]
  ], 64);

  function texturaEstrella(color) {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const g = c.getContext("2d");
    g.translate(64, 64);
    g.fillStyle = color;
    g.shadowColor = color;
    g.shadowBlur = 18;
    g.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 ? 18 : 48;
      const a = -Math.PI / 2 + i * Math.PI / 5;
      g.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    g.closePath();
    g.fill();
    return new THREE.CanvasTexture(c);
  }

  /* ---------- GRUPO PRINCIPAL DEL ÁRBOL ---------- */
  const grupoArbol = new THREE.Group();
  escena.add(grupoArbol);

  // 1) Follaje del árbol con ramas escalonadas tipo pino real
  const cantHojas = esCelular ? 3400 : 5600;
  const posHojas = new Float32Array(cantHojas * 3);
  const colHojas = new Float32Array(cantHojas * 3);
  const metaHojas = new Float32Array(cantHojas); // mezcla color interno/externo + altura
  const esPuntaHoja = new Uint8Array(cantHojas);

  const niveles = 7;
  for (let i = 0; i < cantHojas; i++) {
    const hNorm = Math.pow(Math.random(), 0.78); // 0 = cima, 1 = base
    const nivelExacto = hNorm * niveles;
    const fracNivel = nivelExacto - Math.floor(nivelExacto);
    // Cada piso se abre hacia afuera y cae suavemente como rama de pino
    const perfilPiso = 0.62 + 0.46 * Math.pow(fracNivel, 0.85);
    const ang = Math.random() * Math.PI * 2;
    const ramasPorPiso = 7 + Math.floor(hNorm * 5);
    const ondaRama = 0.84 + 0.16 * Math.cos(ang * ramasPorPiso + Math.floor(nivelExacto) * 1.3);

    const radioBaseNivel = (0.14 + hNorm * 2.45) * perfilPiso * ondaRama;
    const prof = Math.pow(Math.random(), 0.42); // más densidad en el borde exterior
    const r = radioBaseNivel * (0.28 + 0.72 * prof);
    // Caída sutil en las puntas de cada rama
    const caida = prof * fracNivel * 0.22;
    const y = 3.05 - hNorm * 5.25 - caida + (Math.random() - 0.5) * 0.12;

    posHojas[i * 3] = Math.cos(ang) * r;
    posHojas[i * 3 + 1] = y;
    posHojas[i * 3 + 2] = Math.sin(ang) * r;
    metaHojas[i] = 1 - prof * 0.75; // exterior más luminoso, interior más profundo
    esPuntaHoja[i] = prof > 0.88 && Math.random() < 0.28 ? 1 : 0; // puntitas escarchadas/brillantes
  }
  const geoHojas = new THREE.BufferGeometry();
  geoHojas.setAttribute("position", new THREE.BufferAttribute(posHojas, 3));
  geoHojas.setAttribute("color", new THREE.BufferAttribute(colHojas, 3));
  const matHojas = new THREE.PointsMaterial({
    size: esCelular ? 0.145 : 0.135,
    map: texPunto,
    vertexColors: true,
    transparent: true,
    opacity: 0.94,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });
  const hojasMesh = new THREE.Points(geoHojas, matHojas);
  grupoArbol.add(hojasMesh);

  // 2) Doble guirnalda espiral luminosa envolviendo el contorno del pino
  const cantGuirnalda = esCelular ? 900 : 1400;
  const posGuir = new Float32Array(cantGuirnalda * 3);
  for (let i = 0; i < cantGuirnalda; i++) {
    const hebra = i % 2;
    const p = (i / cantGuirnalda);
    const hNorm = 1 - p;
    const nivelExacto = hNorm * niveles;
    const fracNivel = nivelExacto - Math.floor(nivelExacto);
    const perfilPiso = 0.68 + 0.4 * Math.pow(fracNivel, 0.85);
    const radio = (0.14 + hNorm * 2.48) * perfilPiso + 0.08;
    const ang = p * Math.PI * 13 + hebra * Math.PI;
    const y = 3.0 - hNorm * 5.18 + Math.sin(p * Math.PI * 26) * 0.05;
    posGuir[i * 3] = Math.cos(ang) * radio + (Math.random() - 0.5) * 0.05;
    posGuir[i * 3 + 1] = y + (Math.random() - 0.5) * 0.04;
    posGuir[i * 3 + 2] = Math.sin(ang) * radio + (Math.random() - 0.5) * 0.05;
  }
  const geoGuir = new THREE.BufferGeometry();
  geoGuir.setAttribute("position", new THREE.BufferAttribute(posGuir, 3));
  const matGuir = new THREE.PointsMaterial({
    size: 0.155,
    map: texPunto,
    color: new THREE.Color(pal.guirnalda),
    transparent: true,
    opacity: 0.95,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });
  const guirnaldaMesh = new THREE.Points(geoGuir, matGuir);
  grupoArbol.add(guirnaldaMesh);

  // 3) Esferas 3D metálicas brillantes colgando en las ramas + lucecitas titilantes
  const esferasMesh3D = [];
  const geoEsfera = new THREE.SphereGeometry(0.115, 16, 16);
  const cantEsferasMesh = esCelular ? 34 : 46;
  for (let i = 0; i < cantEsferasMesh; i++) {
    const hNorm = 0.12 + (i / cantEsferasMesh) * 0.82;
    const nivelExacto = hNorm * niveles;
    const fracNivel = nivelExacto - Math.floor(nivelExacto);
    const perfilPiso = 0.66 + 0.42 * Math.pow(fracNivel, 0.85);
    const radio = (0.14 + hNorm * 2.42) * perfilPiso + 0.04;
    const ang = i * 2.39996; // ángulo áureo para distribución pareja
    const y = 2.98 - hNorm * 5.15 - fracNivel * 0.12;

    const col = new THREE.Color(pal.esferas[i % pal.esferas.length]);
    const mat = new THREE.MeshStandardMaterial({
      color: col,
      emissive: col,
      emissiveIntensity: 0.32,
      roughness: 0.22,
      metalness: 0.72
    });
    const bola = new THREE.Mesh(geoEsfera, mat);
    const tam = 0.82 + (i % 3) * 0.2;
    bola.scale.setScalar(tam);
    bola.position.set(Math.cos(ang) * radio, y, Math.sin(ang) * radio);
    bola.userData = { idx: i, fase: Math.random() * 6.28 };
    grupoArbol.add(bola);
    esferasMesh3D.push(bola);
  }

  // Lucecitas de hada cálidas titilando entre las ramas
  const esferas3D = [];
  const cantLuces = esCelular ? 55 : 85;
  for (let i = 0; i < cantLuces; i++) {
    const hNorm = 0.06 + Math.random() * 0.9;
    const nivelExacto = hNorm * niveles;
    const fracNivel = nivelExacto - Math.floor(nivelExacto);
    const perfilPiso = 0.64 + 0.42 * Math.pow(fracNivel, 0.85);
    const radio = (0.14 + hNorm * 2.46) * perfilPiso + 0.06;
    const ang = Math.random() * Math.PI * 2;
    const y = 3.0 - hNorm * 5.2;
    const mat = new THREE.SpriteMaterial({
      map: texPunto,
      color: new THREE.Color(pal.esferas[i % pal.esferas.length]),
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const s = new THREE.Sprite(mat);
    s.position.set(Math.cos(ang) * radio, y, Math.sin(ang) * radio);
    s.userData = { idx: i, fase: Math.random() * 6, baseTam: 0.18 + Math.random() * 0.16 };
    grupoArbol.add(s);
    esferas3D.push(s);
  }

  // 4) Tronco y regalitos 3D al pie del árbol
  const tronco = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.36, 0.82, 16),
    new THREE.MeshStandardMaterial({ color: 0x4d2d18, roughness: 0.9 })
  );
  tronco.position.y = -2.56;
  grupoArbol.add(tronco);

  const regalosBase = [
    { x: 1.05, z: 0.85, w: 0.56, h: 0.44, d: 0.56, col: 0xd92b4b, cin: 0xf6c95b, rot: 0.35 },
    { x: -1.15, z: 0.7, w: 0.62, h: 0.5, d: 0.5, col: 0x1e6f43, cin: 0xffd766, rot: -0.4 },
    { x: 0.18, z: 1.32, w: 0.48, h: 0.38, d: 0.48, col: 0xf6c95b, cin: 0xd92b4b, rot: 0.18 },
    { x: -0.45, z: -1.18, w: 0.58, h: 0.46, d: 0.54, col: 0x2a66a8, cin: 0xffffff, rot: 0.62 },
    { x: 1.12, z: -0.78, w: 0.5, h: 0.42, d: 0.46, col: 0xa82a54, cin: 0xffe49c, rot: -0.25 }
  ];
  regalosBase.forEach(r => {
    const box = new THREE.Group();
    const caja = new THREE.Mesh(
      new THREE.BoxGeometry(r.w, r.h, r.d),
      new THREE.MeshStandardMaterial({ color: r.col, roughness: 0.45, metalness: 0.12 })
    );
    const matCinta = new THREE.MeshStandardMaterial({ color: r.cin, roughness: 0.3, metalness: 0.55, emissive: r.cin, emissiveIntensity: 0.14 });
    const c1 = new THREE.Mesh(new THREE.BoxGeometry(r.w + 0.02, r.h + 0.02, 0.08), matCinta);
    const c2 = new THREE.Mesh(new THREE.BoxGeometry(0.08, r.h + 0.02, r.d + 0.02), matCinta);
    box.add(caja, c1, c2);
    box.position.set(r.x, -2.88 + r.h / 2, r.z);
    box.rotation.y = r.rot;
    grupoArbol.add(box);
  });

  // 5) Estrella brillante multicapa en la cima
  const estrellaTop = new THREE.Sprite(new THREE.SpriteMaterial({
    map: texturaEstrella("#fff5be"),
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  }));
  estrellaTop.position.set(0, 3.28, 0);
  estrellaTop.scale.setScalar(1.38);
  grupoArbol.add(estrellaTop);

  const haloEstrella = new THREE.Sprite(new THREE.SpriteMaterial({
    map: texturaRadial([
      [0, "rgba(255,250,215,.9)"],
      [0.32, "rgba(255,215,105,.38)"],
      [1, "rgba(255,200,80,0)"]
    ]),
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  }));
  haloEstrella.position.copy(estrellaTop.position);
  haloEstrella.scale.setScalar(3.3);
  grupoArbol.add(haloEstrella);

  /* ---------- BASE NEVADA ESPIRAL (GALAXIA NAVIDEÑA) ---------- */
  const cantBase = esCelular ? 5200 : 11000;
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
    posBase[i * 3 + 1] = disp() * 0.25;
    posBase[i * 3 + 2] = Math.sin(ang) * r + disp();
    metaBase[i] = r / radioBase;
  }
  const geoBase = new THREE.BufferGeometry();
  geoBase.setAttribute("position", new THREE.BufferAttribute(posBase, 3));
  geoBase.setAttribute("color", new THREE.BufferAttribute(colBase, 3));
  const baseGalaxia = new THREE.Points(geoBase, new THREE.PointsMaterial({
    size: 0.085,
    map: texPunto,
    vertexColors: true,
    transparent: true,
    opacity: 0.85,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  }));
  baseGalaxia.position.y = -2.9;
  escena.add(baseGalaxia);

  /* ---------- NIEVE 3D CAYENDO SUAVEMENTE ---------- */
  const cantNieve = esCelular ? 380 : 650;
  const posNieve = new Float32Array(cantNieve * 3);
  const velNieve = new Float32Array(cantNieve);
  for (let i = 0; i < cantNieve; i++) {
    posNieve[i * 3] = (Math.random() - 0.5) * 24;
    posNieve[i * 3 + 1] = -3 + Math.random() * 14;
    posNieve[i * 3 + 2] = (Math.random() - 0.5) * 24;
    velNieve[i] = 0.012 + Math.random() * 0.022;
  }
  const geoNieve = new THREE.BufferGeometry();
  geoNieve.setAttribute("position", new THREE.BufferAttribute(posNieve, 3));
  const nieve3D = new THREE.Points(geoNieve, new THREE.PointsMaterial({
    size: 0.16,
    map: texNieve,
    color: 0xffffff,
    transparent: true,
    opacity: 0.85,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  }));
  escena.add(nieve3D);

  /* ---------- LUNA 3D REALISTA Y CIELO ESTRELLADO ---------- */
  function crearTexturaLunaRealista() {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 256;
    const g = c.getContext("2d");

    // Base mineral lunar suave y tenue (plateado-perla sereno)
    const base = g.createLinearGradient(0, 0, 0, 256);
    base.addColorStop(0, "#a8aebc");
    base.addColorStop(0.5, "#c4c8d1");
    base.addColorStop(1, "#9ea4b2");
    g.fillStyle = base;
    g.fillRect(0, 0, 512, 256);

    // Semilla determinista para que la luna siempre salga bonita y natural
    let seed = 24122026;
    const rnd = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };

    // Mares lunares bien definidos y realistas
    const mares = [
      [155, 96, 68, 42, .48], [225, 110, 54, 38, .44], [280, 92, 58, 34, .42],
      [335, 122, 46, 36, .46], [190, 148, 52, 28, .36], [118, 132, 44, 32, .38],
      [388, 108, 28, 22, .40], [260, 152, 40, 26, .34], [312, 78, 36, 22, .30]
    ];
    mares.forEach(([x, y, rx, ry, op]) => {
      const grad = g.createRadialGradient(x, y, rx * .1, x, y, Math.max(rx, ry));
      grad.addColorStop(0, `rgba(48, 54, 68, ${op})`);
      grad.addColorStop(0.6, `rgba(68, 74, 90, ${op * .62})`);
      grad.addColorStop(1, "rgba(85, 92, 108, 0)");
      g.save();
      g.translate(x, y);
      g.scale(1, ry / rx);
      g.fillStyle = grad;
      g.beginPath();
      g.arc(0, 0, rx, 0, Math.PI * 2);
      g.fill();
      g.restore();
    });

    // Microtextura fina de regolito
    for (let i = 0; i < 1600; i++) {
      const x = rnd() * 512, y = rnd() * 256, r = 0.6 + rnd() * 2.2;
      g.fillStyle = rnd() > 0.5
        ? `rgba(225,228,235,${0.05 + rnd() * 0.08})`
        : `rgba(48,54,68,${0.05 + rnd() * 0.1})`;
      g.beginPath();
      g.arc(x, y, r, 0, Math.PI * 2);
      g.fill();
    }

    // Cráteres con sombra interna y borde iluminado sutil
    for (let i = 0; i < 120; i++) {
      const x = 14 + rnd() * 484;
      const y = 18 + rnd() * 220;
      const r = 1.8 + Math.pow(rnd(), 2.3) * 14;
      g.fillStyle = `rgba(46, 52, 66, ${0.22 + rnd() * 0.2})`;
      g.beginPath();
      g.arc(x + r * .14, y + r * .14, r, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = `rgba(150, 154, 164, ${0.24 + rnd() * 0.14})`;
      g.beginPath();
      g.arc(x, y, r * .8, 0, Math.PI * 2);
      g.fill();
      g.strokeStyle = `rgba(225, 228, 236, ${0.22 + rnd() * 0.2})`;
      g.lineWidth = Math.max(0.7, r * .12);
      g.beginPath();
      g.arc(x, y, r * .94, Math.PI * .95, Math.PI * 1.75);
      g.stroke();
    }

    // Cráter tipo Tycho con rayos suaves
    const tx = 235, ty = 192;
    g.save();
    g.translate(tx, ty);
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2 + rnd() * .2;
      const len = 18 + rnd() * 34;
      const rg = g.createLinearGradient(0, 0, Math.cos(a) * len, Math.sin(a) * len);
      rg.addColorStop(0, "rgba(220,224,232,.28)");
      rg.addColorStop(1, "rgba(220,224,232,0)");
      g.strokeStyle = rg;
      g.lineWidth = 1.3;
      g.beginPath();
      g.moveTo(0, 0);
      g.lineTo(Math.cos(a) * len, Math.sin(a) * len);
      g.stroke();
    }
    g.fillStyle = "rgba(225,228,235,.42)";
    g.beginPath();
    g.arc(0, 0, 5.2, 0, Math.PI * 2);
    g.fill();
    g.restore();

    const tex = new THREE.CanvasTexture(c);
    tex.anisotropy = 4;
    return tex;
  }

  const texLuna = crearTexturaLunaRealista();
  const grupoLuna = new THREE.Group();
  grupoLuna.position.set(esCelular ? 2.45 : 3.55, esCelular ? 4.35 : 3.9, -4.6);

  const lunaEsfera = new THREE.Mesh(
    new THREE.SphereGeometry(esCelular ? 0.96 : 1.16, 48, 48),
    new THREE.MeshStandardMaterial({
      map: texLuna,
      bumpMap: texLuna,
      bumpScale: 0.042,
      emissiveMap: texLuna,
      emissive: new THREE.Color(0xbcc6db),
      emissiveIntensity: 0.16,
      roughness: 0.96,
      metalness: 0.0
    })
  );
  lunaEsfera.rotation.y = -0.6;
  grupoLuna.add(lunaEsfera);

  // Halo atmosférico muy suave y tenue (no tapa los cráteres)
  const haloLuna = new THREE.Sprite(new THREE.SpriteMaterial({
    map: texturaRadial([
      [0, "rgba(185,205,235,.22)"],
      [0.45, "rgba(145,175,220,.12)"],
      [0.75, "rgba(110,145,200,.04)"],
      [1, "rgba(90,120,180,0)"]
    ], 256),
    transparent: true,
    opacity: 0.42,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  }));
  haloLuna.scale.setScalar(esCelular ? 3.1 : 3.7);
  grupoLuna.add(haloLuna);

  const luzLuna = new THREE.PointLight(0xaec4eb, 0.45, 14);
  grupoLuna.add(luzLuna);
  escena.add(grupoLuna);

  const posEstrellas = [];
  for (let i = 0; i < 1600; i++) {
    const r = 28 + Math.random() * 55;
    const a = Math.random() * Math.PI * 2;
    const b = Math.acos(2 * Math.random() - 1);
    posEstrellas.push(r * Math.sin(b) * Math.cos(a), r * Math.cos(b), r * Math.sin(b) * Math.sin(a));
  }
  const geoEst = new THREE.BufferGeometry();
  geoEst.setAttribute("position", new THREE.Float32BufferAttribute(posEstrellas, 3));
  const estrellasFondo = new THREE.Points(geoEst, new THREE.PointsMaterial({
    size: 0.36,
    map: texPunto,
    transparent: true,
    depthWrite: false,
    color: 0xfff6e0
  }));
  escena.add(estrellasFondo);

  const fugaces3D = [];
  for (let i = 0; i < 3; i++) {
    const f = new THREE.Mesh(
      new THREE.PlaneGeometry(2.4, 0.045),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    f.userData = { inicio: 3 + i * 5.2, x0: 0, y0: 0 };
    escena.add(f);
    fugaces3D.push(f);
  }

  /* ---------- EL GRINCH Y SU PERRITO MAX VOLANDO POR EL CIELO ---------- */
  function crearTexturaGrinchYMax() {
    const c = document.createElement("canvas");
    c.width = 960;
    c.height = 360;
    const g = c.getContext("2d");
    g.scale(1.5, 1.5);
    g.lineJoin = "round";
    g.lineCap = "round";

    // Suave resplandor nocturno detrás del trineo y de Max para que resalten clarísimo
    const aura = g.createRadialGradient(240, 124, 24, 240, 124, 200);
    aura.addColorStop(0, "rgba(145, 255, 105, 0.24)");
    aura.addColorStop(0.55, "rgba(255, 232, 160, 0.1)");
    aura.addColorStop(1, "rgba(0, 0, 0, 0)");
    g.fillStyle = aura;
    g.fillRect(0, 0, 640, 240);

    const auraMax = g.createRadialGradient(490, 114, 15, 490, 114, 115);
    auraMax.addColorStop(0, "rgba(255, 230, 180, 0.22)");
    auraMax.addColorStop(1, "rgba(0, 0, 0, 0)");
    g.fillStyle = auraMax;
    g.fillRect(360, 0, 280, 240);

    // 1) Patines dorados del trineo del Grinch
    g.strokeStyle = "#ffd666";
    g.lineWidth = 7;
    g.beginPath();
    g.moveTo(58, 198);
    g.quadraticCurveTo(178, 210, 290, 186);
    g.quadraticCurveTo(318, 178, 308, 152);
    g.stroke();
    g.lineWidth = 5;
    g.beginPath();
    g.moveTo(116, 199); g.lineTo(126, 170);
    g.moveTo(234, 193); g.lineTo(226, 165);
    g.stroke();

    // 2) Bolsa enorme y montaña de regalos atrás del trineo
    g.fillStyle = "#229653";
    g.strokeStyle = "#0c3b1e";
    g.lineWidth = 2.5;
    g.beginPath();
    g.moveTo(56, 98); g.lineTo(106, 46); g.lineTo(118, 120);
    g.closePath();
    g.fill();
    g.stroke();
    g.fillStyle = "#8a4826";
    g.strokeStyle = "#2b160b";
    g.lineWidth = 3.2;
    g.beginPath();
    g.ellipse(134, 108, 50, 44, -0.18, 0, Math.PI * 2);
    g.fill();
    g.stroke();
    const regalos = [
      [84, 92, 28, 28, "#ff3b5c", "#ffd166", -0.25],
      [118, 64, 30, 26, "#38bdf8", "#ffffff", 0.15],
      [154, 72, 26, 26, "#f6c95b", "#d92b4b", 0.22],
      [96, 116, 26, 24, "#a855f7", "#fde047", -0.1]
    ];
    regalos.forEach(([x, y, w, h, col, cin, rot]) => {
      g.save();
      g.translate(x, y);
      g.rotate(rot);
      g.fillStyle = col;
      g.fillRect(-w / 2, -h / 2, w, h);
      g.fillStyle = cin;
      g.fillRect(-3.5, -h / 2, 7, h);
      g.fillRect(-w / 2, -3.5, w, 7);
      g.restore();
    });

    // 3) Cuerpo del trineo (rojo navideño luminoso con borde dorado)
    g.fillStyle = "#c91f3d";
    g.strokeStyle = "#ffd666";
    g.lineWidth = 4.5;
    g.beginPath();
    g.moveTo(76, 128);
    g.quadraticCurveTo(138, 148, 208, 142);
    g.lineTo(282, 120);
    g.quadraticCurveTo(298, 154, 260, 178);
    g.lineTo(104, 178);
    g.quadraticCurveTo(74, 168, 76, 128);
    g.closePath();
    g.fill();
    g.stroke();

    // 4) EL GRINCH (más grande y expresivo)
    g.fillStyle = "#e6283e";
    g.beginPath();
    g.ellipse(222, 120, 25, 31, 0.2, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = "#ffffff";
    g.beginPath();
    g.ellipse(230, 98, 21, 8, 0.2, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = "#e6283e";
    g.lineWidth = 12;
    g.beginPath();
    g.moveTo(234, 114);
    g.lineTo(276, 116);
    g.stroke();
    g.fillStyle = "#ffffff";
    g.beginPath(); g.arc(272, 116, 7.5, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#7be843";
    g.beginPath(); g.arc(282, 116, 8.5, 0, Math.PI * 2); g.fill();

    // Cabeza verde brillante del Grinch (grande y súper reconocible)
    g.fillStyle = "#7be843";
    g.strokeStyle = "#225712";
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(212, 82);
    g.quadraticCurveTo(208, 52, 232, 50);
    g.quadraticCurveTo(256, 52, 258, 78);
    g.quadraticCurveTo(268, 96, 242, 102);
    g.quadraticCurveTo(210, 104, 212, 82);
    g.closePath();
    g.fill();
    g.stroke();

    // Pelitos en las mejillas
    g.strokeStyle = "#7be843";
    g.lineWidth = 3.5;
    g.beginPath();
    g.moveTo(212, 88); g.lineTo(202, 92);
    g.moveTo(214, 94); g.lineTo(205, 100);
    g.stroke();

    // Ojos amarillos traviesos y cejas picaras
    g.fillStyle = "#fff04d";
    g.beginPath(); g.ellipse(236, 72, 5.2, 4, -0.2, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.ellipse(250, 72, 4.8, 3.8, 0.2, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#14240a";
    g.beginPath(); g.arc(238, 72, 2, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.arc(251, 72, 1.8, 0, Math.PI * 2); g.fill();
    g.strokeStyle = "#1c4d0e";
    g.lineWidth = 3.2;
    g.beginPath();
    g.moveTo(228, 65); g.lineTo(242, 69);
    g.moveTo(258, 65); g.lineTo(246, 69);
    g.stroke();

    // Sonrisa gigante del Grinch
    g.strokeStyle = "#173d0b";
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(226, 85);
    g.quadraticCurveTo(245, 98, 258, 83);
    g.stroke();

    // Gorro de Santa del Grinch
    g.fillStyle = "#e6283e";
    g.beginPath();
    g.moveTo(210, 60);
    g.quadraticCurveTo(198, 30, 170, 46);
    g.quadraticCurveTo(206, 45, 254, 56);
    g.closePath();
    g.fill();
    g.fillStyle = "#ffffff";
    g.beginPath(); g.ellipse(232, 58, 23, 6.5, -0.08, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.arc(167, 47, 8, 0, Math.PI * 2); g.fill();

    // 5) Riendas doradas hacia Max
    g.strokeStyle = "rgba(255, 224, 115, 0.95)";
    g.lineWidth = 3.2;
    g.beginPath();
    g.moveTo(288, 116);
    g.quadraticCurveTo(372, 146, 466, 118);
    g.stroke();
    g.beginPath();
    g.moveTo(292, 134);
    g.quadraticCurveTo(376, 164, 462, 128);
    g.stroke();

    // 6) MAX (más grande, adorable y súper claro con su cuernito de reno)
    g.save();
    g.translate(490, 116);
    g.scale(1.18, 1.18);
    g.strokeStyle = "#c27d46";
    g.lineWidth = 6.5;
    g.beginPath();
    g.moveTo(-26, 2);
    g.quadraticCurveTo(-42, -14, -33, -24);
    g.stroke();
    g.strokeStyle = "#9c5e2d";
    g.lineWidth = 7;
    g.beginPath();
    g.moveTo(-18, 10); g.lineTo(-36, 26);
    g.moveTo(-10, 12); g.lineTo(-22, 30);
    g.moveTo(16, 10);  g.lineTo(36, 22);
    g.moveTo(10, 12);  g.lineTo(26, 28);
    g.stroke();
    g.fillStyle = "#c9834b";
    g.strokeStyle = "#542e12";
    g.lineWidth = 2.5;
    g.beginPath();
    g.ellipse(0, 4, 29, 15, -0.08, 0, Math.PI * 2);
    g.fill();
    g.stroke();
    g.strokeStyle = "#ff334b";
    g.lineWidth = 5.5;
    g.beginPath();
    g.moveTo(18, -6); g.lineTo(24, 11);
    g.stroke();
    g.fillStyle = "#d48d53";
    g.beginPath();
    g.ellipse(33, -8, 17, 14, 0.1, 0, Math.PI * 2);
    g.fill();
    g.stroke();
    g.fillStyle = "#e3a872";
    g.beginPath();
    g.ellipse(47, -5, 10, 7, 0.05, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = "#2b160b";
    g.beginPath(); g.arc(56, -7, 4, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#ff7597";
    g.beginPath(); g.ellipse(48, 3, 3.6, 5.5, 0.2, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#1a1109";
    g.beginPath(); g.arc(37, -11, 3.2, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#ffffff";
    g.beginPath(); g.arc(38, -12, 1.2, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#965828";
    g.beginPath();
    g.ellipse(16, -8, 14, 7, -0.35, 0, Math.PI * 2);
    g.fill();
    // Cinta roja y cuernito de reno gigante
    g.strokeStyle = "#ff334b";
    g.lineWidth = 4;
    g.beginPath();
    g.moveTo(27, -21); g.lineTo(31, 4);
    g.stroke();
    g.strokeStyle = "#824e25";
    g.lineWidth = 5.5;
    g.beginPath();
    g.moveTo(29, -20); g.lineTo(33, -50);
    g.moveTo(31, -36); g.lineTo(19, -46);
    g.moveTo(32, -40); g.lineTo(45, -52);
    g.stroke();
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
  grinchSprite.scale.set(esCelular ? 7.4 : 8.4, esCelular ? 2.78 : 3.15, 1);
  grinchSprite.position.set(-14, 3.0, -2.4);
  escena.add(grinchSprite);

  // Estela mágica verde-dorada detrás del trineo del Grinch
  const estelaGrinch = [];
  for (let i = 0; i < 14; i++) {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({
      map: texPunto,
      color: i % 2 ? 0x8ef25c : 0xffe27a,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    }));
    sp.scale.setScalar(0.24 + (i % 3) * 0.11);
    sp.userData = { retraso: 0.015 + i * 0.011, dy: (Math.random() - 0.5) * 0.7 };
    escena.add(sp);
    estelaGrinch.push(sp);
  }

  /* ---------- PARTÍCULAS ELEGANTES FLOTANDO (COPOS CRISTALINOS, BOKEH Y DESTELLOS) ---------- */
  function texturaCopoDetallado(color) {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const g = c.getContext("2d");
    g.translate(64, 64);
    g.strokeStyle = color;
    g.shadowColor = color;
    g.shadowBlur = 10;
    g.lineCap = "round";
    for (let i = 0; i < 6; i++) {
      g.save();
      g.rotate((i * Math.PI) / 3);
      g.lineWidth = 3;
      g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -48); g.stroke();
      g.lineWidth = 2.2;
      g.beginPath();
      g.moveTo(0, -22); g.lineTo(-10, -30);
      g.moveTo(0, -22); g.lineTo(10, -30);
      g.moveTo(0, -36); g.lineTo(-8, -43);
      g.moveTo(0, -36); g.lineTo(8, -43);
      g.stroke();
      g.restore();
    }
    g.fillStyle = "#ffffff";
    g.beginPath(); g.arc(0, 0, 5, 0, Math.PI * 2); g.fill();
    return new THREE.CanvasTexture(c);
  }

  function texturaDestelloDiamante(color) {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const g = c.getContext("2d");
    g.translate(64, 64);
    g.fillStyle = color;
    g.shadowColor = color;
    g.shadowBlur = 16;
    g.beginPath();
    g.moveTo(0, -54); g.quadraticCurveTo(4, -4, 54, 0);
    g.quadraticCurveTo(4, 4, 0, 54);
    g.quadraticCurveTo(-4, 4, -54, 0);
    g.quadraticCurveTo(-4, -4, 0, -54);
    g.closePath();
    g.fill();
    g.fillStyle = "#ffffff";
    g.beginPath(); g.arc(0, 0, 7, 0, Math.PI * 2); g.fill();
    return new THREE.CanvasTexture(c);
  }

  function texturaBokeh(color) {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const g = c.getContext("2d");
    const grad = g.createRadialGradient(64, 64, 6, 64, 64, 56);
    grad.addColorStop(0, "rgba(255,255,255,.35)");
    grad.addColorStop(0.65, "rgba(255,255,255,.16)");
    grad.addColorStop(0.86, color);
    grad.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = grad;
    g.beginPath();
    g.arc(64, 64, 56, 0, Math.PI * 2);
    g.fill();
    return new THREE.CanvasTexture(c);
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
    const texBokA = texturaBokeh(pal.textoA);
    const texBokB = texturaBokeh(pal.textoB);

    const total = esCelular ? 38 : 62;
    for (let i = 0; i < total; i++) {
      const tipo = i % 3;
      const tex = tipo === 0 ? texCopo : (tipo === 1 ? (i % 2 ? texDestA : texDestB) : (i % 2 ? texBokA : texBokB));
      const s = new THREE.Sprite(new THREE.SpriteMaterial({
        map: tex,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      }));
      const baseTam = tipo === 0 ? (0.24 + Math.random() * 0.22)
        : tipo === 1 ? (0.18 + Math.random() * 0.26)
        : (0.28 + Math.random() * 0.34);
      s.scale.setScalar(baseTam);

      const r = 3.2 + Math.random() * 4.2;
      const a = Math.random() * Math.PI * 2;
      s.position.set(Math.cos(a) * r, -2.2 + Math.random() * 5.6, Math.sin(a) * r);
      s.userData = {
        y: s.position.y,
        baseTam,
        fase: Math.random() * 6.28,
        vel: 0.7 + Math.random() * 1.4,
        espera: Math.random() * 2.2,
        esBokeh: tipo === 2
      };
      flotantes.add(s);
      objetosFlotantes.push(s);
    }
  }

  function aplicarColoresTema(nuevoTema) {
    pal = PALETAS_3D[nuevoTema] || PALETAS_3D.nocturno;
    render.setClearColor(pal.fondo);
    escena.fog.color.setHex(pal.fondo);

    // Recolorear hojas (con puntitas escarchadas/brillantes)
    const hA = new THREE.Color(pal.hojasA);
    const hB = new THREE.Color(pal.hojasB);
    const hPunta = new THREE.Color(pal.guirnalda);
    const attrH = geoHojas.attributes.color;
    for (let i = 0; i < cantHojas; i++) {
      const c = esPuntaHoja[i] ? hA.clone().lerp(hPunta, 0.55) : hA.clone().lerp(hB, metaHojas[i]);
      attrH.setXYZ(i, c.r, c.g, c.b);
    }
    attrH.needsUpdate = true;

    // Recolorear guirnalda, esferas 3D metálicas y lucecitas
    matGuir.color.set(pal.guirnalda);
    esferasMesh3D.forEach((m, i) => {
      const col = pal.esferas[i % pal.esferas.length];
      m.material.color.set(col);
      m.material.emissive.set(col);
    });
    esferas3D.forEach((s, i) => {
      s.material.color.set(pal.esferas[i % pal.esferas.length]);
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

  // Aplicar colores iniciales inmediatamente
  aplicarColoresTema(temaActual);

  const suave = x => 1 - Math.pow(1 - Math.min(Math.max(x, 0), 1), 3);

  function actualizar(t, abierto, desde) {
    const k = abierto ? suave(desde / 2.6) : 0;
    grupoArbol.scale.setScalar(0.35 + k * 0.65);
    grupoArbol.rotation.y = t * 0.16;

    const pulso = 1 + 0.09 * Math.sin(t * 2.8);
    estrellaTop.scale.setScalar(1.25 * pulso);
    haloEstrella.scale.setScalar(3.2 * pulso);
    haloEstrella.material.opacity = 0.55 + 0.35 * Math.sin(t * 2.4);

    esferas3D.forEach(s => {
      const d = s.userData;
      const brillo = 0.65 + 0.35 * Math.sin(t * 3 + d.fase);
      s.scale.setScalar(d.baseTam * (0.85 + 0.25 * brillo));
      s.material.opacity = (0.3 + k * 0.7) * brillo;
    });

    // Caída de nieve
    const arrN = geoNieve.attributes.position.array;
    for (let i = 0; i < cantNieve; i++) {
      arrN[i * 3 + 1] -= velNieve[i];
      arrN[i * 3] += Math.sin(t * 0.7 + i) * 0.004;
      if (arrN[i * 3 + 1] < -3.2) {
        arrN[i * 3 + 1] = 10.5;
        arrN[i * 3] = (Math.random() - 0.5) * 24;
        arrN[i * 3 + 2] = (Math.random() - 0.5) * 24;
      }
    }
    geoNieve.attributes.position.needsUpdate = true;

    baseGalaxia.rotation.y = t * 0.05;
    estrellasFondo.rotation.y = t * 0.004;

    // Luna realista tenue girando suavemente
    lunaEsfera.rotation.y = -0.6 + t * 0.022;
    grupoLuna.position.y = (esCelular ? 4.35 : 3.9) + Math.sin(t * 0.55) * 0.06;
    haloLuna.material.opacity = 0.34 + Math.sin(t * 1.0) * 0.06;

    // Vuelo del Grinch con Max bien visible cruzando el cielo
    if (abierto && desde > 2.8) {
      const cicloG = (desde - 2.8) % 21;
      const durVuelo = 10.5;
      if (cicloG < durVuelo) {
        const p = cicloG / durVuelo;
        const gx = -12.5 + p * 25;
        const gy = 2.0 + Math.sin(p * Math.PI) * 1.9 + Math.sin(t * 4.2) * 0.14;
        const gz = -2.2 - Math.sin(p * Math.PI) * 0.5;
        const fade = Math.min(p / 0.1, (1 - p) / 0.1, 1);
        grinchSprite.position.set(gx, gy, gz);
        grinchSprite.material.opacity = fade;
        grinchSprite.material.rotation = Math.cos(p * Math.PI) * 0.12;

        estelaGrinch.forEach((sp, idx) => {
          const pp = Math.max(0, p - sp.userData.retraso);
          const sx = -12.5 + pp * 25 - 1.6;
          const sy = 2.0 + Math.sin(pp * Math.PI) * 1.9 + sp.userData.dy;
          const fadeSp = Math.min(pp / 0.1, (1 - pp) / 0.1, 1);
          sp.position.set(sx, sy, gz - 0.1);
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

    // Cristales, destellos y bokeh elegantes orbitando el árbol
    flotantes.rotation.y = -t * 0.055;
    objetosFlotantes.forEach(s => {
      const d = s.userData;
      s.position.y = d.y + Math.sin(t * 0.75 + d.fase) * 0.22;
      const visible = abierto ? suave((desde - 0.8 - d.espera) / 1.8) : 0;
      const pulsoFlot = 0.55 + 0.45 * Math.sin(t * d.vel + d.fase);
      s.material.opacity = visible * (d.esBokeh ? 0.42 : 0.82) * pulsoFlot;
      s.scale.setScalar(d.baseTam * (0.85 + 0.22 * pulsoFlot));
    });

    controles.update();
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
   6. MÚSICA Y SONIDOS NAVIDEÑOS (Web Audio API)
   ===================================================== */
let audio = null, volumen = null, silencio = false, intervaloMusica = null;

function iniciarAudio() {
  if (audio) {
    if (audio.state === "suspended") audio.resume();
    return;
  }
  try {
    audio = new (window.AudioContext || window.webkitAudioContext)();
    volumen = audio.createGain();
    volumen.gain.value = .65;
    volumen.connect(audio.destination);
    $("mute").classList.remove("oculto");
  } catch (e) {}
}

function nota(frec, inicio, dur, vol = .18, tipo = "sine") {
  if (!audio) return;
  const o = audio.createOscillator();
  const g = audio.createGain();
  o.type = tipo;
  o.frequency.value = frec;
  g.gain.setValueAtTime(.0001, inicio);
  g.gain.exponentialRampToValueAtTime(vol, inicio + .02);
  g.gain.exponentialRampToValueAtTime(.0001, inicio + dur);
  o.connect(g).connect(volumen);
  o.start(inicio);
  o.stop(inicio + dur + .05);
}

// Melodía de caja musical: "Noche de Paz" (respaldo si no hay musica.mp3)
function cajaMusicalNavidad() {
  if (!audio || silencio || document.hidden) return;
  const N = {
    C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.00,
    A4: 440.00, B4: 493.88, C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46
  };
  const melodia = [
    ["G4", 1.5], ["A4", .5], ["G4", 1], ["E4", 3],
    ["G4", 1.5], ["A4", .5], ["G4", 1], ["E4", 3],
    ["D5", 2], ["D5", 1], ["B4", 3],
    ["C5", 2], ["C5", 1], ["G4", 3],
    ["A4", 2], ["A4", 1], ["C5", 1.5], ["B4", .5], ["A4", 1],
    ["G4", 1.5], ["A4", .5], ["G4", 1], ["E4", 3],
    ["D5", 2], ["D5", 1], ["F5", 1.5], ["D5", .5], ["B4", 1],
    ["C5", 3], ["E5", 3]
  ];
  let t = audio.currentTime + .15;
  melodia.forEach(([n, d]) => {
    nota(N[n], t, 1.4, .18, "sine");
    nota(N[n] * 2, t, .75, .04, "triangle");
    t += d * .42;
  });
}

function campanaNavidad(indice = 0) {
  if (!audio) return;
  const escala = [523.25, 587.33, 659.25, 783.99, 1046.5];
  const f = escala[indice % escala.length];
  const t = audio.currentTime;
  nota(f, t, 1.0, .18, "sine");
  nota(f * 2, t, .55, .06, "triangle");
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

function musicaDeFondo() {
  const cancion = $("musica");
  cancion.volume = .5;
  cancion.play()
    .then(() => { $("cancionNombre").textContent = CONFIG.cancion; })
    .catch(() => {
      $("cancionNombre").textContent = "Noche de Paz 🎶";
      cajaMusicalNavidad();
      clearInterval(intervaloMusica);
      intervaloMusica = setInterval(cajaMusicalNavidad, 19500);
    })
    .finally(() => $("sonando").classList.add("mostrar"));
}

$("mute").addEventListener("click", () => {
  silencio = !silencio;
  if (volumen) volumen.gain.value = silencio ? 0 : .65;
  $("musica").muted = silencio;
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

  setTimeout(() => $("titulo").classList.add("mostrar"), 2600);
  setTimeout(() => mostrar("bEncender"), 5200);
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
        $("contadorLuces").textContent = "¡El árbol brilla para recibirte!";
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

// Paso 3: Sobre y Carta de Invitación
function abrirCarta() {
  limpiarTiempos(tiemposCarta);
  $("capaCarta").classList.remove("leyendo");
  $("sobreSobre").classList.remove("abierto");
  $("sobreCarta").classList.remove("fuera");
  $("capaCarta").classList.add("activa");
}

activarClickYTeclado($("sobreCarta"), () => {
  if ($("sobreSobre").classList.contains("abierto")) return;
  $("sobreSobre").classList.add("abierto");
  campanaNavidad(3);
  tiemposCarta.push(setTimeout(() => $("sobreCarta").classList.add("fuera"), 650));
  tiemposCarta.push(setTimeout(() => {
    $("capaCarta").classList.add("leyendo");
    $("capaCarta").querySelector(".carta").scrollTop = 0;
    document.querySelectorAll("#texto p").forEach((p, i) => {
      p.classList.remove("ver");
      tiemposCarta.push(setTimeout(() => p.classList.add("ver"), 350 + i * 650));
    });
  }, 1150));
});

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
      <!-- Estrellas de fondo -->
      <circle cx="38" cy="28" r="1.8" fill="#fff" opacity=".8"/>
      <circle cx="96" cy="46" r="1.4" fill="#ffe999" opacity=".7"/>
      <circle cx="155" cy="24" r="2" fill="#fff" opacity=".85"/>
      <circle cx="242" cy="34" r="1.6" fill="#ffe999" opacity=".8"/>
      <circle cx="362" cy="52" r="1.5" fill="#fff" opacity=".75"/>
      <!-- Luna llena navideña -->
      <circle cx="322" cy="52" r="30" fill="#fff6cc" opacity=".95"/>
      <circle cx="322" cy="52" r="44" fill="#fff6cc" opacity=".16"/>
      <!-- Estela brillante -->
      <g class="estela-estrella" style="animation-delay:.1s"><path d="M56 84 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z" fill="#ffe27a"/></g>
      <g class="estela-estrella" style="animation-delay:.4s"><path d="M90 76 l1.8 4.5 4.5 1.8 -4.5 1.8 -1.8 4.5 -1.8 -4.5 -4.5 -1.8 4.5 -1.8z" fill="#fff"/></g>
      <g class="estela-estrella" style="animation-delay:.7s"><path d="M126 86 l2.2 5.5 5.5 2.2 -5.5 2.2 -2.2 5.5 -2.2 -5.5 -5.5 -2.2 5.5 -2.2z" fill="#ffe27a"/></g>
      <!-- Trineo + Santa + Renos -->
      <g id="grupoTrineo">
        <!-- Patines del trineo -->
        <path d="M118 96 Q 158 100 198 92 Q 208 88 205 80" fill="none" stroke="#f6c95b" stroke-width="3" stroke-linecap="round"/>
        <path d="M136 96 L138 86 M178 94 L176 84" stroke="#f6c95b" stroke-width="2.5"/>
        <!-- Cuerpo del trineo -->
        <path d="M124 88 L128 66 Q 140 76 164 76 L192 72 Q 198 86 184 90 L132 90 Z" fill="#d92b4b" stroke="#f6c95b" stroke-width="2"/>
        <!-- Bolsa de regalos -->
        <circle cx="144" cy="68" r="11" fill="#8b5a2b"/>
        <rect x="134" y="60" width="9" height="9" fill="#22c55e" transform="rotate(-12 138 64)"/>
        <rect x="145" y="57" width="8" height="8" fill="#f6c95b" transform="rotate(14 149 61)"/>
        <!-- Santa -->
        <circle cx="171" cy="66" r="8" fill="#d92b4b"/>
        <circle cx="172" cy="56" r="6" fill="#ffd9b3"/>
        <path d="M166 54 Q 172 44 180 52 Z" fill="#d92b4b"/>
        <circle cx="180" cy="51" r="2.3" fill="#fff"/>
        <path d="M168 58 Q 173 64 178 58" fill="#fff"/>
        <!-- Riendas -->
        <path d="M182 68 Q 214 78 240 68 M182 70 Q 238 82 288 66" fill="none" stroke="#f6c95b" stroke-width="1.2" opacity=".85"/>
        <!-- Reno 1 -->
        <g transform="translate(232 62)">
          <ellipse cx="14" cy="14" rx="13" ry="6.5" fill="#9c6236"/>
          <circle cx="27" cy="8" r="5" fill="#9c6236"/>
          <path d="M26 3 L24 -4 M26 -1 L29 -4 M28 3 L32 -3" stroke="#5c361c" stroke-width="1.6" stroke-linecap="round"/>
          <path d="M5 18 L0 26 M10 19 L8 27 M19 19 L23 27 M23 18 L29 25" stroke="#7a4824" stroke-width="2.2" stroke-linecap="round"/>
          <circle cx="32" cy="9" r="1.8" fill="#ff3b5c"/>
        </g>
        <!-- Reno 2 (Rodolfo al frente) -->
        <g transform="translate(278 54)">
          <ellipse cx="14" cy="14" rx="13" ry="6.5" fill="#b07242"/>
          <circle cx="27" cy="8" r="5" fill="#b07242"/>
          <path d="M26 3 L24 -4 M26 -1 L29 -4 M28 3 L32 -3" stroke="#5c361c" stroke-width="1.6" stroke-linecap="round"/>
          <path d="M5 18 L0 26 M10 19 L8 27 M19 19 L23 27 M23 18 L29 25" stroke="#854f27" stroke-width="2.2" stroke-linecap="round"/>
          <circle cx="32.5" cy="9" r="2.6" fill="#ff2e4c"/>
        </g>
      </g>
      <!-- Colinas nevadas y pueblito -->
      <path d="M0 148 Q 95 122 200 142 T 400 136 L400 175 L0 175 Z" fill="#182744"/>
      <path d="M0 156 Q 120 138 240 155 T 400 148 L400 175 L0 175 Z" fill="#dceeff" opacity=".92"/>
      <!-- Casitas con ventanas cálidas -->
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
   9. SELECTOR DE PALETAS Y GENERADOR DE ENLACES (?para=...)
   ===================================================== */
function aplicarTema(nuevoTema) {
  if (!PALETAS_3D[nuevoTema]) return;
  temaActual = nuevoTema;
  document.body.setAttribute("data-tema", nuevoTema);
  document.querySelectorAll(".tema-chip").forEach(btn => {
    btn.classList.toggle("activo", btn.dataset.setTema === nuevoTema);
  });
  const metaTema = document.querySelector('meta[name="theme-color"]');
  if (metaTema) metaTema.setAttribute("content", "#" + PALETAS_3D[nuevoTema].fondo.toString(16).padStart(6, "0"));
  if (mundo) mundo.aplicarTema(nuevoTema);
}
aplicarTema(temaActual);

if (CONFIG.modoEditor) {
  $("btnTemaToggle").classList.remove("oculto");
  $("btnTemaToggle").addEventListener("click", () => {
    $("panelEditor").classList.toggle("oculto");
  });
  $("cerrarEditor").addEventListener("click", () => {
    $("panelEditor").classList.add("oculto");
  });
  document.querySelectorAll(".tema-chip").forEach(btn => {
    btn.addEventListener("click", () => aplicarTema(btn.dataset.setTema));
  });
  $("btnCopiarLink").addEventListener("click", () => {
    const nombre = $("inputInvitado").value.trim();
    const url = new URL(window.location.href);
    if (nombre) url.searchParams.set("para", nombre);
    else url.searchParams.delete("para");
    url.searchParams.set("tema", temaActual);

    const texto = url.toString();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(texto)
        .then(() => { $("feedbackLink").textContent = `¡Enlace copiado${nombre ? ` para ${nombre}` : ""}! ✅`; })
        .catch(() => { $("feedbackLink").textContent = texto; });
    } else {
      $("feedbackLink").textContent = texto;
    }
  });
}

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
