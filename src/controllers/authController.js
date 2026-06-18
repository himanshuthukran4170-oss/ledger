const User =require("../models/User");
const bcrypt=require("bcrypt");
const jwt=require("jsonwebtoken");
const registerUser=async(req,res)=>{
    try {
        const{name,email,password}=req.body;
        const existingUser=await User.findOne({email});
        if(existingUser){
            return res.status(400).json({
                message:"user already exist",
            });
        }
        const hashedPassword=await bcrypt.hash(password,10);
        const user =await User.create({
            email,
            name,
            password:hashedPassword
        });
        res.status(201).json({
            message:"user registered succesfully",
            user:{
                id:user._id,
                name:user.name,
                email:user.email
            }
        });
    } catch (error) {
        res.status(500).json({
            message:error.message,
        });
    }
}
const loginUser=async(req,res)=>{
    try {
        const {email,password}=req.body;
        const user =await User.findOne({email}).select("+password");
        if(!user){
            res.status(400).json({
                message:"invalid input",
            });
        }
        const isMatch=await bcrypt.compare(password,user.password);
        if(!isMatch){
            res.status(400).json({
                message:"invalid input",
            });
        }
        const token =jwt.sign(
            {id:user._id},
            process.env.JWT_SECRET,
            {expiresIn:"7d"}
        );
        res.status(200).json({
            message:"login successfull",
            token,
        });

    } catch (error) {
        res.status(500).json({
            message:error.message,
        });
    }
};
module.exports={registerUser,loginUser};