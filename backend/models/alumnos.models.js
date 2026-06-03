import { schema, Model} from mongoose

const EsquemaAlumno = new schema({
    Nombre: string,
    calificacion:  number,
    Materia: string
}) //Esqueleto o campos de una tabla 


const TablaAlumno = model("Tabla de alumnos reprobados", EsquemaAlumnos)//Creacion de tabla en BD