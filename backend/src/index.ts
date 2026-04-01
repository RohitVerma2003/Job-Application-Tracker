import dotenv from "dotenv"
dotenv.config();

import express, { type Request, type Response } from "express"
import cookieParser from "cookie-parser"
import {prisma} from "./lib/prisma.js"
import authRoutes from "./routes/authRoutes.js";


const PORT = process.env.PORT || 7000
const app = express();

app.use(express.json());
app.use(cookieParser());

app.use('/api/v1/auth', authRoutes)

app.listen(PORT , ()=>{
    console.log(`The app is listening on PORT: ${PORT}`);
})

app.get("/", (req: Request, res: Response)=>{
    res.send("Hello this is your job application tracker")
})