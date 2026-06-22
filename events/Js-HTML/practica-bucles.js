// crear una funcion imprimirEntre(menorNumero, mayorNumero)
// que imprima cada numero desde el menor hasta el mayor


// este programa con bucle FOR
function imprimirEntre(menor, mayor) {
    for(let i = menor; i <= mayor; i++ ) {
        console.log("ejemplo con bucle FOR: ",i)
    }
    
}

imprimirEntre(6,9)

// este programa con bucle WHILE
function imprimir_entre(menorNumero, mayorNumero) {
    let contador = menorNumero
    while(contador <= mayorNumero){
        console.log("ejemplo con bucle WHILE: ",contador)
        contador++
    }
}

imprimir_entre(3,6)