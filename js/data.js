// [1] INICIO: GENERADOR DE IMÁGENES VECTORIALES (SVG EN TEXTO)
function generarImagenZapato(codigo, color1, color2) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 260">
      <defs>
        <linearGradient id="grad-${codigo}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${color1}"/>
          <stop offset="100%" stop-color="${color2}"/>
        </linearGradient>
      </defs>
      <rect width="400" height="260" fill="#0f172a"/>
      <circle cx="315" cy="65" r="75" fill="${color1}" opacity="0.18"/>
      <path d="M60 175 C95 175, 130 118, 180 112 C215 108, 240 130, 280 133 C315 135, 345 148, 352 170 C355 180, 342 190, 320 190 L70 190 C56 190, 52 180, 60 175 Z" fill="url(#grad-${codigo})"/>
      <path d="M58 190 L348 190 L340 206 C332 212, 78 212, 64 204 Z" fill="#f8fafc"/>
      <path d="M162 117 L185 140 M182 114 L205 137 M202 115 L224 136" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>
      <text x="24" y="38" fill="#ffffff" font-family="sans-serif" font-weight="800" font-size="15" letter-spacing="2">VÉRTICE // ${codigo}</text>
    </svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}
// [1] FIN: GENERADOR DE IMÁGENES VECTORIALES
// 20 objetos con 8 atributos cada uno:
// 5 visibles en tarjeta: imagen, categoria, nombre, marca, precio
// 3 adicionales en Sidebar: tallas, material, descripcion

