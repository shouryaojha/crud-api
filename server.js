const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
require("dotenv").config()

const app = express()

app.use(express.json())
app.use(cors())

mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("MongoDB connected"))
.catch(err=>console.log(err))

const User = require("./models/User")

app.get("/", (req,res)=>{
    res.send("API Running")
})

app.post("/users", async(req,res)=>{
    const user = new User(req.body)
    await user.save()
    res.json(user)
})

app.get("/users", async(req,res)=>{
    const users = await User.find()
    res.json(users)
})

app.put("/users/:id", async(req,res)=>{
    const user = await User.findByIdAndUpdate(req.params.id, req.body, {new:true})
    res.json(user)
})

app.delete("/users/:id", async(req,res)=>{
    await User.findByIdAndDelete(req.params.id)
    res.json({message:"User deleted"})
})

app.listen(5000, ()=>{
    console.log("Server running on port 5000")
})