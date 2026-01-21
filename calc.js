// =====================================================
// ESTADO GLOBAL
// =====================================================
let tipo = "standard";
let plantas = 1;
let ambientes = [];
let extrasSeleccionados = [];
let editandoIndex = null;

const MIN_M2 = 150;

// =====================================================
// PRECIOS BASE
// =====================================================
const PRECIO_M2 = {
  gris: 900,
  standard: 1100,
  premium: 1500
};

// =====================================================
// EXTRAS (EDITAR AQUÍ A FUTURO)
// =====================================================
const EXTRAS = [
  { id: 1, nombre: "Grifería premium", precio: 1500 },
  { id: 2, nombre: "Piso porcelanato", precio: 2800 },
  { id: 3, nombre: "Muebles de cocina", precio: 4000 },
  { id: 4, nombre: "Vestidor", precio: 2500 },
  { id: 5, nombre: "Iluminación LED", precio: 1800 },
  { id: 6, nombre: "Aberturas DVH", precio: 4200 },
  { id: 7, nombre: "Losa radiante", precio: 3500 },
  { id: 8, nombre: "Alarma", precio: 1200 },
  { id: 9, nombre: "Piscina", precio: 8000 },
  { id: 10, nombre: "Galería", precio: 3000 }
];

// =====================================================
// NAVEGACIÓN
// =====================================================
function irPagina(n) {
  document.querySelectorAll("[id^='pagina']").forEach(p => p.classList.add("hidden"));
  document.getElementById(`pagina${n}`).classList.remove("hidden");

  if (n === 3) {
    cargarExtras();
    dibujarPlano();
  }
}

// =====================================================
// TIPO DE CONSTRUCCIÓN
// =====================================================
function seleccionarTipo(t) {
  tipo = t;
}

// =====================================================
// DEFINIR PLANTAS
// =====================================================
function definirPlantas(valor) {
  plantas = Number(valor);
  plantaSelect.innerHTML = `<option value="PB">Planta Baja</option>`;

  if (plantas === 2) {
    plantaSelect.innerHTML += `<option value="PA">Planta Alta</option>`;
    seccionPA.classList.remove("hidden");
  } else {
    seccionPA.classList.add("hidden");
  }
}

// =====================================================
// GUARDAR / EDITAR AMBIENTE
// =====================================================
function guardarAmbiente() {
  const nombreAmb = nombre.value.trim().toLowerCase();
  let largoM = Number(largo.value);
  let anchoM = Number(ancho.value);

  if (!nombreAmb || !largoM || !anchoM) return;

  let m2 = largoM * anchoM;
  let detalle = "";

  // -------- DORMITORIO → BAÑO EN SUITE ----------
  if (nombreAmb.includes("dormitorio")) {
    if (confirm("¿Tiene baño en suite?")) {
      const ls = Number(prompt("Largo del baño (m):"));
      const as = Number(prompt("Ancho del baño (m):"));
      if (ls && as) {
        m2 += ls * as;
        detalle += ` + Suite (${(ls * as).toFixed(2)} m²)`;
      }
    }
  }

  // -------- COCINA / COMEDOR ----------
  if (nombreAmb.includes("cocina") || nombreAmb.includes("comedor")) {
    const tipoAmb = prompt(
      "Tipo:\n1 - Cocina\n2 - Comedor\n3 - Cocina-Comedor\n4 - Comedor-Cocina"
    );

    if (tipoAmb === "3" || tipoAmb === "4") {
      const lt = Number(prompt("Largo TOTAL (m):"));
      const at = Number(prompt("Ancho TOTAL (m):"));
      if (lt && at) {
        m2 = lt * at;
        detalle += " (Ambiente integrado)";
      }
    }
  }

  const data = {
    nombre: nombre.value,
    largo: largoM,
    ancho: anchoM,
    planta: plantaSelect.value,
    m2,
    detalle
  };

  if (editandoIndex !== null) {
    ambientes[editandoIndex] = data;
    editandoIndex = null;
  } else {
    ambientes.push(data);
  }

  limpiarFormulario();
  mostrarAmbientes();
}

// =====================================================
// MOSTRAR AMBIENTES Y M²
// =====================================================
function mostrarAmbientes() {
  listaPB.innerHTML = "";
  listaPA.innerHTML = "";
  let total = 0;

  ambientes.forEach((a, i) => {
    total += a.m2;

    const html = `
      <div class="ambiente">
        <strong>${a.nombre}</strong> (${a.m2.toFixed(2)} m²) ${a.detalle || ""}
        <br>
        <button onclick="editarAmbiente(${i})">✏️</button>
        <button onclick="eliminarAmbiente(${i})">❌</button>
      </div>
    `;

    a.planta === "PB"
      ? listaPB.innerHTML += html
      : listaPA.innerHTML += html;
  });

  totalM2.textContent = total.toFixed(2);
  infoMinimo.textContent = total < MIN_M2 ? ` (mínimo ${MIN_M2} m²)` : "";
}

// =====================================================
// EDITAR / ELIMINAR
// =====================================================
function editarAmbiente(i) {
  const a = ambientes[i];
  nombre.value = a.nombre;
  largo.value = a.largo;
  ancho.value = a.ancho;
  plantaSelect.value = a.planta;
  editandoIndex = i;
  nombre.focus();
}

function eliminarAmbiente(i) {
  ambientes.splice(i, 1);
  mostrarAmbientes();
}

// =====================================================
// EXTRAS
// =====================================================
function cargarExtras() {
  extras.innerHTML = "";
  if (tipo === "gris") return;

  EXTRAS.forEach(e => {
    extras.innerHTML += `
      <label>
        <input type="checkbox" onchange="toggleExtra(${e.id})">
        ${e.nombre} (USD ${e.precio})
      </label><br>
    `;
  });
}

function toggleExtra(id) {
  extrasSeleccionados.includes(id)
    ? extrasSeleccionados = extrasSeleccionados.filter(e => e !== id)
    : extrasSeleccionados.push(id);
}

// =====================================================
// PLANO VISUAL SIMPLE
// =====================================================
function dibujarPlano() {
  planoPB.innerHTML = "";
  planoPA.innerHTML = "";

  ambientes.forEach(a => {
    const b = `<div class="bloque">${a.nombre}</div>`;
    a.planta === "PB" ? planoPB.innerHTML += b : planoPA.innerHTML += b;
  });

  planoPASeccion.classList.toggle("hidden", plantas !== 2);
}

// =====================================================
// CÁLCULO FINAL
// =====================================================
function calcularTotal() {
  const declarados = ambientes.reduce((s, a) => s + a.m2, 0);
  const usados = declarados < MIN_M2 ? MIN_M2 : declarados;

  const base = usados * PRECIO_M2[tipo];
  const extras = EXTRAS
    .filter(e => extrasSeleccionados.includes(e.id))
    .reduce((s, e) => s + e.precio, 0);

  resultado.innerHTML = `
    <h3>Resultado</h3>
    <p>Superficie declarada: ${declarados.toFixed(2)} m²</p>
    <p>Superficie facturada: ${usados} m²</p>
    <p>Base: USD ${base}</p>
    <p>Extras: USD ${extras}</p>
    <h2>Total: USD ${base + extras}</h2>
  `;
}

// =====================================================
// UTILIDADES
// =====================================================
function limpiarFormulario() {
  nombre.value = largo.value = ancho.value = "";
  editandoIndex = null;
  nombre.focus();
}

// INIT
definirPlantas(1);
