import { Schema, model } from 'mongoose';// le faltaban '' al mongoose 

const EsqueletoTablaAlumnos  = new Schema({
    nombre: String, //el string era en mayuscula 
     edad: Number,//number era en mayuscula 
}) 


 export const TablaAlumnos  = new model("Tabla de alumnos reprobados", EsqueletoTablaAlumnos)// le faltaba el export y el new model