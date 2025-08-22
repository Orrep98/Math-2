// Ejercicio 1: Tienes un array con las calificaciones de 10 estudiantes. Calcula el promedio de todas las calificaciones.

let calificaciones = [35, 90, 78, 92, 28, 76, 5, 89, 64, 91]; // calificaciones de 1 a 100
let suma= 0;
for (let i = 0; i < calificaciones.length; i++) {
    suma += calificaciones[i];
}

let promedio = suma / calificaciones.length;
console.log("El promedio de las calificaciones es: " + promedio);


//Ejercicio 2: Dado un array de temperaturas registradas durante una semana, encuentra la temperatura máxima y mínima.

let temperaturas = [22, 25, 19, 30, 28, 24, 21]; // en grados Centrigrados
let temperaturaMax = temperaturas[0];
let temperaturaMin = temperaturas[0];

for (let i = 1; i < temperaturas.length; i++) {
    if (temperaturas[i] > temperaturaMax) {
        temperaturaMax = temperaturas[i];
    }
    if (temperaturas[i] < temperaturaMin) {
        temperaturaMin = temperaturas[i];
    }
}

console.log("La temperatura maximaa es: " + temperaturaMax + "°C");
console.log("La temperatura minima es: " + temperaturaMin + "°C");

// Ejercicio 3: Tienes un array con los colores favoritos de estudiantes.Cuenta cuántas veces aparece cada color.

let colores = ["rojo", "azul", "verde", "rojo", "amarillo", "rojo", "rojo", "verde", "azul", "morado"];
let conteo = {};

for (let i = 0; i < colores.length; i++) {
    let color = colores[i];

    if (conteo[color]) {
        conteo[color]++;
    } else {
        conteo[color] = 1;
    }
}
console.log(conteo);

// Ejercicio 4: Dado un array de ventas mensuales de una tienda, encuentra cuántas ventas están por encima del promedio.

let ventas = [1200, 950, 1100, 1500, 1700, 800, 1350, 1600, 2000, 900, 1400, 1800];
let sumaVentas = 0;
for (let i = 0; i < ventas.length; i++) {
    sumaVentas += ventas[i];
}
let promedioVentas = sumaVentas / ventas.length;
let conteo2= 0;
    for (let i= 0; i < ventas.length; i++) {
        if (ventas[i] > promedioVentas) {
            conteo2++;
        }
    }
console.log("El promedio de ventas es: " + promedioVentas);
console.log("El número de ventas por encima del promedio es: " + conteo2);

//ejercicio 5: Tienes un array con las edades de un grupo de personas.Calcula la mediana (valor central cuando los datos están ordenados).

let edades = [18, 19, 23, 27, 29, 31, 35, 40, 42];
let mitad = Math.floor(edades.length / 2);
let mediana;

for (let i = 0; i < edades.length; i++) {
  if (edades.length % 2 !== 0 && i === mitad) {
    mediana = edades[i];
  } else if (edades.length % 2 === 0 && (i === mitad - 1 || i === mitad)) {
    mediana = (edades[mitad - 1] + edades[mitad]) / 2;
  }
}

console.log("La mediana de las edades es: " + mediana);