const mongoose =require("mongoose");
const connectDB=async()=>{
    try {
        mongoose.connect(process.env.MONGO_URI);
        console.log("mongodb is connected");
    } catch (error) {
        console.error(message);
        process.exit(1);
    }
};
module.exports=connectDB;