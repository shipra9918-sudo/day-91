const express=require('express')
const noteModel=require("./models/notes.model")
const app=express()
app.use(express.json())
//lets create some api
//post/notes
//req.body=>{title,description}
app.post("/notes",async(req,res)=>
{
    const{title,description}=req.body
    const note=await noteModel.create({
        title,description
    })
    res.status(201).json({
        message:"note created successfully",
        note
    })
})

module.exports=app
// 2 (req, res) ka matlab

// req → request

// User ne kya data bheja

// res → response

// Server kya reply karega