// [2] INICIO: BASE DE DATOS EN MEMORIA (20 ZAPATOS × 8 ATRIBUTOS)
const zapatos = [
  {
    imagen: generarImagenZapato("VX-01", "#ff4d00", "#ff8533"),
    nombre: "Air Velocity Pro",
    marca: "Vértice Lab",
    categoria: "Deportivo",
    precio: 320000,
    tallas: "38, 39, 40, 41, 42",
    material: "Malla técnica transpirable y suela de espuma EVA reactiva",
    descripcion:
      "Tenis de running de alto rendimiento con amortiguación de impacto en talón.",
  },
  {
    imagen: generarImagenZapato("VX-02", "#3b82f6", "#60a5fa"),
    nombre: "Urban Classic Low",
    marca: "Vértice Street",
    categoria: "Casual",
    precio: 250000,
    tallas: "37, 38, 39, 40, 41",
    material: "Cuero sintético microperforado y suela de caucho vulcanizado",
    descripcion:
      "Silueta urbana minimalista diseñada para uso diario en ciudad y oficina.",
  },
  {
    imagen: generarImagenZapato("VX-03", "#d97706", "#f59e0b"),
    nombre: "Oxford Ejecutivo",
    marca: "Vértice Gold",
    categoria: "Formal",
    precio: 380000,
    tallas: "39, 40, 41, 42, 43",
    material: "Cuero genuino liso con plantilla interna anatómica",
    descripcion:
      "Zapato clásico de cordones con acabado artesanal para eventos y oficina.",
  },
  {
    imagen: generarImagenZapato("VX-04", "#10b981", "#34d399"),
    nombre: "Trail Mountain X",
    marca: "Vértice Outdoor",
    categoria: "Deportivo",
    precio: 410000,
    tallas: "39, 40, 41, 42",
    material: "Tejido ripstop impermeable y suela con tacos de tracción",
    descripcion:
      "Calzado todoterreno con agarre reforzado para senderismo y montaña.",
  },
  {
    imagen: generarImagenZapato("VX-05", "#8b5cf6", "#a78bfa"),
    nombre: "Street Skate V2",
    marca: "Vértice Street",
    categoria: "Casual",
    precio: 230000,
    tallas: "36, 37, 38, 39, 40, 41",
    material: "Lona de doble costura y puntera reforzada en gamuza",
    descripcion: "Perfil bajo resistente a la abrasión con cuello acolchado.",
  },
  {
    imagen: generarImagenZapato("VX-06", "#b45309", "#d97706"),
    nombre: "Mocasín Milano",
    marca: "Vértice Gold",
    categoria: "Formal",
    precio: 340000,
    tallas: "38, 39, 40, 41, 42",
    material: "Gamuza natural hidrofugada y suela flexible antideslizante",
    descripcion:
      "Mocasín ligero sin cordones que equilibra elegancia y confort prolongado.",
  },
  {
    imagen: generarImagenZapato("VX-07", "#ec4899", "#f472b6"),
    nombre: "Court Slam Retro",
    marca: "Vértice Heritage",
    categoria: "Casual",
    precio: 265000,
    tallas: "37, 38, 39, 40, 42",
    material: "Piel ecológica de grano suave y entresuela de doble densidad",
    descripcion:
      "Inspirado en el tenis clásico de los años 80 con detalles contemporáneos.",
  },
  {
    imagen: generarImagenZapato("VX-08", "#ef4444", "#f87171"),
    nombre: "Sprint Boost 5",
    marca: "Vértice Lab",
    categoria: "Deportivo",
    precio: 350000,
    tallas: "38, 39, 40, 41, 42, 43",
    material: "Tejido elástico tipo calcetín y cápsulas de retorno energético",
    descripcion:
      "Ultraflexible y liviano para entrenamientos de velocidad y gimnasio.",
  },
  {
    imagen: generarImagenZapato("VX-09", "#78350f", "#b45309"),
    nombre: "Bota Chelsea Terra",
    marca: "Vértice Outdoor",
    categoria: "Botas",
    precio: 450000,
    tallas: "39, 40, 41, 42",
    material:
      "Cuero nobuk resistente al agua con elásticos laterales reforzados",
    descripcion:
      "Bota versátil de caña media con suela robusta de alta durabilidad.",
  },
  {
    imagen: generarImagenZapato("VX-10", "#475569", "#94a3b8"),
    nombre: "Derby Clásico",
    marca: "Vértice Gold",
    categoria: "Formal",
    precio: 295000,
    tallas: "38, 39, 40, 41, 42",
    material: "Cuero texturizado mate y forro transpirable",
    descripcion:
      "Diseño ejecutivo tradicional con horma amplia para jornadas extensas.",
  },
  {
    imagen: generarImagenZapato("VX-11", "#06b6d4", "#22d3ee"),
    nombre: "Flex Gym Trainer",
    marca: "Vértice Lab",
    categoria: "Deportivo",
    precio: 245000,
    tallas: "37, 38, 39, 40, 41",
    material: "Malla ventilada con estabilizador lateral en el talón",
    descripcion:
      "Estabilidad superior para levantamiento de pesas y entrenamiento funcional.",
  },
  {
    imagen: generarImagenZapato("VX-12", "#64748b", "#cbd5e1"),
    nombre: "Canvas Daily Pure",
    marca: "Vértice Street",
    categoria: "Casual",
    precio: 220000,
    tallas: "35, 36, 37, 38, 39, 40, 41",
    material: "Algodón orgánico de alto gramaje y puntera de goma",
    descripcion:
      "Un básico atemporal ligero y fresco para cualquier combinación casual.",
  },
  {
    imagen: generarImagenZapato("VX-13", "#eab308", "#facc15"),
    nombre: "Bota Industrial Safe",
    marca: "Vértice ProWork",
    categoria: "Botas",
    precio: 430000,
    tallas: "39, 40, 41, 42, 43",
    material:
      "Cuero graso de calibre grueso y suela dieléctrica antideslizante",
    descripcion:
      "Bota de seguridad pensada para ingeniería, planta industrial y obra.",
  },
  {
    imagen: generarImagenZapato("VX-14", "#14b8a6", "#2dd4bf"),
    nombre: "Aero Cushion Run",
    marca: "Vértice Lab",
    categoria: "Deportivo",
    precio: 370000,
    tallas: "38, 39, 40, 41, 42",
    material: "Malla sin costuras con inserto de gel amortiguador",
    descripcion:
      "Reduce la carga articular en carreras de media y larga distancia.",
  },
  {
    imagen: generarImagenZapato("VX-15", "#a855f7", "#c084fc"),
    nombre: "Loafer Urbano",
    marca: "Vértice Heritage",
    categoria: "Casual",
    precio: 275000,
    tallas: "38, 39, 40, 41",
    material: "Cuero suave mate con costura artesanal",
    descripcion:
      "Calzado casual semi-formal ideal para climas cálidos y reuniones informales.",
  },
  {
    imagen: generarImagenZapato("VX-16", "#f97316", "#fb923c"),
    nombre: "Bota Trekking Andes",
    marca: "Vértice Outdoor",
    categoria: "Botas",
    precio: 460000,
    tallas: "38, 39, 40, 41, 42, 43",
    material: "Membrana impermeable, caña acolchada y suela de alto agarre",
    descripcion:
      "Protección completa de tobillo para rutas exigentes y clima húmedo.",
  },
  {
    imagen: generarImagenZapato("VX-17", "#6366f1", "#818cf8"),
    nombre: "Monk Strap Doble",
    marca: "Vértice Gold",
    categoria: "Formal",
    precio: 395000,
    tallas: "39, 40, 41, 42",
    material: "Cuero liso brillante con hebillas metálicas inoxidables",
    descripcion:
      "Alternativa sofisticada al zapato de cordones para trajes ejecutivos.",
  },
  {
    imagen: generarImagenZapato("VX-18", "#84cc16", "#a3e635"),
    nombre: "Court Pro Padel",
    marca: "Vértice Lab",
    categoria: "Deportivo",
    precio: 335000,
    tallas: "38, 39, 40, 41, 42",
    material: "Refuerzo lateral anti-torsión y suela espiga de alta tracción",
    descripcion:
      "Diseñado para cambios rápidos de dirección en cancha sintética.",
  },
  {
    imagen: generarImagenZapato("VX-19", "#0ea5e9", "#38bdf8"),
    nombre: "Slip-On Comfort Knit",
    marca: "Vértice Street",
    categoria: "Casual",
    precio: 240000,
    tallas: "36, 37, 38, 39, 40, 41, 42",
    material: "Tejido punto ultraligero y plantilla con memoria de forma",
    descripcion:
      "Fácil de calzar sin cordones, pensado para viajes y caminatas urbanas.",
  },
  {
    imagen: generarImagenZapato("VX-20", "#991b1b", "#dc2626"),
    nombre: "Bota Combat Urban",
    marca: "Vértice Heritage",
    categoria: "Botas",
    precio: 415000,
    tallas: "37, 38, 39, 40, 41, 42",
    material: "Cuero semi-graso, cremallera lateral y suela tractor",
    descripcion:
      "Estilo robusto contemporáneo con ajuste rápido mediante cierre lateral.",
  },
];
// [2] FIN: BASE DE DATOS EN MEMORIA
