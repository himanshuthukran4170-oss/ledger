const mongoose =require("mongoose");
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const userSchema= new mongoose.Schema(
    {
        email:{
            type:String,
            required:true,
            trim:true,
            lowercase:true,
            match:[emailRegex,'please enter a valid email address'],
            unique:true
        },
        name:{
            type:String,
            required:true,

        },
        password:{
            type:String,
            required:true,
            select:false
        }
    },{
        timestamps:true
    }
)
module.exports=mongoose.model("user",userSchema);