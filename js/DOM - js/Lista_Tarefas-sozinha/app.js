let tarefaUsuario = document.getElementById('tarefaUsuario')
let lista = document.getElementById('lista')

function adicionar() {
    let texto = tarefaUsuario.value
    let item = document.createElement('li')
    item.className = 'item'

    item.textContent = texto

    let excluir = document.createElement('button')
    excluir.textContent = 'Excluir'
    excluir.id = 'excluir'

    excluir.addEventListener('click', function () {
        item.remove()
    })

    excluir.addEventListener('mouseenter', function () {
        excluir.style.background = 'red'
    })

    excluir.addEventListener('mouseout', function () {
        excluir.style.background = 'white'
    })

    tarefaUsuario.value = ''

    lista.appendChild(item)

    item.appendChild(excluir)

}

let a = document.querySelector('button')

function entrar() {
    a.style.background = 'red'
}

function sair() {
    a.style.background = 'white'
}

tarefaUsuario.addEventListener('keydown', function(event){
    if(event.key === 'Enter') {
        adicionar()
    }
})