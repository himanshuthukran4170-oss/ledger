const userModel=require("../models/User");
const jwt=require("jsonwebtoken");

const authMiddelware=async(req,res,next)=>{
    try{
        const authHeader=req.header("Authorization");
        if(!authHeader){
            return res.status(401).json({
                success:false,
                message:"no token provided"
            });
        }
        const token =authHeader.replace("Bearer","").trim();
        // console.log(authHeader);
        // console.log(token);
        console.log("JWT_SECRET:", process.env.JWT_SECRET);
        const decoded=jwt.verify(token,process.env.JWT_SECRET);
        req.user=decoded;
        next();

    }catch(error){
        return res.status(401).json({
            success:false,
            message:"invalid token"
        });
    }
};
module.exports=authMiddelware;