const Account=require("../models/Account");

const createAccount=async(req,res)=>{
    try {
        const user=req.user;
        const account=await Account.create({
            user:user._id,
            currency:req.body.currency||"INR",
        });
        res.status(201).json({
            message:"account created",
        });
    } catch (error) {
        res(500).json({
            message:error.message,
        });
    }
}
module.exports={createAccount};