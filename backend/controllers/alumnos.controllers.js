import { TablaAlumnos } from "../models/alumnos.models.js"; //falta el .js

TablaAlumnos.create({ //falta completar el create
    nombre: "Panfilo",
    Calificacion: 5,
    Materia: "Matematicas" // marca como (=) y no como (:)
});

 export const test = ()=> {
    console.log("Si se esta llamando al controlador correctamente");
 };
 //esta marcado como long pero es log, se corrige a log
 //falta exportar el controlador