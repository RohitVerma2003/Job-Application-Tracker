import express from "express"
import dotenv from "dotenv"

dotenv.config();

const PORT = process.env.PORT || 7000
const app = express();

app.listen(PORT , ()=>{
    console.log(`The app is listening on PORT: ${PORT}`);
})

app.get("/", (req , res)=>{
    res.send("Hello this is your job application tracker")
})