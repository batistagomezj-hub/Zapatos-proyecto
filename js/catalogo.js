// [1] INICIO: MODO OSCURO / CLARO PERSISTENTE (localStorage)
const btnTema = document.getElementById("btn-tema");

if (localStorage.getItem("tema") === "oscuro") {
  document.body.classList.add("dark-mode");
  if (btnTema) btnTema.textContent = "Modo Claro";
}

if (btnTema) {
  btnTema.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    const esOscuro = document.body.classList.contains("dark-mode");
    btnTema.textContent = esOscuro ? "Modo Claro" : "Modo Oscuro";
    localStorage.setItem("tema", esOscuro ? "oscuro" : "claro");
  });
}
// [1] FIN: MODO OSCURO / CLARO

// [2] INICIO: VARIABLES DE ESTADO, REFERENCIAS DOM Y FORMATO DE PRECIO
let zapatosFiltrados = [...zapatos];
let paginaActual = 1;
const elementosPorPagina = 10;

const gridZapatos = document.getElementById("grid-zapatos");
const contenedorPaginacion = document.getElementById("paginacion");
const estadoCatalogo = document.getElementById("estado-catalogo");

const selectCategoria = document.getElementById("filtro-categoria");
const inputBusqueda = document.getElementById("filtro-busqueda");
const btnFiltrar = document.getElementById("btn-filtrar");
const btnLimpiar = document.getElementById("btn-limpiar");

const sidebarDetalle = document.getElementById("sidebar-detalle");
const overlaySidebar = document.getElementById("overlay-sidebar");
const btnCerrarSidebar = document.getElementById("btn-cerrar-sidebar");
const contenidoDetalle = document.getElementById("contenido-detalle");

function formatearPrecio(valor) {
  return "$" + valor.toLocaleString("es-CO") + " COP";
}
// [2] FIN: VARIABLES DE ESTADO Y REFERENCIAS DOM

// [3] INICIO: SIMULACIÓN ASÍNCRONA CON PROMESA (250 ms)
function cargarCatalogoConPromesa(lista) {
  estadoCatalogo.textContent = "Consultando inventario...";
  gridZapatos.innerHTML = "";

  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(lista);
    }, 250);
  });
}
// [3] FIN: SIMULACIÓN ASÍNCRONA CON PROMESA

// [4] INICIO: RENDERIZADO DE TARJETAS (.slice DE 10 EN 10 Y 5 ATRIBUTOS)
function renderizarZapatos(lista) {
  gridZapatos.innerHTML = "";

  if (lista.length === 0) {
    estadoCatalogo.textContent =
      "No se encontraron modelos con los filtros aplicados.";
    contenedorPaginacion.innerHTML = "";
    return;
  }

  const inicio = (paginaActual - 1) * elementosPorPagina;
  const fin = inicio + elementosPorPagina;
  const zapatosPagina = lista.slice(inicio, fin);

  estadoCatalogo.textContent = `Mostrando ${zapatosPagina.length} de ${lista.length} referencias disponibles (Página ${paginaActual})`;

  zapatosPagina.forEach((zapato) => {
    const tarjeta = document.createElement("article");
    tarjeta.className = "tarjeta-zapato";

    tarjeta.innerHTML = `
      <img src="${zapato.imagen}" alt="${zapato.nombre}" />
      <div class="tarjeta-cuerpo">
        <span class="badge-categoria">${zapato.categoria}</span>
        <h3>${zapato.nombre}</h3>
        <p class="tarjeta-marca">Línea: ${zapato.marca}</p>
        <p class="tarjeta-precio">${formatearPrecio(zapato.precio)}</p>
        <button type="button" class="btn btn-primario btn-detalle">Ver Detalle</button>
      </div>
    `;

    const btnDetalle = tarjeta.querySelector(".btn-detalle");
    btnDetalle.addEventListener("click", () => abrirSidebar(zapato));

    gridZapatos.appendChild(tarjeta);
  });

  renderizarPaginacion(lista.length);
}
// [4] FIN: RENDERIZADO DE TARJETAS

