/*let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 100;
let intentosMaximos = 3;


console.log(numeroSecreto)

function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}


function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
    
    console.log(intentos);
    console.log(numeroSecreto);

    if (intentos >= intentosMaximos) {
        asignarTextoElemento('p',`Se acabaron los intentos, el numero secreto era ${numeroSecreto}`)
        document.getElementById('reiniciar').removeAttribute('disabled');
        return;
    }

    if (numeroDeUsuario === numeroSecreto) {
        asignarTextoElemento('p', `Acertaste el número en ${intentos} ${(intentos === 1) ? 'vez' : 'veces'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        //el usuario no acerto
        if (numeroDeUsuario > numeroSecreto) {
            asignarTextoElemento('p','El numero secreto es menor');
        } else {
            asignarTextoElemento('p','El numero es mayor');
        }
        intentos++;
        limpiarCaja();
    }
    return;
}



function limpiarCaja() {
    document.querySelector('#valorUsuario').value = '';
}



function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;

    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);
    //si ya sorteamos todos los numeros 
    if (listaNumerosSorteados.length == numeroMaximo) {
            asignarTextoElemento('p', 'ya se sortearon todos los numeros posibles');
    } else {


    //si el numero generado esta incluido en la lista

    if (listaNumerosSorteados.includes(numeroGenerado)) {
        return generarNumeroSecreto();
    } else {
        listaNumerosSorteados.push(numeroGenerado);
        return numeroGenerado;
    } 
    }
}

function condicionesIniciales() {
    asignarTextoElemento('h1', 'juego del numero secreto!');
    asignarTextoElemento('p', `Indica un número del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
}

function reiniciarJuego() {
    //limpiar la caja
    limpiarCaja();
    //indicar mensaje de intervalo de numeros
    //generar el numero aleatorio
    //inicializar el numero de intentos
    condicionesIniciales();
    //deshabilitar el boton de nuevo jeugo
    document.querySelector('#reiniciar').setAttribute('disabled','true');
}

condicionesIniciales();
*/























/* 1 function mostrarHola() {
    console.log("¡Hola, mundo!");
}

mostrarHola();*/

/* 2 function mostrarHolaNombre(nombre) {
    console.log(`¡Hola, ${nombre}!`);
}

mostrarHolaNombre("Alice");
*/

/* 3 function calcularDoble(numero) {
  return numero * 2;
}

let resultadoDoble = calcularDoble(5);
console.log(resultadoDoble);
*/

/* 4 function calcularPromedio(a, b, c) {
    return (a + b + c) / 3;
}

let promedio = calcularPromedio(4, 7, 10);
console.log(promedio);*/

/* 5 function encontrarMayor(a, b) {
    return a > b ? a : b;
}

let numeroMayor = encontrarMayor(15, 9);
console.log(numeroMayor);
*/

/* 6 function cuadrado(numero) {
    return numero * numero;
}

let resultado = cuadrado(2);
console.log(resultado);
*/

//segundas actividades

/*let nota1 = 7;
let nota2 = 6;
let nota3 = 3;
let nota4 = 5;


function calcularPromedio(nota1, nota2, nota3, nota4){
        let promedio = (nota1 +  nota2 +  nota3 +  nota4)/4
        return promedio;
}
*/

/*1. Crea una función que calcule el índice de masa corporal (IMC) de una persona a partir de su altura en metros y peso en kilogramos, que se recibirán como parámetros.

function calcularIMC(peso, altura) {
    var imc = peso / (altura * altura);
    return imc;
}

let resultado = calcularIMC(70, 1.68);
console.log(resultado);*/

/*2. Crea una función que calcule el valor del factorial de un número pasado como parámetro.
function calcularFactorial(numero) {
    if (numero === 0 || numero === 1) {
        return 1;
    } else {
        return numero * calcularFactorial(numero - 1);
    }
}
let numero = 5;
let resultado = calcularFactorial(numero);
console.log(`El factorial de ${numero} es ${resultado}`);*/

/*3. Crea una función que convierta un valor en dólares, pasado como parámetro, y devuelva el valor equivalente en reales(moneda brasileña, si deseas puedes hacerlo con el valor del dólar en tu país). Para esto, considera la cotización del dólar igual a R$4,80.
function convertirDolaresAReales(valorEnDolar) {
    var cotizacionDolar = 4.80;
    var valorEnReales = valorEnDolar * cotizacionDolar;
    return valorEnReales;
}
let valorEnDolar = 50;
let valorEnReales = convertirDolaresAReales(valorEnDolar);
console.log(`${valorEnDolar} dólares es R$ ${valorEnReales}`);*/

/*4. Crea una función que muestre en pantalla el área y el perímetro de una sala rectangular, utilizando la altura y la anchura que se proporcionarán como parámetros.
function calcularAreaYPerimetroRectangular(altura, anchura) {
    var area = altura * anchura;
    var perimetro = 2 * (altura + anchura);
    console.log("Área: " + area + " metros");
    console.log("Perímetro: " + perimetro + " metros");
}
let altura = 3;
let anchura = 5;
calcularAreaYPerimetroRectangular(altura, anchura);*/

/*5. Crea una función que muestre en pantalla el área y el perímetro de una sala circular, utilizando su radio que se proporcionará como parámetro. Considera Pi = 3,14.
function calcularAreaYPerimetroCircular(radio) {
    var Pi = 3.14;
    var area = Pi * radio * radio;
    var perimetro = 2 * Pi * radio;
    console.log("Área: " + area + " metros");
    console.log("Perímetro: " + perimetro + " metros");
}
let radio = 4;
calcularAreaYPerimetroCircular(radio);*/

/*6. Crea una función que muestre en pantalla la tabla de multiplicar de un número dado como parámetro.

function calcularTablaDeMultiplicar(numero) {
    console.log("-----TABLA DE MULTIPLICAR------")
    for (var i = 1; i <= 12; i++) {
        var resultado = numero * i;
        console.log(numero + "X" + i + "=" + resultado);
    }
}
let numero = 2;
calcularTablaDeMultiplicar(numero);*/

//terceras actividades

/*1 crea una lista vacia

let listaGenerica = []; */

//2 crea una lista de lenguajes

let lenguajesDeProgramacion = ['JavaScript','C','C++','Kotlin','Python'];

//3 agregamos lenguajes.

lenguajesDeProgramacion.push('Java','Ruby','GoLang');



function lenguajesEnGeneral() {
    console.log(lenguajesDeProgramacion);
    return;
}













