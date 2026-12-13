function somar(){
    let tn1 = document.getElementById('txtn1')
    let tn2 = document.getElementById('txtn2')

    let n1 = Number(tn1.value)
    let n2 = Number(tn2.value)
    let res = document.getElementById('res')
    let s = n1 + n2
    res.innerHTML = `${n1} + ${n2} = <strong>${s}</strong>`
}

let a = document.querySelector('input[name="button')
function entrar(){
    
    a.style.background = 'red'
}

function sair(){
   // let b = document.querySelector('input[name="button')
    //b.style.background = 'white'
    a.style.background = 'white'
}
