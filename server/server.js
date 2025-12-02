import express from "express";
import "dotenv/config";
import cors from "cors";

//INitialise express app
const app = express()

// Middleware
app.use(cors());
app.use(express.json());

//ROutes
app.get('/',(req, res)=> res.send("Server is running"))

const PORT = process.env.PORT || 3000;

// start the server
app.listen(PORT, ()=> console.log(`Server running on ${PORT}`))