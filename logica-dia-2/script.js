//Ejercicio: Array y Objetos
//1. array( listas)
//crea una lista de tus 3 comidas favoritas 
var comidasFavoritas = ['Pizza', 'Sushi', 'Tacos'];

//2. objeto ( key y value)
var persona = {
    nombre: 'Juan',
    edad: 30,
    ciudad: 'Madrid',
    habilidades: ['programación', 'dibujo', 'cocina'],
    estatura: 1.75,
    programador:true
};
// como accedo a la propiedad nombre de mi objeto persona
console.log('Nombre:', persona.nombre);
// como accedo a la propiedad habilidades de mi objeto persona
console.log('Habilidades:', persona.habilidades);
// como accedo a la habilidad de dibujo de mi objeto persona
console.log('Habilidad de dibujo:', persona.habilidades[1]);

//3. array de Objetos
// Crea una lista de 3 alumnos(objetos) con nombre y calificacion
var alumnos = [
    { nombre: 'Ana', calificacion: 85 },
    { nombre: 'Luis', calificacion: 92 },
    { nombre: 'Marta', calificacion: 78 },
    {nombre:"carlos",}
];
// Escibre un bucle que recorra el array de alumnos e imprima solo los que tenga una calificacion mayor a 80
for (var i = 0; i < alumnos.length; i++) {
    if (alumnos[i].calificacion > 80) {
        console.log('Alumno con calificación mayor a 80:', alumnos[i].nombre);
    }
}