let tarefa = document.getElementById('tarefa')
let botao = document.getElementById('botao')
let lista = document.getElementById('lista')

botao.addEventListener('click', adicionar)

function adicionar() {
    let texto = tarefa.value

    let item = document.createElement('li')

    item.textContent = texto

    lista.appendChild(item)

    tarefa.value = ''
    
    let excluir = document.createElement('button')
    excluir.textContent = 'Excluir'

    excluir.addEventListener('click', function () {
        item.remove()
    })

    item.appendChild(excluir)

    lista.appendChild(item)
}

