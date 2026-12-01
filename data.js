// Alisson Muebles — CONFIG (todo lo editable vive acá)
// Marcá con "// PENDIENTE CLIENTE" lo que falte confirmar.

const CONFIG = {
  negocio: {
    nombre: "Alisson Muebles",
    rubro: "Fábrica de mesas, sillas y sillones",
    localidad: "", // PENDIENTE CLIENTE (localidad / zona de la fábrica)
    eslogan: "Todo para tu hogar",
    logo: "img/logo.webp",
  },

  contacto: {
    whatsapp: "5491169743082",
    mensajeWhatsapp: "¡Hola! Vi su web y quería consultar...",
    telefono: "+54 9 11 6974-3082",
    instagram: "", // PENDIENTE CLIENTE (link al perfil de Instagram)
    horario: "Atención por WhatsApp las 24 horas",
    zonaEnvio: "", // PENDIENTE CLIENTE (ej. "CABA y GBA sur")
  },

  pedidos: {
    formasDePago: ["Efectivo al recibir", "Transferencia al recibir"], // PENDIENTE CLIENTE
  },

  categorias: ["Combos", "Sillones", "Comedores", "Sillas", "Living y TV", "Dormitorio"],

  productos: [
    {"id": "super-combo-paraiso-malibu", "categoria": "Combos", "nombre": "Súper combo Mesa Paraíso + sillón Malibú", "descripcion": "Mesa Paraíso con 4 sillas + sillón Malibú 2 cuerpos + camastro. Con 6 sillas: $ 720.000.", "precio": 650000, "foto": "img/super-combo-paraiso-malibu.webp", "destacado": true},
    {"id": "combo-mesa-4-sillas-sillon-2-cuerpos", "categoria": "Combos", "nombre": "Súper combo completo", "descripcion": "Mesa + 4 sillas + sillón de 2 cuerpos (150x75).", "precio": 400000, "foto": "img/combo-mesa-4-sillas-sillon-2-cuerpos.webp"},
    {"id": "combo-living-negro", "categoria": "Combos", "nombre": "Combo living", "descripcion": "Juego de living con sillón esquinero negro y mesa ratona.", "precio": 370000, "foto": "img/combo-living-negro.webp"},
    {"id": "super-combo-sillon-210", "categoria": "Combos", "nombre": "Súper combo sillón 2,10 m", "descripcion": "Sillón 2,10 m chenille gris plata + mesita ratona negra.", "precio": 380000, "foto": "img/super-combo-sillon-210.webp", "destacado": true},
    {"id": "malibu-180x140-colores", "categoria": "Sillones", "nombre": "Malibú 180 x 140", "descripcion": "Colores a elección, tela en pana.", "precio": 370000, "foto": "img/malibu-180x140-colores.webp", "destacado": true},
    {"id": "super-combo-540", "categoria": "Combos", "nombre": "Súper combo mesa + sillón italiano", "descripcion": "Mesa Paraíso + sillas + sillón italiano con camastro.", "precio": 540000, "foto": "img/super-combo-540.webp"},
    {"id": "super-combo-580", "categoria": "Combos", "nombre": "Súper combo sillón italiano + mesa", "descripcion": "Sillón italiano con camastro + mesa con sillas.", "precio": 580000, "foto": "img/super-combo-580.webp"},
    {"id": "sillon-valentina-u", "categoria": "Sillones", "nombre": "Sillón Valentina en U", "descripcion": "Esquinero grande en U, ideal para livings amplios.", "precio": 600000, "foto": "img/sillon-valentina-u.webp"},
    {"id": "sillon-jazmin-180x140", "categoria": "Sillones", "nombre": "Sillón Jazmín 180 x 140", "descripcion": "Sillón esquinero con camastro.", "precio": 310000, "foto": "img/sillon-jazmin-180x140.webp", "anterior": 320000},
    {"id": "xxl-230x140", "categoria": "Sillones", "nombre": "Sillón XXL 230 x 140 x 140", "descripcion": "El más grande: 230 x 140 x 140.", "precio": 500000, "foto": "img/xxl-230x140.webp"},
    {"id": "mesa-paraiso-6-sillas-paraiso", "categoria": "Comedores", "nombre": "Mesa Paraíso + 6 sillas Paraíso", "descripcion": "Mesa de madera maciza con patas negras y 6 sillas Paraíso.", "precio": 520000, "foto": "img/mesa-paraiso-6-sillas-paraiso.webp", "destacado": true},
    {"id": "rack-tv", "categoria": "Living y TV", "nombre": "Rack TV", "descripcion": "Rack para TV con detalle en madera.", "precio": 220000, "foto": "img/rack-tv.webp"},
    {"id": "placard-melamina-1m", "categoria": "Dormitorio", "nombre": "Placard de melamina 18 mm", "descripcion": "1 m de ancho, con puertas.", "precio": 320000, "foto": "img/placard-melamina-1m.webp"},
    {"id": "combo-paraiso", "categoria": "Combos", "nombre": "Combo Paraíso", "descripcion": "Sillón 3 cuerpos + camastro + mesa fija Paraíso + 6 sillas Paraíso.", "precio": 690000, "foto": "img/combo-paraiso.webp", "destacado": true},
    {"id": "promo-juego-living", "categoria": "Combos", "nombre": "Promo juego de living", "descripcion": "Sillón + mesa ratona + sillones rayados. Abonás al recibir.", "precio": 370000, "foto": "img/promo-juego-living.webp"},
    {"id": "mesa-paraiso-4-sillas-paraiso", "categoria": "Comedores", "nombre": "Mesa Paraíso con 4 sillas Paraíso", "descripcion": "Mesa Paraíso de madera con 4 sillas.", "precio": 450000, "foto": "img/mesa-paraiso-4-sillas-paraiso.webp"},
    {"id": "canelon-2-cuerpos", "categoria": "Sillones", "nombre": "Canelón 2 cuerpos", "descripcion": "Sillón de 2 cuerpos con puff, 150 x 140.", "precio": 260000, "foto": "img/canelon-2-cuerpos.webp"},
    {"id": "canelon-fuscia", "categoria": "Sillones", "nombre": "Canelón fucsia", "descripcion": "Sillón canelón en tela fucsia.", "precio": 290000, "foto": "img/canelon-fuscia.webp"},
    {"id": "canelon-180x140-puff", "categoria": "Sillones", "nombre": "Sillón canelón 1,80 x 1,40", "descripcion": "Con puff. Abonás al recibir, sin señas.", "precio": 260000, "foto": "img/canelon-180x140-puff.webp"},
    {"id": "sillon-luna", "categoria": "Sillones", "nombre": "Sillón Luna", "descripcion": "Diseño moderno y máximo confort.", "precio": 290000, "foto": "img/sillon-luna.webp"},
    {"id": "mesa-ratona-paraiso", "categoria": "Living y TV", "nombre": "Mesa ratona Paraíso", "descripcion": "Mesa ratona con tapa de madera y patas blancas.", "precio": 70000, "foto": "img/mesa-ratona-paraiso.webp"},
    {"id": "mesa-fija-6-sillas-reforzadas", "categoria": "Comedores", "nombre": "Mesa fija + 6 sillas reforzadas", "descripcion": "Mesa oscura con 6 sillas tapizadas reforzadas.", "precio": 272000, "foto": "img/mesa-fija-6-sillas-reforzadas.webp"},
    {"id": "combo-3-super-completo", "categoria": "Combos", "nombre": "Combo 3 súper completo", "descripcion": "Sillón + mesa ratona + 2 sillones individuales rayados.", "precio": 395000, "foto": "img/combo-3-super-completo.webp"},
    {"id": "malibu-180x140-gris", "categoria": "Sillones", "nombre": "Malibú 180 x 140 gris", "descripcion": "Sillón esquinero con camastro.", "precio": 380000, "foto": "img/malibu-180x140-gris.webp"},
    {"id": "canelon-3-cuerpos-camastro", "categoria": "Sillones", "nombre": "Sillón canelón 3 cuerpos + camastro", "descripcion": "Medida 180 x 135 cm.", "precio": 260000, "foto": "img/canelon-3-cuerpos-camastro.webp"},
    {"id": "sillon-valentina", "categoria": "Sillones", "nombre": "Sillón Valentina", "descripcion": "Esquinero Valentina con respaldo capitoné.", "precio": 550000, "foto": "img/sillon-valentina.webp"},
    {"id": "super-promocion-440", "categoria": "Combos", "nombre": "Súper promoción", "descripcion": "Sillón 3 cuerpos + camastro + mesa fija + 6 sillas reforzadas.", "precio": 440000, "foto": "img/super-promocion-440.webp", "destacado": true},
    {"id": "super-combo-570", "categoria": "Combos", "nombre": "Súper combo Malibú", "descripcion": "Sillón Malibú esquinero + mesa con sillas.", "precio": 570000, "foto": "img/super-combo-570.webp"},
    {"id": "super-promo-295", "categoria": "Combos", "nombre": "Súper promo", "descripcion": "Sillón 2 cuerpos 1,50 + silla matera + mesa ratona.", "precio": 295000, "foto": "img/super-promo-295.webp"},
    {"id": "italiano-patas-metal", "categoria": "Sillones", "nombre": "Italiano con patas de metal", "descripcion": "Sillón italiano con patas de metal.", "precio": 420000, "foto": "img/italiano-patas-metal.webp"},
    {"id": "malibu-180x140-negro", "categoria": "Sillones", "nombre": "Malibú 180 x 140 negro", "descripcion": "Sillón esquinero con camastro.", "precio": 370000, "foto": "img/malibu-180x140-negro.webp"},
    {"id": "malibu-210x140", "categoria": "Sillones", "nombre": "Sillón Malibú 2,10 x 140", "descripcion": "Sillón esquinero con camastro, 2,10 x 1,40.", "precio": 395000, "foto": "img/malibu-210x140.webp"},
    {"id": "sillas-todo-tipo", "categoria": "Sillas", "nombre": "Todo tipo de sillas", "descripcion": "Sillas de madera tapizadas, varios modelos.", "precio": 65000, "foto": "img/sillas-todo-tipo.webp"},
    {"id": "sillon-italiano-3-cuerpos", "categoria": "Sillones", "nombre": "Sillón italiano 3 cuerpos + camastro", "descripcion": "Abonás en tu domicilio.", "precio": 270000, "foto": "img/sillon-italiano-3-cuerpos.webp", "anterior": 285000, "etiqueta": "Oferta"},
    {"id": "malibu-150x140", "categoria": "Sillones", "nombre": "Malibú 150 x 140", "descripcion": "Sillón compacto con camastro.", "precio": 330000, "foto": "img/malibu-150x140.webp"},
    {"id": "juego-comedor-4-sillas", "categoria": "Comedores", "nombre": "Juego de comedor con 4 sillas", "descripcion": "Mesa fija + 4 sillas.", "precio": 250000, "foto": "img/juego-comedor-4-sillas.webp"},
    {"id": "mesa-de-luz-melamina", "categoria": "Dormitorio", "nombre": "Mesa de luz melamina 18 mm", "descripcion": "El par, con cajón amplio.", "precio": 160000, "foto": "img/mesa-de-luz-melamina.webp"},
    {"id": "mesa-fija-4-sillas", "categoria": "Comedores", "nombre": "Mesa fija blanca + sillas", "descripcion": "Mesa fija blanca con sillas.", "precio": 285000, "foto": "img/mesa-fija-4-sillas.webp"},
    {"id": "juego-super-completo", "categoria": "Combos", "nombre": "Juego súper completo", "descripcion": "Sillón + mesa ratona + 2 puffs + camastro.", "precio": 300000, "foto": "img/juego-super-completo.webp", "destacado": true},
    {"id": "sillas-capitone", "categoria": "Sillas", "nombre": "Sillas apoya brazo capitoné", "descripcion": "4 capitoné + 2 cabeceras.", "precio": 345000, "foto": "img/sillas-capitone.webp"},
    {"id": "somier-completo", "categoria": "Dormitorio", "nombre": "Somier completo", "descripcion": "Somier con colchón y respaldo capitoné.", "precio": 330000, "foto": "img/somier-completo.webp"},
    {"id": "combo-2-super-oferta", "categoria": "Combos", "nombre": "Combo 2 súper oferta", "descripcion": "Sillón 1,80 + camastro + mesa ratona y más.", "precio": 370000, "foto": "img/combo-2-super-oferta.webp"},
    {"id": "combo-super-completo-715", "categoria": "Combos", "nombre": "Combo súper completo", "descripcion": "Sofá + mesa + 6 sillas.", "precio": 715000, "foto": "img/combo-super-completo-715.webp"},
    {"id": "sillon-pana-4-metros", "categoria": "Sillones", "nombre": "Sillón en pana 4 metros", "descripcion": "Sillón modular en pana de 4 metros.", "precio": 799000, "foto": "img/sillon-pana-4-metros.webp"},
    {"id": "sillon-oasis", "categoria": "Sillones", "nombre": "Sillón Oasis 3 m x 150 x 150", "descripcion": "Con cama.", "precio": 720000, "foto": "img/sillon-oasis.webp"},
    {"id": "super-combo-650-rosa", "categoria": "Combos", "nombre": "Súper combo sillón + mesa Paraíso", "descripcion": "Sillón 2 cuerpos + camastro + 4 sillas Paraíso + mesa Paraíso.", "precio": 650000, "foto": "img/super-combo-650-rosa.webp"},
    {"id": "sillas-por-unidad", "categoria": "Sillas", "nombre": "Sillas tapizadas por unidad", "descripcion": "Estructura reforzada y asiento acolchado. Precio por silla.", "precio": 34000, "foto": "img/sillas-por-unidad.webp"},
    {"id": "combo-living-super-completo", "categoria": "Combos", "nombre": "Combo living súper completo", "descripcion": "Sillón 3 cuerpos + 2 sillones individuales + mesa ratona.", "precio": 370000, "foto": "img/combo-living-super-completo.webp"},
    {"id": "super-combo-500", "categoria": "Combos", "nombre": "Súper combo sillón + mesa + 6 sillas", "descripcion": "Sillón + mesa + 6 sillas rosas.", "precio": 500000, "foto": "img/super-combo-500.webp"},
    {"id": "esquinero-valencia", "categoria": "Sillones", "nombre": "Esquinero Valencia + camastro individual", "descripcion": "Súper oferta.", "precio": 220000, "foto": "img/esquinero-valencia.webp", "etiqueta": "Oferta"},
    {"id": "mesa-paraiso-4-sillas", "categoria": "Comedores", "nombre": "Mesa Paraíso 4 sillas", "descripcion": "Con 6 sillas: $ 315.000.", "precio": 275000, "foto": "img/mesa-paraiso-4-sillas.webp"},
    {"id": "mesa-paraiso-6-sillas", "categoria": "Comedores", "nombre": "Mesa Paraíso + 6 sillas", "descripcion": "Colores a elección.", "precio": 325000, "foto": "img/mesa-paraiso-6-sillas.webp"},
    {"id": "mesa-cuadrada-6-sillas", "categoria": "Comedores", "nombre": "Mesa cuadrada con 6 sillas", "descripcion": "Patas blancas.", "precio": 375000, "foto": "img/mesa-cuadrada-6-sillas.webp"},
    {"id": "sillon-en-l", "categoria": "Sillones", "nombre": "Sillón en L", "descripcion": "Esquinero en L.", "precio": 580000, "foto": "img/sillon-en-l.webp"},
    {"id": "combo-espacios-chicos", "categoria": "Combos", "nombre": "Combo para espacios chicos", "descripcion": "Mesa + 4 sillas + sillón de 2 cuerpos.", "precio": 440000, "foto": "img/combo-espacios-chicos.webp"},
    {"id": "combo-paraiso-8-sillas", "categoria": "Comedores", "nombre": "Combo Paraíso mesa con 8 sillas", "descripcion": "Mesa cuadrada Paraíso 140 x 140 con 8 sillas cabeceras.", "precio": 680000, "foto": "img/combo-paraiso-8-sillas.webp"},
    {"id": "rack-tv-black", "categoria": "Living y TV", "nombre": "Rack TV black", "descripcion": "¡Nuevo ingreso!", "precio": 260000, "foto": "img/rack-tv-black.webp", "etiqueta": "Nuevo"}
  ],

  resenas: [
    // { autor: "Nombre", texto: "…", estrellas: 5 }  // PENDIENTE CLIENTE
  ],

  seo: {
    titulo: "Mesas, sillas y sillones de fábrica | Alisson Muebles",
    descripcion: "Alisson Muebles: fábrica de mesas, sillas y sillones con venta directa. Armá tu pedido y mandalo por WhatsApp. Pagás al recibir, sin seña ni anticipo.",
  },
};
