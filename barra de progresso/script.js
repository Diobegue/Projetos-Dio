

window.addEventListener('scroll', () => {
  const scroll = window.scrollY
  const alturaDocumento = document.documentElement.scrollHeight
  const alturaTela = window.innerHeight
  const alturaScrolavel = alturaDocumento - alturaTela

  const percentualScroll = (scroll / alturaScrolavel) * 100
  const elementoProgresso = document.querySelector('#progressBar')

  elementoProgresso.style.width = percentualScroll +'%'

  console.log(percentualScroll)
})