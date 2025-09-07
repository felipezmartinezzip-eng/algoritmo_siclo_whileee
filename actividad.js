// 1. Algoritmo para imprimir números del 1 al 10 siclo 
while (true) {
    let numero = 1;
    while (numero <= 10) {
        console.log(numero);
        numero++;
    }
    break;
}


//2. Algoritmo para sumar los primeros 10 números 
while (numero <= 10) {
    let suma = 0;
    suma += numero;
    numero++;
}
console.log(suma);


//3. Algoritmo para generar la tabla de un numero dado por argumento en una función 
function tablaDeMultiplicar(numero) {
    let i = 1;
    while (i <= 10) {
        console.log(`${numero} x ${i} = ${numero * i}`);
        i++;
    }
}
tablaDeMultiplicar(5);


//4. Algoritmo para contar ocurrencias de 'a' en un texto 
function contarOcurrenciasA(texto) {
    let contador = 0;
    let i = 0;
    while (i < texto.length) {
        if (texto[i].toLowerCase() === 'a') {
            contador++;
        }
        i++;
    }
    return contador;
}
console.log(contarOcurrenciasA("Anagrama de la palabra anaranjada"));


//5. Algoritmo para calcular el factorial de un número 
function factorial(numero) {
    let resultado = 1;
    let i = 1;  
    while (i <= numero) {
        resultado *= i;
        i++;
    }
    return resultado;
}
console.log(factorial(5));

//6. Escribe una función que reciba un array de números y devuelva un nuevo array que contenga solo los números pares. 
function filtrarPares(array) {
    let pares = [];
    let i = 0;
    while (i < array.length) {
        if (array[i] % 2 === 0) {
            pares.push(array[i]);
        }
        i++;
    }
    return pares;
}
console.log(filtrarPares([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]));

//7. Implementa una función que calcule la suma de los cuadrados de los primeros N números naturales.
function sumaCuadrados(N) {
    let suma = 0;
    let i = 1;
    while (i <= N) {
        suma += i * i;
        i++;
    }
    return suma;
}
console.log(sumaCuadrados(5));

//8. Escribe una función que calcule la potencia de un número (base^exponente) utilizando un ciclo for, sin usar el operador de potencia **.
function potencia(base, exponente) {
    let resultado = 1;
    let i = 0;
    while (i < exponente) {
        resultado *= base;
        i++;
    }
    return resultado;

}
console.log(potencia(2, 3));

//9. Desarrolla una función que genere y devuelva los primeros N términos de la serie de Fibonacci. 
function fibonacci(N) {
    let serie = [];
    let a = 0, b = 1;
    let i = 0;
    while (i < N) {
        serie.push(a);
        let siguiente = a + b;
        a = b;
        b = siguiente;
        i++;
    }
    return serie;
}
console.log(fibonacci(10));

//10. Desarrolla una función que genere el total de las tablas de multiplicar dado un numero entero. 
function tablasDeMultiplicar(numero) {
    let i = 1;                         
    while (i <= 10) {
        console.log(`Tabla de multiplicar del ${i}:`);
        let j = 1;
        while (j <= 10) {
            console.log(`${i} x ${j} = ${i * j}`);
            j++;
        }

        i++;
        console.log('');
    }   
}
tablasDeMultiplicar(10);