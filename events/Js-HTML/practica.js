//tipos de datos JS

console.log(3 + 4);
console.log((3 * 4) / 2);
console.log((15 / 3) + 35)
console.log(5 > 1);
console.log(1 > 5);
console.log(!(5 && 10 <= 1));
console.log(true||false );
console.log(!false)


console.log("--------------------------------------VARIABLES---------------------------------------------------")
// declaracion de variables
let nombreUsuario = ("sofia");
let apellido = ("zambrano")
let edad = (24)
console.log("hola!", nombreUsuario, apellido, "podemos ver que tienes ", edad, "años");


let cantidad; //se puede crear una variable sin dato ni caracteristica.
console.log(cantidad)
cantidad = 5 // asi se le puede agregar valores a una variable que anteriormente estaba vacia.
console.log(cantidad + 10)


nombreUsuario = "roberto" // tambien podemos cambiar el valor de una variable que ya tenia otro valor (sobre escribir en el contenido de una variable )
console.log("hola!", nombreUsuario)

let b = 0;
b ++; // aqui lo que hace es acumular +1 a la variable b
console.log(b)

// metodo .length
console.log(nombreUsuario.length) //este metodo muestra la longitud de una cadena de texto
console.log(nombreUsuario[2]) // haciendo esto se puede acceder y ver en pantalla un caracter de una cadena de texto. en este caso mostrara (b)

//metodo .indexOf, sirve para saber el indice de algo
console.log(nombreUsuario.indexOf("t")) //aqui puedes ver que me indica que el indice de la letra "t" es la posicion 5
 

console.log("--------------------------FUNCIONES---------------------------------------")
// una funcion se define con la palabra clave "function", --> posteriotmente de le agrega un nombre, --> 
//y sus parametros (1,2)


// let numero1 = 30;
// let numero2 = 10;
// let resultado = (numero1 + numero2) / 2;
// // promedio son funcion
// console.log (resultado)

function multiplicacion (numero1, numero2) {

    return (numero1 + numero2) / 2
    
}

console.log("promedio = " , multiplicacion(3,10)) // aca sigue funcioinando la funcion, pero solo valida los 2 argumentos.

function saludar(nombre, apellido) {
    return ("hola! "  + nombre + " " +  apellido)
    //esta funcion cuando la llamo saluda a lo que sea ingresado
}
console.log(saludar("samuel", "reinoza"))



function sumarCinco(number) {
    return(number) + 5;
    // esta funcion lo que hce es sumarle 5 cualquier numero que sea ingresado
}
console.log(sumarCinco(10)) // muestra 15


function esCinco(numero) {
    if (numero == 5) {
        return true, "es cinco";
        // muestra si un numero es 5
    }

    else {
        return false, "no es cinco";
    };
}
console.log(esCinco(5))
