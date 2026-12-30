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
    "Quise prepararte este pequeño rincón en internet solo para ti, para recordarte lo muchísimo que te quiero y lo feliz que me hace compartir cada día contigo.",
    "Gracias por tus sonrisas, por tu ternura, por escucharme siempre y por hacer que hasta los momentos más simples se vuelvan mis recuerdos favoritos.",
    "Espero que cuando escanees este código vuelvas a sonreír igual de bonito que siempre. Esta es solo una notita más para que nunca olvides cuánto significas para mí."
  ],

  // Frase destacada al final de la carta
  mensajeFinal: "Te quiero hoy, mañana y en todas las notas que nos faltan.",

  // Botón interactivo con mensajitos sorpresa
  textoBotonSorpresa: "Toca para un detallito extra",
  mensajesExtra: [
    "Vales un abrazo gigante (canjeable cuando nos veamos).",
    "Me encanta tu risa más que cualquier canción.",
    "Gracias por ser tú, exactamente como eres.",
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
