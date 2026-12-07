
# VÉRTICE Footwear — Plataforma Web Comercial y Catálogo Técnico

Aplicación web multipágina desarrollada con **HTML5 semántico**, **CSS3 modular** y **JavaScript (ES6+)** sin dependencias externas. Diseñada para exhibir, filtrar y cotizar el portafolio de calzado deportivo, casual, formal e industrial de **VÉRTICE Footwear** (Cali, Colombia).

* **Autor:** Jorge Esteban Batista
* **Repositorio público:** `https://github.com/batistagomezj-hub/Zapatos-proyecto`
* **Entrega:** Proyecto Final (Diciembre 2026)

---

## 1. Descripción de todas las vistas del proyecto

El sistema está compuesto por tres vistas principales interconectadas mediante una barra de navegación fija (`<header>`) y un pie de página unificado (`<footer>`), manteniendo persistencia visual en toda la navegación:

| Vista | Archivo | Propósito comercial y funcional |
| :--- | :--- | :--- |
| **Inicio** | `index.html` | Presenta la identidad corporativa de la marca mediante un banner principal (*Hero*) con métricas clave, tarjeta de perfil empresarial con enlaces sociales, línea de tiempo histórica (`2021–2026`), carrusel interactivo de reseñas verificadas y formulario de contacto comercial. |
| **Catálogo** | `catalogo.html` | Funciona como vitrina interactiva de inventario con 20 referencias de calzado. Permite filtrar en tiempo real por categoría y palabras clave, navegar mediante paginación dinámica de 10 productos por página y desplegar un panel lateral (*Sidebar*) con especificaciones técnicas completas. |
| **Propuesta de Valor** | `propuesta.html` | Expone los diferenciales competitivos de la marca a través de cuatro pilares técnicos, una tabla comparativa frente al calzado convencional y dos modalidades de atención (compra individual al detal y dotación corporativa por volumen). |

---

## 2. Listado de requerimientos por cada vista

### Vista 1: Inicio (`index.html`)
* **Navegación persistente y tema dual:** Menú superior fijo (`position: sticky`) con indicador de vista activa y botón de alternancia entre **Modo Claro** y **Modo Oscuro**.
* **Identidad y trayectoria:** Sección *Hero* con llamados a la acción directos hacia el catálogo y el formulario; perfil corporativo y línea de tiempo con 4 hitos empresariales.
* **Carrusel de testimonios:** Navegación bidireccional (*Anterior* / *Siguiente*) e indicadores dinámicos generados desde JavaScript para alternar entre 5 reseñas de clientes.
* **Formulario de contacto validado:** Campos para nombre, apellidos, correo electrónico, teléfono y descripción de la consulta, con validación preventiva en tiempo real y verificación al envío.

### Vista 2: Catálogo (`catalogo.html`)
* **Inventario estructurado:** Base de datos en memoria (`js/data.js`) con 20 modelos distribuidos en 4 categorías (*Deportivo*, *Casual*, *Formal* y *Botas*), cada uno con 8 atributos técnicos.
* **Búsqueda y filtrado combinado:** Selector desplegable por categoría y campo de texto por nombre, marca o material que operan de forma simultánea (`&&`), acompañados de botón de reinicio.
* **Paginación dinámica:** Renderizado de máximo **10 tarjetas por página** mostrando **5 atributos resumidos** (imagen, categoría, nombre, marca y precio en pesos colombianos).
* **Panel lateral de detalle (*Sidebar*):** Cajón deslizable derecho que muestra los **8 atributos completos** del modelo seleccionado (incorporando tallas disponibles, material/suela y descripción técnica) más un enlace directo a cotización.

### Vista 3: Propuesta de Valor (`propuesta.html`)
* **Pilares diferenciales:** Cuadrícula de 4 tarjetas numeradas sobre insumos certificados, ergonomía, garantía directa de 90 días y logística nacional 24/48 h.
* **Comparativa técnica:** Tabla HTML semántica (`<table>`, `<thead>`, `<tbody>`) con desplazamiento horizontal adaptativo en pantallas móviles.
* **Canales de compra:** Dos tarjetas de modalidades comerciales con listas de beneficios y enlaces directos hacia `catalogo.html` e `index.html#contacto`.

