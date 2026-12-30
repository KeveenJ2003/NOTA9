// ============================================================
//  PERSONALIZA TU CARTA AQUÍ (solo edita los textos entre " ")
// ============================================================

window.CARTA_CONFIG = {
  // Tema de colores: "rosa" | "lavanda" | "durazno"
  tema: "rosa",

  // Texto pequeño en la parte superior
  etiqueta: "Nota #9",

  // Título y subtítulo que aparecen antes de abrir el sobre
  tituloInicio: "Je! Siiii.. aquí está la última notita",
  subtituloInicio: "Toca el sobre para abrirlo",

  // Datos del sobre y la carta
  destinatario: "Para: Mi Churonita Hermosa",
  remitente: "Con todo mi cariño, Tu morenito",
  fecha: "Diciembre 2026",

  // Saludo dentro de la carta
  saludo: "Hola, mi niña",

  // Párrafos del mensaje (puedes agregar o quitar líneas)
  parrafos: [
    " Si amor cómo te lo imaginas, la última notita no se encontraba en la cajita (y antes que empieces a leer activa la canción en la esquina), pero la tenía yo para cuando hubieras reunido todas las notas anteriores. Y es que quería decirte que eres una mujer muy preciada para mí y nunca me cansaré de agradecerte por tantos momentos e historias de felicidad.","Eres el motivo y mi motor para sentir que todo puede ir mejor, eres aquella persona en la que me siento refugiado, comprendido y amado, eres una mujer hermosa en lo físico e intelectual y también eres lo que todo hombre quisiera en su vida.","Espero que te gusten cada uno de los pequeños detalles porque no son más que unos pequeños destellos de todo el brillo que irradia mi amor por ti, y que nunca, nunca saldrás de mi corazón ❤️."
  ],

  // Frase destacada al final de la carta
  mensajeFinal: "Te amo hoy, mañana y en todas las notas que nos faltan.",

  // Botón interactivo con mensajitos sorpresa
  textoBotonSorpresa: "Toca para unos pequeños mensajes de amor",
  mensajesExtra: [
    "Eres mi luz en medio de la oscuridad.",
    "Tu rizos me enloquecen en cada vuelta que dan.",
    "Gracias por ser tú, y solamente tú.",
    "Un besito virtual guardado solo para ti.",
    "Prometo seguir coleccionando momentos bonitos contigo."
  ],

  // Botón para repetir la animación
  textoBotonCerrar: "Cerrar y volver a abrir",

  // Música de fondo (coloca tu MP3 en esta misma carpeta con el nombre de abajo)
  musica: {
    habilitada: true,
    archivo: "./cancion.mp3", // cambia el nombre si tu MP3 se llama distinto
    titulo: "Nuestra canción",
    volumen: 0.65,            // de 0.0 (silencio) a 1.0 (máximo)
    repetir: true             // vuelve a sonar cuando termina
  }
};
