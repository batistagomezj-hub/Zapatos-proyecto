// 1. MODO OSCURO / CLARO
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

// 2. CARRUSEL INTERACTIVO DE 5 TESTIMONIOS
const slides = document.querySelectorAll(".testimonio-slide");
const contenedorIndicadores = document.getElementById("indicadores-carrusel");
const btnPrev = document.getElementById("btn-prev-testimonio");
const btnNext = document.getElementById("btn-next-testimonio");
let indiceSlide = 0;

if (slides.length > 0 && contenedorIndicadores) {
  slides.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = i === 0 ? "indicador-dot activo" : "indicador-dot";
    dot.setAttribute("aria-label", `Ver testimonio ${i + 1}`);
    dot.addEventListener("click", () => mostrarSlide(i));
    contenedorIndicadores.appendChild(dot);
  });

  const dots = document.querySelectorAll(".indicador-dot");

  function mostrarSlide(nuevoIndice) {
    slides[indiceSlide].classList.remove("activo");
    dots[indiceSlide].classList.remove("activo");
    indiceSlide = (nuevoIndice + slides.length) % slides.length;
    slides[indiceSlide].classList.add("activo");
    dots[indiceSlide].classList.add("activo");
  }

  btnPrev.addEventListener("click", () => mostrarSlide(indiceSlide - 1));
  btnNext.addEventListener("click", () => mostrarSlide(indiceSlide + 1));
}

// 3. VALIDACIÓN DE FORMULARIO Y PROMESA
const formulario = document.getElementById("form-contacto");
const inputNombre = document.getElementById("nombre");
const inputApellidos = document.getElementById("apellidos");
const inputCorreo = document.getElementById("correo");
const inputTelefono = document.getElementById("telefono");
const inputDescripcion = document.getElementById("descripcion");
const mensajeAgradecimiento = document.getElementById("mensaje-agradecimiento");

function permitirSoloLetras(evento) {
  evento.target.value = evento.target.value
    .replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/g, "")
    .slice(0, 20);
}

inputNombre.addEventListener("input", permitirSoloLetras);
inputApellidos.addEventListener("input", permitirSoloLetras);

inputTelefono.addEventListener("input", function (evento) {
  evento.target.value = evento.target.value.replace(/[^0-9]/g, "");
});

function mostrarError(input, mensaje) {
  limpiarError(input);
  const spanError = document.createElement("span");
  spanError.className = "error-texto";
  spanError.textContent = mensaje;
  input.parentElement.appendChild(spanError);
}

function limpiarError(input) {
  const errorPrevio = input.parentElement.querySelector(".error-texto");
  if (errorPrevio) errorPrevio.remove();
}

function procesarEnvioFormulario(datosCliente) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (datosCliente.nombre && datosCliente.correo) {
        resolve("Envío exitoso");
      } else {
        reject("Faltan datos obligatorios");
      }
    }, 500);
  });
}

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();
  let esValido = true;

  const nombre = inputNombre.value.trim();
  const apellidos = inputApellidos.value.trim();
  const correo = inputCorreo.value.trim();
  const telefono = inputTelefono.value.trim();
  const descripcion = inputDescripcion.value.trim();

  const regexLetras = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]{1,20}$/;
  const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const regexNumeros = /^[0-9]+$/;

  if (!regexLetras.test(nombre)) {
    mostrarError(
      inputNombre,
      "Solo se permiten letras (máximo 20 caracteres)."
    );
    esValido = false;
  } else {
    limpiarError(inputNombre);
  }

  if (!regexLetras.test(apellidos)) {
    mostrarError(
      inputApellidos,
      "Solo se permiten letras (máximo 20 caracteres)."
    );
    esValido = false;
  } else {
    limpiarError(inputApellidos);
  }

  if (!regexCorreo.test(correo)) {
    mostrarError(inputCorreo, "Ingresa un correo electrónico válido.");
    esValido = false;
  } else {
    limpiarError(inputCorreo);
  }

  if (!regexNumeros.test(telefono)) {
    mostrarError(inputTelefono, "Solo se permiten números.");
    esValido = false;
  } else {
    limpiarError(inputTelefono);
  }

  if (descripcion === "") {
    mostrarError(inputDescripcion, "La descripción es obligatoria.");
    esValido = false;
  } else {
    limpiarError(inputDescripcion);
  }

  if (!esValido) return;

  procesarEnvioFormulario({ nombre, apellidos, correo, telefono, descripcion })
    .then(() => {
      formulario.reset();
      mensajeAgradecimiento.classList.remove("oculto");
    })
    .catch((err) => console.error(err));
});
