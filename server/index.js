import express from 'express'
import cors from 'cors'
import { connectDB } from './config/db.js';
import { configDotenv } from 'dotenv';
import userRoutes from './routes/user.routes.js'
import notesRoutes from './routes/notes.route.js'

const app = express()

//middlewares
app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173", // frontend URL
    credentials: true,              // allow cookies
  })
);

configDotenv()

app.use('/api/v1/user' , userRoutes);
app.use('/api/v1/notes' , notesRoutes);

const MONGO_URI = "mongodb+srv://oniichan2095:ransh100@internshala.bxcbsi0.mongodb.net/?appName=internshala"

const PORT = process.env.PORT || 5001

app.listen(PORT , ()=>{
    const conn =  connectDB(MONGO_URI);
    console.log("Server connected to port => " +  PORT)
})