const express=require("express");
const authMiddelware=require("../middelwares/authMiddelware");
const {createAccount}=require("../controllers/accountController");

const router =express.Router();

router.post("/",authMiddelware,createAccount);


module.exports=router;