
const mongoose=require("mongoose")

function connectToDb()
{
    mongoose.connect("process.env.MONGO_URI")
    .then(()=>
    {
        console.log("connected to database")
    })
    //this ui can connect to the cluster toh / ke andr database ka naam bata do jisse connect karna chah rahe ho

}
module.exports=connectToDb