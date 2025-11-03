import 'dotenv/config'
import mongoose from "mongoose";
import {DB_NAME} from "../constants.js";

const mongodb_uri=process.env.MONGODB_URI;

const connectDB = async()=>{
    try{
        const connectingInstance=await mongoose.connect(`${mongodb_uri}/${DB_NAME}`);
        console.log(`MongoDB connected, DB Host : ${connectingInstance.connection.host}`);
    }
    catch(e){
        console.log("MongoDB connection error",e);
        process.exit(1);
    }
}

export default connectDB;