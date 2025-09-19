
const videos = document.querySelectorAll('video')
const container = document.querySelector('.videos-container')


function initVideo() {
  const alturaTela = window.innerHeight
  const videoAtual = Math.round(container.scrollTop / alturaTela);

  videos.forEach((video, index) => {
    if(index === videoAtual){
      video.play()
    }else {
      video.pause()
      video.currentTime = 0
    }
  })
}

videos.forEach(video => {
  video.addEventListener('click', function() {
    if (video.paused) {
      video.play();
    } else {
      video.pause();
    }
  });
});


//adiciona evento de scroll para atualizar o video ativo
container.addEventListener('scroll', initVideo)


initVideo();