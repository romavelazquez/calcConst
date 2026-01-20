const BASE_M2 = 1100;
const MIN_M2 = 150;

const CONSTRUCCION = {
  gris: 0,
  standard: 200,
  premium: 400
};

let ambientes = { 1: [], 2: [] };

/* PLANTAS */
function cambiarPlantas() {
  const p = document.getElementById("plantas").value;
  const planta2 = document.getElementById("planta2");

  if (p === "2") planta2.style.display = "block";
  else {
    planta2.style.display = "none";
    ambientes[2] = [];
    document.getElementById("listaAmbientes2").innerHTML = "";
  }
}

/* AMBIENTES */
function agregarAmbiente(planta) {
  const n = document.getElementById(`nombreAmbiente${planta}`);
  const l = document.getElementById(`largo${planta}`);
  const a = document.getElementById(`ancho${planta}`);

  if (!n.value || !l.value || !a.value) return alert("Completar todo");

  ambientes[planta].push({
    nombre: n.value,
    m2: l.value * a.value
  });

  n.value = l.value = a.value = "";
  n.focus();

  mostrarAmbientes(planta);
}

function mostrarAmbientes(planta) {
  const ul = document.getElementById(`listaAmbientes${planta}`);
  ul.innerHTML = "";

  ambientes[planta].forEach((amb, i) => {
    ul.innerHTML += `
      <li>${amb.nombre} - ${amb.m2} m²
      <button onclick="eliminarAmbiente(${planta},${i})">❌</button>
      </li>`;
  });
}

function eliminarAmbiente(planta, i) {
  ambientes[planta].splice(i, 1);
  mostrarAmbientes(planta);
}

/* METROS */
function metrosTotales() {
  return [...ambientes[1], ...ambientes[2]]
    .reduce((s, a) => s + a.m2, 0);
}

/* COSTO */
function calcular() {
  const metros = metrosTotales();
  const aplicados = metros < MIN_M2 ? MIN_M2 : metros;

  const tipo = document.getElementById("tipoConstruccion").value;
  const griferia = Number(document.getElementById("griferia").value);
  const piso = Number(document.getElementById("piso").value);

  const precioM2 = BASE_M2 + CONSTRUCCION[tipo] + griferia + piso;
  const total = aplicados * precioM2;

  document.getElementById("resultado").innerHTML = `
    <p>Metros cargados: ${metros}</p>
    <p>Metros aplicados: ${aplicados}</p>
    <p>Precio por m²: USD ${precioM2}</p>
    <h3>Total: USD ${total}</h3>
  `;
}
