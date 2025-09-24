// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
 { text: "Buscando en las estrellas encontré", time: 12 },
  { text: "Unos ojos tan", time: 13 },
  { text: "Brillantes como nada que conozcas más allá que el sol", time: 17 },
  { text: "Porque eres tan bella", time: 23 },
  { text: "Más que el cielo y las estrellas", time: 25 },
  { text: "Tú eres lo que faltaba y siempre quise que estuviera", time: 28 },
  { text: "Tú eres la única que me pone a bailar, que me pone a sudar", time: 35 },
  { text: "La única que me pone la cabeza andar, el corazón a palpitar", time: 41 },
  { text: "De una manera agradable", time: 47 },
  { text: "Por tu sonrisa insospechable", time: 50 },
  { text: "Quisiera arrancarte la piel", time: 53 },
  { text: "Como un trozo de papel", time: 55 },
  { text: "Quisiera besarte otra vez", time: 57.2 },
  { text: "Desde la cabeza hasta los pies", time: 61 },
  { text: "Quiero Amanecer contigo", time: 65 },
  { text: "Ser tu almohada y ser tu abrigo", time: 69 },
  { text: "y siempre que quieras", time: 72 },
  { text: "a la hora que lo quieras", time: 75 },
  { text: "Voy a estar contigo ahi", time: 79 },
  { text: "Escondidos hasta el fin, juntos", time: 83 },
  { text: "Donde nadie pueda ir", time: 86 },//ver repeticiones de letra

  { text: "Eres la única que me pone a bailar, que me pone a sudar", time: 105 },// adicionar 2 al tiempo
  { text: "La única que me pone la cabeza a andar, el corazón a palpitar", time: 109 },
  { text: "De una manera agradable", time: 113 }, 
  { text: "Por tu sonrisa insospechable", time: 117 },
  { text: "Quisiera arrancarte la piel", time: 119 },
  { text: "Como un trozo de papel", time: 125 },
  { text: "Quisiera besarte otra vez", time: 129 },
  { text: "Desde la cabeza hasta los pies", time: 133 },
  { text: "Quiero amanecer contigo", time: 135 },
  { text: "Ser tu almohada y ser tu abrigo", time: 137 },
  { text: "Y siempre que quieras", time: 139 },
  { text: "A la hora que lo quieras", time: 143 },
  { text: "Voy a estar contigo ahí", time: 147 },
  { text: "Escondidos hasta el fin, juntos", time: 150 },
  { text: "Donde nadie...", time: 153 },
  { text: "Donde nadie pueda ir", time: 157 },
  
];

// Animar las letras
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 6
  );

  if (currentLine) {
    // Calcula la opacidad basada en el tiempo en la línea actual
    var fadeInDuration = 0.1; // Duración del efecto de aparición en segundos
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

    // Aplica el efecto de aparición
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    // Restablece la opacidad y el contenido si no hay una línea actual
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 1000);

//funcion titulo
// Función para ocultar el título después de 216 segundos
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation =
    "fadeOut 3s ease-in-out forwards"; /* Duración y función de temporización de la desaparición */
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000); // Espera 3 segundos antes de ocultar completamente
}

// Llama a la función después de 216 segundos (216,000 milisegundos)
setTimeout(ocultarTitulo, 216000);