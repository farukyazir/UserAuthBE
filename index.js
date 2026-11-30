import express from "express"
import dotenv from "dotenv"
import mongoose from "mongoose"
import cors from "cors"
import connectDB from "./database/dbConfig.js"
import userRouter from "./routers/user.router.js"
const app = express()
dotenv.config()
app.use(express.json())
app.use(cors())
app.use("/api/auth",userRouter)
connectDB()
const PORT= process.env.PORT
app.listen(PORT,()=>{console.log(`server running on port ${PORT}`)})

export default app