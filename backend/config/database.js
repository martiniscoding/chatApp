import mongoose from "mongoose";

async function connectDB(){
    try{
        const ans= await mongoose.connect(process.env.MONGO_URL)
        if(ans){
            console.log("connected to database")
        }
    }
    catch(e){
        console.log(e.message)
    }
}
export default connectDB;