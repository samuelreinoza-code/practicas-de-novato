//definir una funcion que tome un nuemro e imprima cada numero del 0 al max (no incliodo)
//que tambien muestre si es divisible entre 3 o 5, pero no por ambos 

function fizzBuzz(maxNumber) {
    for(let i = 0; i < maxNumber; i++) {
        if(i % 3 == 0) {
            console.log("numero divisible entre 3: ", i)
        }
        else if(i % 5 == 0) {
            console.log("numero divisible entre 5: ", i)
        }
    }
    
}
fizzBuzz()

//resuelto taambien con WHILE
function fizzBuzz_1(maxNumber) {
    let contador = 0
    while(contador < maxNumber){
        if(contador % 3 == 0) {
            console.log("MOD/3: ", contador)
        }
        else if(contador % 5 == 0) {
            console.log("MOD/5: ", contador)
        }
        contador++
    }
}
fizzBuzz_1(7)