const songName = document.getElementById("song-name");
const bandName = document.getElementById('band-name');
const song = document.getElementById('audio')
const cover = document.getElementById('cover')
const play = document.getElementById('play')
const pause = document.getElementById('pause')
const next = document.getElementById('next');
const previous = document.getElementById('previou')
const currentProgress = document.getElementById('current-progress')
const progressContainer = document.getElementById('progress-container')
const shuffleButton = document.getElementById('shuffle')

const HighwayToHell = {
    music : 'Highway to Hell',
    artist: 'AC/DC',
    mp3:'musicas/ac-dc.mp3',
    file: 'imagens/Highwaytohell.jpg'
}

const IWasMade = {
    music:'I Was Made For lovin You',
    artist:'Kiss',
    mp3:'musicas/Kiss - I Was Made For Lovin  You.mp3',
    file:'imagens/KissDestroyer.jpg'
  };

const theTrooper = {
    music:'The Trooper',
    artist:'Iron Maiden',
    mp3:'musicas/Iron Maiden - The Trooper (Official Video) [X4bgXH3sJ2Q].mp3',
    file:'imagens/iron-maiden-sanctuary-single-cover.jpg'
  }

let isPlaying = false;
let isShuffled = false;

const originalPlaylist = [HighwayToHell, IWasMade, theTrooper]
let sortePlayList = [...originalPlaylist]
let index = 0;

function playSong() {
  play.querySelector('.bi').classList.remove('bi-play-circle')
  play.querySelector('.bi').classList.add('bi-pause-circle')
  song.play();
  isPlaying = true;
}

function pauseSong() {
  play.querySelector('.bi').classList.add('bi-play-circle')
  play.querySelector('.bi').classList.remove('bi-pause-circle')
  song.pause();
  isPlaying = false;
}

function playPauseDecider() {
  if(isPlaying === true) {
    pauseSong()
  }else{
    playSong();
  }
}

function initializeSong () {
  cover.src = sortePlayList[index].file;
  song.src = sortePlayList[index].mp3;
  songName.innerText = sortePlayList[index].music;
  bandName.innerText = sortePlayList[index].artist;
}

function previousSong() {
  if(index === 0) {
  index = sortePlayList.length - 1
  }else {
    index -= 1;
  }
  initializeSong();
  playSong();
}

function nextSong() {
  if(index === sortePlayList.length - 1) {
  index = 0
  }else {
    index += 1;
  }
  initializeSong();
  playSong();
}

function upDateProgressBar() {
  song.currentTime
  song.duration
  const barWidth = (song.currentTime / song.duration)*100;
  currentProgress.style.setProperty('--progress', `${barWidth}%`)
}

function jumpTo(event) {
  const width = progressContainer.clientWidth;
  const clickPosition = event.offsetX
  const jumpToTime = (clickPosition / width) * song.duration;
  song.currentTime = jumpToTime;
}

function shuffleArray(preShuffleArray) {
  const size = preShuffleArray.length;
  let currentIndex = size - 1 ;
  while(currentIndex > 0) {
   let randomIndex = Math.floor(Math.random()*size)
   let aux = preShuffleArray[currentIndex];
   preShuffleArray[currentIndex] = preShuffleArray[randomIndex]
   preShuffleArray[randomIndex] = aux;
   currentIndex -= 1;
  }
}

function shuffleButtonClicked() {
  if(isShuffled === false) {
    isShuffled = true;
    shuffleArray(sortePlayList);
    shuffleButton.classList.add('button-active')
  }else{
    isShuffled = false;
    sortePlayList = [...originalPlaylist]
    shuffleButton.classList.remove('button-active')
  }
}

initializeSong();

play.addEventListener('click', playPauseDecider)
previous.addEventListener('click', previousSong)
next.addEventListener('click', nextSong)
song.addEventListener('timeupdate', upDateProgressBar)
progressContainer.addEventListener('click', jumpTo)
shuffleButton.addEventListener('click', shuffleButtonClicked);
