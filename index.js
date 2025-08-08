
import * as funciones from './operaciones.js'

let opc = parseInt(prompt(`Ingrese numero de operacion: \n
        1- Suma 
        2- Resta 
        3- Multiplicación 
        4- División 
    `))
while(!opc || opc < 1 || opc > 4 ){
    opc = parseInt(prompt(`Eliga una opción válida entre 1 y 4. \n
        
        Ingrese numero de operacion: \n
        1- Suma 
        2- Resta 
        3- Multiplicación 
        4- División 
    `))
}

// --- Pedir N números ---
const numeros = [];
let cantidad = parseInt(prompt("¿Cuántos números desea ingresar?"));

while (!cantidad || cantidad < 1) {
    cantidad = parseInt(prompt("ingrese una cantidad válida de números:"));
}

for (let i = 0; i < cantidad; i++) {
    let num = parseFloat(prompt(`Ingrese el número #${i + 1}:`));
    while (isNaN(num)) {
        num = parseFloat(prompt(`ingrese un número válido para el #${i + 1}:`));
    }
    numeros.push(num);
}
//  Llamar a la función del menú de la calculadora 

funciones.menuCalculadora(opc, numeros);