// [5] INICIO: BOTONES DE PAGINACIÓN DINÁMICA (Math.ceil)
function renderizarPaginacion(totalElementos) {
  contenedorPaginacion.innerHTML = "";
  const totalPaginas = Math.ceil(totalElementos / elementosPorPagina);

  if (totalPaginas <= 1) return;

  const btnAnterior = document.createElement("button");
  btnAnterior.type = "button";
  btnAnterior.textContent = "← Anterior";
  btnAnterior.className = "btn-pagina";
  btnAnterior.disabled = paginaActual === 1;
  btnAnterior.addEventListener("click", () => {
    paginaActual--;
    renderizarZapatos(zapatosFiltrados);
  });
  contenedorPaginacion.appendChild(btnAnterior);

  for (let i = 1; i <= totalPaginas; i++) {
    const btnNumero = document.createElement("button");
    btnNumero.type = "button";
    btnNumero.textContent = i;
    btnNumero.className =
      i === paginaActual ? "btn-pagina activa" : "btn-pagina";
    btnNumero.addEventListener("click", () => {
      paginaActual = i;
      renderizarZapatos(zapatosFiltrados);
    });
    contenedorPaginacion.appendChild(btnNumero);
  }

  const btnSiguiente = document.createElement("button");
  btnSiguiente.type = "button";
  btnSiguiente.textContent = "Siguiente →";
  btnSiguiente.className = "btn-pagina";
  btnSiguiente.disabled = paginaActual === totalPaginas;
  btnSiguiente.addEventListener("click", () => {
    paginaActual++;
    renderizarZapatos(zapatosFiltrados);
  });
  contenedorPaginacion.appendChild(btnSiguiente);
}
// [5] FIN: BOTONES DE PAGINACIÓN DINÁMICA

// [6] INICIO: FILTROS COMBINADOS (.filter CON &&) Y REINICIO
function aplicarFiltros() {
  const categoriaSeleccionada = selectCategoria.value;
  const textoBuscado = inputBusqueda.value.trim().toLowerCase();

  zapatosFiltrados = zapatos.filter((zapato) => {
    const coincideCategoria =
      categoriaSeleccionada === "Todas" ||
      zapato.categoria === categoriaSeleccionada;

    const coincideTexto =
      textoBuscado === "" ||
      zapato.nombre.toLowerCase().includes(textoBuscado) ||
      zapato.marca.toLowerCase().includes(textoBuscado);

    return coincideCategoria && coincideTexto;
  });

  paginaActual = 1;
  iniciarCarga(zapatosFiltrados);
}

function limpiarFiltros() {
  selectCategoria.value = "Todas";
  inputBusqueda.value = "";
  zapatosFiltrados = [...zapatos];
  paginaActual = 1;
  iniciarCarga(zapatosFiltrados);
}

// [6] FIN: FILTROS COMBINADOS Y REINICIO

// [7] INICIO: SIDEBAR DE DETALLE (8 ATRIBUTOS) Y EVENTOS DE ARRANQUE
function abrirSidebar(zapato) {
  contenidoDetalle.innerHTML = `
    <img src="${zapato.imagen}" alt="${zapato.nombre}" />
    <div class="ficha-dato">
      <strong>Modelo</strong>
      <span>${zapato.nombre}</span>
    </div>
    <div class="ficha-dato">
      <strong>Marca / Línea</strong>
      <span>${zapato.marca}</span>
    </div>
    <div class="ficha-dato">
      <strong>Categoría</strong>
      <span>${zapato.categoria}</span>
    </div>
    <div class="ficha-dato">
      <strong>Precio Comercial</strong>
      <span>${formatearPrecio(zapato.precio)}</span>
    </div>
    <div class="ficha-dato">
      <strong>Tallas Disponibles</strong>
      <span>${zapato.tallas}</span>
    </div>
    <div class="ficha-dato">
      <strong>Material y Suela</strong>
      <span>${zapato.material}</span>
    </div>
    <div class="ficha-dato">
      <strong>Especificación Técnica</strong>
      <p>${zapato.descripcion}</p>
    </div>
    <a href="index.html#contacto" class="btn btn-primario" style="width: 100%; margin-top: 0.5rem;">
      Cotizar esta Referencia
    </a>
  `;

  sidebarDetalle.classList.add("abierto");
  overlaySidebar.classList.remove("oculto");
  sidebarDetalle.setAttribute("aria-hidden", "false");
}

function cerrarSidebar() {
  sidebarDetalle.classList.remove("abierto");
  overlaySidebar.classList.add("oculto");
  sidebarDetalle.setAttribute("aria-hidden", "true");
}

btnFiltrar.addEventListener("click", aplicarFiltros);
btnLimpiar.addEventListener("click", limpiarFiltros);
btnCerrarSidebar.addEventListener("click", cerrarSidebar);
overlaySidebar.addEventListener("click", cerrarSidebar);

// Arranque inicial
function iniciarCarga(lista) {
  cargarCatalogoConPromesa(lista).then((datos) => {
    renderizarZapatos(datos);
  });
}

iniciarCarga(zapatosFiltrados);
// [7] FIN: SIDEBAR DE DETALLE Y ARRANQUE
