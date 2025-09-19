
const searchInput = document.getElementById('search')

searchInput.addEventListener('input', (event) => {
  const value = formatString(event.target.value)
  
  const items = document.querySelectorAll('.items .item')
  const noResult = document.getElementById('no_result')

  let hasResult = false

  items.forEach(item => {
    if(formatString(item.textContent).indexOf(value) !== -1) {
      item.style.display = 'flex'
      hasResult = true
    }else {
      item.style.display = 'none'
    }
  })

  if(hasResult) {
    noResult.style.display = 'none'
  
  }else {
    noResult.style.display = 'block'
  }
})

//formatar o texto
function formatString (value) {
  return value.toLowerCase().trim().normalize('NFD').replace(/[\u300-\u036f]/g, '')
}