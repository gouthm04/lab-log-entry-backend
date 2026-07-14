const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const app = express()
app.use(cors())
app.use(express.json())

mongoose.connect("mongodb+srv://goutham:goutham123@cluster0.umdwywd.mongodb.net/entrylogdb")
    .then(
        () => {
            console.log("MongoDB Connected")
        }
    ).catch(
        (error) => {
            console.log(error)
        }
    )

    app.get("/test",(req,res) => {
        res.send("Hel")
    })

const EntryLog = mongoose.model("EntryLogs", new mongoose.Schema(
    {
        name : String,
        dept : String,
        sem : String,
        course : String,
        sysno : String,
        logInTime : String,
        logOutTime : String,
        date : String

    }
))

app.post("/add-log" ,async(req,res) => {
    await EntryLog.create(req.body)
    res.json({"status" : "Success"})
})

app.get("/view-log" , async(req,res) => {
    const courses = await EntryLog.find()
    res.json(courses)
})

app.listen(3000,() => {
    console.log("Server Started")
})

