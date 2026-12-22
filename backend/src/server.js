import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js"; 
import userRoutes from "./routes/userRoutes.js";
import cookieParser from "cookie-parser";  
import todoRoutes from "./routes/todoRoutes.js"; 


dotenv.config();

const app=express();

app.disable("x-powered-by");
const PORT=process.env.PORT||5000;

app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());

app.use("/api/users",userRoutes);
app.use("/api/todos",todoRoutes);

app.get("/",(req,res)=>{
    res.send("Todo API is running")
});


const startServer= async()=>{
    try{
        await connectDB();

        app.listen(PORT,()=>{
            console.log(`Server is running on ${PORT}`)
        })
    }catch(error){
        console.log("Server failed to start",error.message);
    }
    

}

startServer();

