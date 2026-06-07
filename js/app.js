const form = document.getElementById('formTreino')
const nomeExercicio = document.getElementById('nomeExercicio')
const categoria = document.getElementById('categoria')
const lista = document.getElementById('listaTreinos')

form.addEventListener('submit', function(evento) {
    evento.preventDefault()

    if(nomeExercicio.value.trim() == '') {
        alert('Digite o nome do exercicio')
        return
    }

    const card = document.createElement('article')
    card.classList.add('card')
    card.classList.add('treino-card')

    card.innerHTML = `
        <h3>${nomeExercicio.value}</h3>
        <p>Categoria: ${categoria.value}</p>
        <button class="btn btn-danger btn-sm remover">Remover</button>
    `

    lista.appendChild(card)
    nomeExercicio.value = ''
})

lista.addEventListener('click', function(evento) {
    if(evento.target.classList.contains('remover')) {
        evento.target.parentElement.remove()
    }
})
