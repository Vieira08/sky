let tempo = 3600; // 1 hora

function atualizarContador() {
  let horas = Math.floor(tempo / 3600);
  let minutos = Math.floor((tempo % 3600) / 60);
  let segundos = tempo % 60;

  let contador = document.getElementById("contador");

  if (contador) {
    contador.innerHTML =
      String(horas).padStart(2, '0') + ":" +
      String(minutos).padStart(2, '0') + ":" +
      String(segundos).padStart(2, '0');
  }

  if (tempo > 0) {
    tempo--;
  }
}

// roda a cada 1 segundo
setInterval(atualizarContador, 1000);