const mongoose=require("mongoose")

const noteSchema=new mongoose.Schema(
    {
        title:String,
        description:String,
    }
)
//this is called schema
//to perform crud operation in database we have to use models
//lets see how to create model
const noteModel=mongoose.model("notes",noteSchema)
//collection ka naam iss string mae rakhtae hai
module.exports=noteModel