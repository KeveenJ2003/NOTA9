// ============================================================
//  PERSONALIZA TU CARTA AQUÍ (solo edita los textos entre " ")
// ============================================================

window.CARTA_CONFIG = {
  // Tema de colores: "rosa" | "lavanda" | "durazno"
  tema: "lavanda",

  // Texto pequeño en la parte superior
  etiqueta: "Sii.. aquí está la notita 9",

  // Título y subtítulo que aparecen antes de abrir el sobre
  tituloInicio: "No te olvides de activar nuestra canción en la esquina",
  subtituloInicio: "Toca el sobre para abrirlo",

  // Datos del sobre y la carta
  destinatario: "Para: Mi Churonita Hermosa",
  remitente: "Con todo mi cariño, Tu morenito",
  fecha: "Diciembre 2026",

  // Saludo dentro de la carta
  saludo: "Hola, mi niña",

  // Párrafos del mensaje (puedes agregar o quitar líneas)
  parrafos: [
    "Este pequeño rinconsito en Internet es solamente tuyo, y lo hice con todo el amor y cariño que siento por ti para recordarte lo inmensamente feliz que me haces sentir con el simple hecho de tu existencia en mi vida.",
    "Desde el 2017, tu has sido guía e inspiración en mi vida, con tus amables tratos, detalles dulces como tus besos, el regalo de apreciar tan increíble y natural belleza, son regalos que me das día a día, y con estos pequeños detalles lo único que quiero es tratar de ser un poco recíprocco contigo con toda esa felicidad que me brindas incluso en aquellos momentos que parecen tan simples.",
    "Gracias por permitirme permanecer a tu lado como tu novio por tan largos 9 años, es algo que hemos contruido ambos, y espero que Dios y tú me permitas pasar mucho tiempo más a tu lado porque sé que vendrán más días en los que podremos brillar juntos como aquella pareja de enamorados que somos."

  ],

  // Frase destacada al final de la carta
  mensajeFinal: "Te amo hoy, mañana y todos los días y experiencias que nos faltan vivir.",

  // Botón interactivo con mensajitos sorpresa
  textoBotonSorpresa: "Frases que te alegrarán el corazón",
  mensajesExtra: [
    "Tu risa es el sonido favorito para mi vida, mi mente y mi alma.",
    "Tu cabello rizado cautiva y roba miradas por donde sea que pases.",
    "Gracias por ser simplemente tú, sin cambiarte nada, ya eres el amor de mi vida.",
    "Los problemas son minúsculos cuando te enfrentas a ellos con todo tu potencial.",
    "Eres fuerte, valiente e inteligente, nunca lo olvides todo lo que vales smi amor."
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
