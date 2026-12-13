let p1 = window.document.getElementsByTagName('p')[0] // Nom meu codigo tem dos paragrafos para querer falar so um use [] e coloque o numero
//window.document.write('Esta escrito assim: ' + p1.innerHTML) //Estou chamando o paragrafo

//p1.style.color = 'blue' // mudando a cor do paragrafo que chamei

let corpo = window.document.body // chamando e criando a variavel corpo e chamando o body inteiro
//corpo.style.background = 'pink' // Mudandp a cor de fundo do body (navegador todo)

// getElementsByTagName()
// getElementsById()
// getElementsByName()
// getElementsByClassName()

//querySelector() estudar mais tarde (primeiro o basico)
//querySelectorAll() estudar mais tarde (primeiro o basico)

//let div = window.document.getElementById('msg') // eu criei um id na div la no index, e criei uma variavel (var) chamada div no js aqui eu estou apontando qual div eu quero chamar (msg)
//div.style.background = 'blue' // estou mudando a cor chamando a div (variavel) q esta chamando a div do html

//div.innerText = 'Estou aguardando...' // eu mudei oq ta escrito na msg (Clique aqui) SIMPLIFICADO
//window.document.getElementById('msg').innerText = 'Estou aguardando' // eu mudei da mesma maneira só que deixando mais ESPECIFICO

//window.document.getElementById('msg').innerText = 'OLA MUNDO' // Aqui eu fiz a mesma coisa so que a diferença q que aqui eu "escondi" a msg de verdade, é como de esse "OLA MUNDO"estivesse na frente

// innerText: Ele mostra e manipula só o texto
// innerHTML: Manipula o texto e as tags em HTML, no paragrafo dois em uma tag strong que deixa em negrito na pagina no navegador, o innerText iria "passar direto" sem deixar o "DOM" em negrito, mas o innerHTML mostra em negrito tbm
//Para entender mais chame a tag p em innerText e em innerHTML

let div = window.document.querySelector('div#msg')
div.style.background = 'black'