---

## 3. Características de las partes del sistema

### Arquitectura de archivos
```text
Zapatos-proyecto/
├── index.html              # Vista 1: Portada, reseñas y formulario
├── catalogo.html           # Vista 2: Filtros, grilla de productos y sidebar
├── propuesta.html          # Vista 3: Diferenciales, tabla comparativa y planes
├── README.md               # Documentación técnica del proyecto
├── css/
│   ├── global.css          # Variables CSS (:root / dark-mode), header, botones y footer
│   ├── home.css            # Estilos de Hero, timeline, carrusel y formulario
│   ├── catalogo.css        # Estilos de filtros, CSS Grid, paginación y sidebar
│   └── propuesta.css       # Estilos de pilares, tabla responsiva y modalidades
└── js/
    ├── data.js             # Generador vectorial SVG y arreglo de 20 productos
    ├── catalogo.js         # Promesa de carga, filtros, paginación y control de sidebar
    └── contacto.js         # Persistencia de tema, carrusel circular y validación RegExp
```

### Componentes técnicos destacados
* **Sistema de Diseño y Tema Persistente (`css/global.css` + `localStorage`):** Uso de variables CSS (`--bg-body`, `--bg-surface`, `--text-main`, `--accent`) que cambian globalmente al activar la clase `.dark-mode` en el `<body>` y persisten entre recargas mediante `localStorage`.
* **Maquetación Responsiva (`CSS Grid` y `Flexbox`):** Uso de `repeat(auto-fill, minmax(230px, 1fr))` en el catálogo y tipografía fluida con `clamp()` para adaptar la interfaz a escritorio, tableta y móvil sin librerías externas.
* **Ilustraciones Vectoriales Dinámicas (`js/data.js`):** La función `generarImagenZapato()` construye gráficos `<svg>` codificados en `data:image/svg+xml`, garantizando carga instantánea y cero enlaces rotos.
* **Manipulación del DOM y Asincronía (`js/catalogo.js` y `js/contacto.js`):**
  * Paginación mediante cálculo de índices con `.slice()` y `Math.ceil()`.
  * Carrusel circular controlado por operador módulo (`%`).
  * Validación de entradas en tiempo real (`input` con `.replace()`) y verificación de formato con Expresiones Regulares (`RegExp`).
  * Simulación de operaciones asíncronas mediante objetos `Promise` y `setTimeout`.

---

## 4. Procedimiento para colocar en funcionamiento el proyecto

El proyecto no requiere instalación de paquetes ni compilación previa; puede ejecutarse por cualquiera de las siguientes vías:

1. **Clonación o descarga desde GitHub:**
   ```bash
   git clone https://github.com/batistagomezj-hub/Zapatos-proyecto.git
   cd Zapatos-proyecto
   ```
2. **Ejecución en entorno local (VS Code + Live Server):**
   * Abrir la carpeta del proyecto en Visual Studio Code.
   * Hacer clic derecho sobre `index.html` y seleccionar **Open with Live Server** (o abrir `index.html` directamente con doble clic en cualquier navegador moderno como Chrome, Edge o Brave).
3. **Ejecución en línea mediante CodeSandbox:**
   * Abrir el espacio vinculado en `https://codesandbox.io/p/github/batistagomezj-hub/Zapatos-proyecto` para visualizar la vista previa interactiva en tiempo real.

---

## 5. Cambios generados en la última semana

* **Marcadores estructurales de código:** Incorporación de delimitadores comentados de inicio y fin en las 3 vistas `.html`, las 4 hojas `.css` y los 3 módulos `.js` para facilitar la trazabilidad entre componentes durante la sustentación y el mantenimiento.
* **Corrección de reseteo global (`css/global.css`):** Normalización del selector universal `* { box-sizing: border-box; }` para asegurar consistencia en márgenes y rellenos entre navegadores.
* **Sincronización y auditoría de repositorio:** Actualización completa de las carpetas `/css/` y `/js/` en la rama `main` y verificación de funcionamiento cruzado del modo oscuro, filtros combinados y envío del formulario.
