const dotenv=require("dotenv");
const app=require("./src/app");
const connectDB=require("./src/config/db");

dotenv.config();
connectDB();

app.listen(3000,()=>{
    console.log("server is running on server 3000");
})