let paraFuncao = document.getElementById('area')
paraFuncao.addEventListener('click', clicar)
paraFuncao.addEventListener('mouseenter', entrar)
paraFuncao.addEventListener('mouseout', sair)

function clicar(){
    //document.getElementById('area').innerText = 'Ola' // Assim eu so estou escondenda a palavra "interaja..."
    //let clico = document.getElementById('area')
    paraFuncao.innerText = 'Clicou!' // Aqui sim eu estou mudando a palavra
    paraFuncao.style.background = 'red'
}

function entrar(){
    //let entrei = document.getElementById('area')
    paraFuncao.innerText = 'Entrou!'
    
}

function sair(){
    //let sai = document.getElementById('area')
    paraFuncao.innerText = 'Saiu!'
    paraFuncao.style.background = 'blue'
}

