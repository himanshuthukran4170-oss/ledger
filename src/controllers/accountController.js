const Account=require("../models/Account");

const createAccount=async(req,res)=>{
    try {
        const user=req.user;
        // console.log(req.user); 
        // console.log(req.body);
        const account=await Account.create({
            user:req.user.id,
            currency:req.body?.currency||"INR",
        });
        res.status(201).json({
            message:"account created",
            account
        });
    } catch (error) {
        res.status(500).json({
            message:error.message,
        });
    }
}
module.exports={createAccount};