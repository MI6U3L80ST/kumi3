// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
  { text: "Intenté con todas mis fuerzas no dejarte ir", time: 6 },
{ text: "No me gusta la vista", time: 11 },
{ text: "Desde la mitad hacia abajo", time: 14 },
{ text: "Solo prométeme que no será lento", time: 19 },
{ text: "¿Sentiré el impacto contra el suelo?", time: 25 },
{ text: "Intenté ser algo que nunca sería", time: 33 },
{ text: "¿Por qué desperdiciar otra hora preciosa?", time: 40 },
{ text: "¿Por qué desperdiciar otra gota preciosa?", time: 43 },
{ text: "Prefiero dejar al menos un legado", time: 47 },
{ text: "Familiar, un pensamiento tan familiar", time: 53 },
{ text: "Déjame cerrar los ojos con dignidad", time: 59 },
{ text: "Terminemos todo, el mundo no tardará en seguirnos", time: 66 },
{ text: "Entonces, ¿cuál es el punto de quedarse?", time: 75 },
{ text: "Todo se va a encender en llamas, lo sé", time: 78 },
{ text: "Sí, lo sé", time: 84 },
{ text: "Oh-oh-oh", time: 88 },
{ text: "Hey-hey", time: 100 },
{ text: "Oh-oh", time: 106 },
{ text: "(Hey)", time: 112 },
{ text: "Solo mantén mi corazón latiendo cerca de ti", time: 114 },
{ text: "Recuerda cómo siempre late por ti", time: 119 },
{ text: "Caigo a la velocidad de la luz", time: 125 },
{ text: "Miro tu rostro que se encoge, no llores", time: 131 },
{ text: "Sabes que mi corazón te pertenece", time: 137 },
{ text: "Una última vez, di que tú también me quieres", time: 142 },
{ text: "Las únicas palabras que me dieron vida", time: 148 },
{ text: "Ahora te veré al otro lado", time: 154 },
{ text: "Oh-oh, oh-oh, oh-oh", time: 160 },
{ text: "Oh-oh, oh-oh, oh-oh", time: 165 },
{ text: "Oh-oh, oh-oh, oh-oh", time: 170 },
{ text: "Oh-oh, oh-oh, oh-oh", time: 176 },
{ text: "Oh, mamá, rezaré", time: 186 },
{ text: "Estoy huyendo", time: 193 },
{ text: "Oh-oh", time: 196 },
{ text: "Hey-hey (oh, no)", time: 199 },
{ text: "Oh-oh", time: 203 },
{ text: "Hey-hey", time: 206 },
{ text: "¿Es una amenaza y no una promesa?", time: 209 },
{ text: "Si estás buscando rabia", time: 212 },
{ text: "Si estás buscando furia", time: 219 },
{ text: "Silencio por días", time: 225 },
{ text: "Cariño, huyendo", time: 232 },
{ text: "Ay-yeah", time: 236 },
{ text: "¿Es una amenaza y no una promesa?", time: 239 },
{ text: "¿Es una amenaza y no una promesa?", time: 243 },
{ text: "Sí, sí", time: 247 },
{ text: "Ah-ha (oh)", time: 250 },
{ text: "Ah-ha (oh)", time: 253 },
{ text: "Ah-ha", time: 257 },
{ text: "Ah-ha", time: 261 },
{ text: "Mamá, rezaré", time: 263 },
{ text: "Mamá, rezaré", time: 267 },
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