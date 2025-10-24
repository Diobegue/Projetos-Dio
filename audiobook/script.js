const botaoPlayPause = document.getElementById("play-pause");
const botaoBack = document.getElementById("back");
const botaoNext = document.getElementById("next");
const audio = document.getElementById("audio-capitulo");
const capitulo = document.getElementById("capitulo");
const numerosDeFaixa = 10;

let taTocando = false;
let faixaAtual = 1;
// console.log(audio);
function tocarFaixa() {
  console.log("deu play");
  taTocando = true;
  audio.play();

  botaoPlayPause.classList.add("tocando");
}

function pausarFaixa() {
  console.log("deu pause");
  taTocando = false;
  audio.pause();
  botaoPlayPause.classList.remove("tocando");
}

function tocarOuPausar() {
  if (taTocando === true) {
    pausarFaixa();
  } else {
    tocarFaixa();
  }
}

function nextAudio() {
  pausarFaixa();
  if (faixaAtual < numerosDeFaixa) {
    faixaAtual = faixaAtual + 1;
  } else {
    faixaAtual = 1;
  }

  audio.src = "audios/" + faixaAtual + ".mp3";
  capitulo.innerText = "Capítulo" + " " + faixaAtual;
}

function backAudio() {
  pausarFaixa();
  if (faixaAtual === 1) {
    faixaAtual = numerosDeFaixa;
  } else {
    faixaAtual = faixaAtual - 1;
  }

  audio.src = "audios/" + faixaAtual + ".mp3";
  capitulo.innerText = "Capítulo" + " " + faixaAtual;
}

botaoPlayPause.addEventListener("click", tocarOuPausar);
botaoNext.addEventListener("click", nextAudio);
botaoBack.addEventListener("click", backAudio);
