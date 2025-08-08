export const suma = (numeros) => {
    let total = 0;
    for (let i = 0; i < numeros.length; i++) {
        total += numeros[i];
    }
    alert(`El resultado es: ${total}`);
}

export const resta = (numeros) => {
    let total = numeros[0];
    for (let i = 1; i < numeros.length; i++) {
        total -= numeros[i];
    }
    alert(`El resultado es: ${total}`);
}

export const multiplicacion = (numeros) => {
    let total = 1;
    for (let i = 0; i < numeros.length; i++) {
        total *= numeros[i];
    }
    alert(`El resultado es: ${total}`);
}

export const division = (numeros) => {
    let total = numeros[0];
    for (let i = 1; i < numeros.length; i++) {
        if (numeros[i] === 0) {
            alert("No se puede dividir por cero.");
            return;
        }
        total /= numeros[i];
    }
    alert(`El resultado es: ${total}`);
}

export function menuCalculadora(opc, numeros) {
    switch (opc) {
        case 1:
            suma(numeros);
            break;
        case 2:
            resta(numeros);
            break;
        case 3:
            multiplicacion(numeros);
            break;
        case 4:
            division(numeros);
            break;
        default:
            alert("Opción no válida. Por favor, elija una opción entre 1 y 4.");
            break;
    }
}
