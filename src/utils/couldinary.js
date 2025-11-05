import {v2 as cloudinary} from "cloudinary";
import fs from "fs";
// Return "https" URLs by setting secure: true
cloudinary.config({
    cloud_name:process.env.CLOUDINARY_CLOUD_NAME,
    api_key:process.env.CLOUDINARY_API_KEY,
    api_secret:process.env.CLOUDINARY_API_SECRET,
    secure: true
});

const uploadOnCloudinary = async(localFilePath) => {
    try{
        if(!localFilePath) return null;
        const response = await cloudinary.uploader.upload(localFilePath,{
            resource_type:"auto"
        })
        console.log("File uploaded successfully",response);
        return response;
    }
    catch(err){
        fs.unlinkSync(localFilePath);
        //remove the locally saved temperary file as upload
        //operation failed.
        return null;
    }
}

export {uploadOnCloudinary};