import mongoose from "mongoose";

const connectDB =  async(db_url) =>{
    try{
        const conn = await mongoose.connect(db_url);
        console.log("Connected to DB")
    }
    catch(err){
       console.log(err + "Error connecting DB")
    }
}

export {connectDB};