import express from "express"
import mongoose from "mongoose"
import studentRouter from "./Routers/studentRouter.js"
import userRouter from "./Routers/userRouter.js"
import productRouter from "./Routers/productRouter.js"
import authenticationUser from "./middlewares/authentication.js"

let app = express()
const mongodbUrl = "mongodb+srv://admin:1234@cluster0.f8isb1v.mongodb.net/Student?appName=Cluster0"

app.use(express.json())

mongoose.connect(mongodbUrl).then(()=>{
    console.log("Connected to MonogoDb")
})

app.use(authenticationUser)

app.use("/students",studentRouter)
app.use("/user",userRouter)
app.use("/products",productRouter)





function go(){
    console.log("Starting... danuja")
}

app.listen(3000,go)