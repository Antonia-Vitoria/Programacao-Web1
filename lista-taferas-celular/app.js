let tarefaUsuario = document.getElementById('tarefaUsuario')
let botaoAdi = document.getElementById('botaoAdi')
let lista = document.getElementById('lista')
let msg = document.getElementById('msg')

botaoAdi.addEventListener('click', adicionar)

function adicionar(){
    
    if(tarefaUsuario.value == ''){
        msg.textContent = 'Escreva alguma coisa!'
        return
    }
    msg.textContent = ''
    
    
    let item = document.createElement('li')
    
    
    let texto = tarefaUsuario.value
    item.textContent = texto
    
    tarefaUsuario.value = ''
    
    let excluir = document.createElement('button')
    excluir.textContent = 'Excluir'
    
    excluir.addEventListener('click', function(){
        item.remove()
    })
    
    item.appendChild(excluir)
    
    lista.appendChild(item)
    
    
}