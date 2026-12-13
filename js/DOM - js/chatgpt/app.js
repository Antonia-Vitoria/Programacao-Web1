let tarefa = document.getElementById('tarefa') // O usuario vai escrever
let botao = document.getElementById('botao') // o botão  adicionar
let lista = document.getElementById('lista') // representa o espaço onde as tarefas vão aparecer

//botao.addEventListener('click', adicionar)

function adicionar() {
    let texto = tarefa.value /* Criou a variavel texto, ele vai guardar oq o usuario escrevou ai dentro
    imagina que tem varias pessoas em uma roda e uma delas tem uma bola na mao, e temq passar de mao em mao, e +- oq esta acontecendo aqui o usuario vai escrever em tarefa mas o tarefa tem q ter espaço para as outras tarefas q o usuario escrever na listaentao esse tarefa.value, o value esta jogando oq o usuario escreveu em texto */

    let item = document.createElement('li') /*Aqui estamos criando a tag <li></li> para a lista nao-ordenada ou ordenada e esse <li></li> vai mostrar oq o usuario escreveu. E so lembrar q esse item e uma caixa vazia q vai ser preenchida com oq o usuari escrever*/

    item.textContent = texto /*Aqui esta colocando o texto que o usuario escrever dentro da <li></li> */

    lista.appendChild(item) /*Serve  para colocar um elemento dentro de outro essa lista e a nossa <ol></ol> e estamos falando pra colocar o nosso item dentro dela*/

    tarefa.value = '' //essa linha aq serve para deixar em branco pq q escrever algo na lista

    let excluir = document.createElement('button') //criando o botao excluir
    excluir.textContent = 'Excluir' //Estamos colocando a palavra "Excluir" dentro do botão

    excluir.addEventListener('click', function () {
        item.remove() // aqui esta falando assim: "Qaundo alguem clicar no Excluir remova a palavra"
    })



    item.appendChild(excluir) //Botao Excluir dentro da <li></li>

    // O appendChild() serve para colocar um elemento dentro de outro.
    // Vamos lembrar:
    // lista representa o <ol> do HTML.
    // item representa o <li> que criamos.

}

