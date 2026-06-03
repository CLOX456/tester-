import mongoose from "mongoose"; //libreria para conectarse con mongo DB//
import dotenv from "dotenv";//libreria para poder llamar mi archivo .env//
import expres from "express";//libreria para crear servidores//
import corn from "cors";//Libreria para seguridad en el server//


dotenv.config
mongoose.connect(proces.env.url_db)
then(() => console.long("Funciono la base de datos")
)
.cach((error) => cosole.log("No jalo esta madre"))

//Creando un servidor local//
const app = express
app(cors(error));

app.lisen(10000, () => consol.log("Funciona el servidor"))

test;






