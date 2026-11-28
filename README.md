# VÉRTICE Footwear — Portafolio Web Comercial de Calzado

Aplicación web multipágina desarrollada con **HTML5**, **CSS3** y **JavaScript (ES6+)** para la exhibición, filtrado técnico y cotización de calzado deportivo, casual, formal e industrial.

---

## 1. Descripción de todas las vistas del proyecto

El sistema está estructurado en tres vistas principales conectadas mediante una barra de navegación fija (`header`) y un pie de página (`footer`) unificados:

* **Vista 1 — Inicio (`index.html`):** Presenta la identidad comercial de la marca **VÉRTICE Footwear**. Incluye un banner principal (*Hero*) con métricas clave y llamado a la acción, una tarjeta de presentación corporativa con enlaces sociales, una línea de tiempo con los hitos de la empresa (2021–2026), un carrusel interactivo con 5 testimonios de clientes y un formulario de contacto comercial.
* **Vista 2 — Catálogo (`catalogo.html`):** Exhibe un inventario de 20 referencias de calzado organizadas en una cuadrícula responsiva (*CSS Grid*). Incorpora un panel superior de búsqueda y filtrado, paginación dinámica de 10 productos por página y un panel lateral deslizable (*Sidebar*) para consultar la ficha técnica completa de cada modelo.
* **Vista 3 — Propuesta de Valor (`propuesta.html`):** Detalla los diferenciales competitivos de la marca mediante cuatro pilares técnicos (materiales, ergonomía, garantía y logística), una tabla comparativa frente al calzado convencional y dos tarjetas de modalidades comerciales (compra individual al detal y dotación corporativa).

---

## 2. Listado de los requerimientos para cada vista

### Requerimientos generales (transversales a todo el sitio)
* Navegación fluida entre las 3 vistas mediante enlaces relativos (`index.html`, `catalogo.html`, `propuesta.html`).
* Selector de **Modo Oscuro / Modo Claro** sincronizado entre páginas mediante almacenamiento local (`localStorage`).
* Diseño adaptable (*Responsive Design*) para pantallas de escritorio, tabletas y dispositivos móviles.

### Requerimientos de la Vista 1: Inicio (`index.html`)
* Sección de bienvenida (*Hero*) con acceso directo al catálogo y al formulario.
* Línea de tiempo cronológica con 4 etapas de evolución empresarial.
* Carrusel funcional con controles de navegación (`Anterior`, `Siguiente` e indicadores por punto) para alternar entre 5 reseñas.
* Formulario de contacto con validación en tiempo real y al envío:
  * **Nombre y Apellidos:** solo caracteres alfabéticos (máximo 20 caracteres).
  * **Correo electrónico:** formato válido (`usuario@dominio.com`).
  * **Teléfono:** únicamente valores numéricos.
  * **Descripción:** campo obligatorio no vacío.
* Simulación de envío asíncrono mediante una promesa (`Promise`) con mensaje de confirmación en pantalla.

### Requerimientos de la Vista 2: Catálogo (`catalogo.html`)
* Base de datos local con **20 objetos** de calzado, cada uno con **8 atributos**: `imagen`, `nombre`, `marca`, `categoria`, `precio`, `tallas`, `material` y `descripcion`.
* Visualización de **5 atributos** en cada tarjeta del catálogo (`imagen`, `categoria`, `nombre`, `marca`, `precio`).
* Paginación funcional que muestra **10 elementos por página** con botones de navegación numérica y de avance/retroceso.
* Panel de filtros con **2 criterios** (selector por categoría y campo de texto por modelo o marca) que operan de forma independiente y combinada, junto con botones de **Filtrar** y **Limpiar Filtros**.
* Carga simulada del inventario mediante una promesa (`Promise`).
* Panel lateral (*Sidebar*) activado desde el botón **Ver Detalle** que despliega los **8 atributos completos** de la referencia seleccionada.

### Requerimientos de la Vista 3: Propuesta de Valor (`propuesta.html`)
* Bloque de 4 tarjetas con los pilares de calidad y respaldo técnico.
* Tabla comparativa estructurada por criterios técnicos frente al mercado tradicional.
* Sección de modalidades de atención con enlaces directos al catálogo y a la sección de cotización.

---

## 3. Características de las partes del sistema

El proyecto sigue una arquitectura modular que separa estructura, presentación y lógica de negocio:

* **Archivos HTML principales:**
  * `index.html`: Estructura de la vista Inicio.
  * `catalogo.html`: Estructura de la vista Catálogo y panel lateral (*Sidebar*).
  * `propuesta.html`: Estructura de la vista Propuesta de Valor.
* **Carpeta `css/` (Capa de Presentación):** Utiliza variables CSS nativas (`:root` y `.dark-mode`) para el cambio de tema sin recargar la página, junto con `Flexbox` y `CSS Grid` para la distribución de componentes (`global.css`, `home.css`, `catalogo.css` y `propuesta.css`).
* **Carpeta `js/` (Capa de Datos y Lógica):**
  * `data.js`: Almacena el arreglo de 20 productos y genera ilustraciones vectoriales `SVG` codificadas en `data:image/svg+xml` para garantizar disponibilidad inmediata sin dependencias externas.
  * `contacto.js`: Gestiona el modo oscuro/claro, el carrusel de testimonios y la validación del formulario con promesas.
  * `catalogo.js`: Controla el renderizado dinámico, las promesas, los filtros combinables con `.filter()`, la paginación con `.slice()` y el panel lateral de detalle.

---

## 4. Procedimiento para colocar en funcionamiento el proyecto

### Opción A: Ejecución local en computadora
1. Clonar o descargar este repositorio desde GitHub (`[https://github.com/batistagomezj-hub/Zapatos-proyecto.git](https://github.com/batistagomezj-hub/Zapatos-proyecto.git)`).
2. Abrir la carpeta raíz del proyecto (`Zapatos-proyecto`).
3. Hacer doble clic sobre el archivo **`index.html`** para abrirlo directamente en cualquier navegador web moderno (Chrome, Edge, Firefox o Brave), o ejecutarlo con la extensión **Live Server** en Visual Studio Code.

### Opción B: Ejecución en línea (CodeSandbox)
1. Ingresar al entorno del proyecto en CodeSandbox o importar el repositorio público desde GitHub.
2. Verificar que los archivos `index.html`, `catalogo.html`, `propuesta.html` y las carpetas `css/` y `js/` estén guardados.
3. Visualizar la aplicación directamente en el panel **Preview** o abrir su enlace público en una pestaña del navegador.
