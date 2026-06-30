import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import dotenv from 'dotenv'
import authRoutes from "./routes/authRoutes.js";
const app=express()
dotenv.config()
console.log(process.env.MONGO_URI);

app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
const PORT=process.env.PORT || 5000
mongoose.connect(process.env.MONGO_URI).then(()=>
{
    console.log('Mongodb connected sucessfully')
}).catch((err)=>
{
   console.log('Mongodb connection error')
   console.log(err)
})
app.use("/api/auth", authRoutes);
app.listen(PORT,()=>
{
    console.log(`server is running on ${PORT}`)
})