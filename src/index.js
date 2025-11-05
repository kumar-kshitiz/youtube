import 'dotenv/config'
import express from "express";
import {app} from "./app.js";
const port=process.env.PORT || 8080;
import connectDB from './db/index.js';
// import mongoose from "mongoose";
// const mongodb_uri=process.env.MONGODB_URI;
// import {DB_NAME} from "./constants.js";

connectDB()
.then(()=>{
    app.listen(port,()=>{
        console.log(`${port} is listening`);
    });
    app.get('/',(req,res)=>{
        res.send("Working");
    })
})
.catch((err)=>{
    console.log("Connection Failed",err);
});
























/// Another way to do ///
// ;( async() => {
//     try{
//         await mongoose.connect(`${mongodb_uri}/${DB_NAME}`);
//         console.log("Connected to DB");
//         app.on("error",(err)=>{
//             console.log(err);
//             throw err;
//         });

//         app.listen(port,()=>{
//             console.log(`${port} is listening`);
//         });
//     }
//     catch(e){
//         console.log("DB is not connected",e);
//         throw e;
//     }
// })()