//crear una funcion esImpar que toma un numero como argumento y verifique; si es impar muestra TRUE
//sino es impar regresa FALSE
// creea dos versiones; una con condicionales, y una sin condicionales

function esImpar(number) {
    if (number % 2 >= 1){
        return true; // verdadero que el numero ingresado es impar
    }
    else {
        return false; // falso que el numero ingresado es impar
    }
}

console.log(esImpar(11))

function esImpar2(number) {
   return (number % 2 >= 1)// cumple la misma funcion pero sin condicionales
}
// console.log(esImpar2(3))

//---------------------------------------------------------------
