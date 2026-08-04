/* CONTENIDO DE LA DEMO — edita solo este archivo (textos, colores, imágenes). */
window.DEMO = {
  marca: {
    nombre: "Mara Ruiz", eslogan: "Fotografía & Dirección de Arte", whatsapp: "51999111222", email: "hola@mararuiz.com",
    ctaNav: { texto: "Contáctame", destino: "contacto" },
    redes: { instagram: "https://instagram.com/", facebook: "https://facebook.com/", tiktok: "https://tiktok.com/", x: "https://x.com/" },
    colores: { primario: "#8a7cff", secundario: "#c56bff", acento: "#6be7ff", fondo: "#0f0d1a", superficie: "#1a1730", texto: "#f3f1ff", textoSuave: "#b6b0d6" }
  },
  secciones: [
    { tipo: "hero", etiqueta: "📸 Portafolio 2026", titulo: "Historias que se", resaltado: "ven y se sienten",
      subtitulo: "Soy Mara, fotógrafa y directora de arte. Ayudo a marcas y personas a mostrar su mejor versión con imágenes que conectan.",
      ctaPrimario: { texto: "Ver mi trabajo", destino: "proyectos" }, ctaSecundario: { texto: "Sobre mí", destino: "sobremi" },
      imagen: "https://picsum.photos/seed/mararuiz/900/1100", tarjeta: { titulo: "+80 proyectos", texto: "marcas y personas" },
      notas: ["Editorial", "Producto", "Retrato"] },
    { tipo: "split", id: "sobremi", menu: "Sobre mí", etiqueta: "Sobre mí", titulo: "Detrás de cada foto, una intención",
      texto: "Con más de 6 años de experiencia, combino técnica y sensibilidad para crear imágenes con propósito. Cada proyecto empieza escuchando tu historia.",
      imagen: "https://picsum.photos/seed/maraabout/800/640", imagenIzq: true,
      puntos: ["Sesiones editoriales y de marca", "Dirección de arte completa", "Edición y retoque profesional"] },
    { tipo: "portfolio", id: "proyectos", menu: "Proyectos", etiqueta: "Trabajo seleccionado", titulo: "Proyectos recientes", alt: true,
      items: [
        { imagen: "https://picsum.photos/seed/pf1/700/560", titulo: "Campaña Aurora", tag: "Editorial" },
        { imagen: "https://picsum.photos/seed/pf2/700/560", titulo: "Café de Origen", tag: "Producto" },
        { imagen: "https://picsum.photos/seed/pf3/700/560", titulo: "Retrato Nova", tag: "Retrato" },
        { imagen: "https://picsum.photos/seed/pf4/700/560", titulo: "Moda Urbana", tag: "Editorial" },
        { imagen: "https://picsum.photos/seed/pf5/700/560", titulo: "Joyería Lux", tag: "Producto" },
        { imagen: "https://picsum.photos/seed/pf6/700/560", titulo: "Estudio Íntimo", tag: "Retrato" }
      ] },
    { tipo: "stats", items: [ { numero: "+80", texto: "Proyectos entregados" }, { numero: "6", texto: "Años de experiencia" }, { numero: "40+", texto: "Marcas felices" }, { numero: "12", texto: "Premios y menciones" } ] },
    { tipo: "testimonios", menu: "Opiniones", etiqueta: "Testimonios", titulo: "Lo que dicen mis clientes", alt: true,
      items: [
        { nombre: "Lucía G.", rol: "Fundadora, Café Origen", texto: "Las fotos elevaron por completo nuestra marca. Superó lo que imaginábamos.", avatar: "https://i.pravatar.cc/120?img=5" },
        { nombre: "Andrés P.", rol: "Diseñador", texto: "Profesional, puntual y con una mirada única. Repetiré sin dudarlo.", avatar: "https://i.pravatar.cc/120?img=12" },
        { nombre: "Sofía R.", rol: "Modelo", texto: "Me hizo sentir cómoda y el resultado fue espectacular.", avatar: "https://i.pravatar.cc/120?img=20" }
      ] },
    { tipo: "faq", menu: "FAQ", etiqueta: "Dudas", titulo: "Preguntas frecuentes",
      items: [
        { q: "¿Trabajas fuera de tu ciudad?", a: "Sí, viajo para sesiones y proyectos especiales. Escríbeme y lo coordinamos." },
        { q: "¿Cuánto tarda la entrega?", a: "Entre 7 y 14 días según el proyecto. Casos urgentes se pueden coordinar." },
        { q: "¿Incluye edición?", a: "Sí, todos los paquetes incluyen selección y retoque profesional de las mejores tomas." }
      ] },
    { tipo: "form", id: "contacto", menu: "Contacto", etiqueta: "Contacto", titulo: "Trabajemos juntos",
      infoTitulo: "Cuéntame tu proyecto", infoTexto: "Escríbeme y coordinamos una sesión a tu medida. Respondo en menos de 24h.",
      boton: "Enviar mensaje" },
    { tipo: "cta", titulo: "¿Creamos algo juntos?", texto: "Cuéntame tu idea y la convertimos en imágenes memorables.", boton: "Escríbeme por WhatsApp", wa: "Hola Mara! Vi tu portafolio y quiero cotizar una sesión 📸" }
  ]
};
