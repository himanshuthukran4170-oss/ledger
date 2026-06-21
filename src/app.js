const express=require("express");
const authRoutes=require("./routes/authRoutes");
const accountRoutes=require("./routes/accountRoutes");

const app=express();
app.use(express.json());


app.use("/api/auth",authRoutes);
app.use("/api/account",accountRoutes);
module.exports=app;