/*Aqui começa transição slide*/
let contador = 1
document.querySelector("#bola1").checked = true
setInterval(function (){
    proxima();
}, 4000)

function proxima(){
    contador = contador + 1

    if(contador>3){
        contador=1
    }
    document.querySelector("#bola" + contador).checked=true
}
/*Aqui termina transição slide*/
