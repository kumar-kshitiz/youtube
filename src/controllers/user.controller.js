import { use } from "react";
import { asyncHandler } from "../utils/asyncHandler.js";
import ApiError from "../utils/apiError.js";
import ApiResponse from "../utils/apiResponse.js";
import {User} from "../models/user.model.js";
import { uploadOnCloudinary } from "../utils/couldinary.js";

const registerUser = asyncHandler(async(req,res)=>{
    // extract all user details
    // check whether user enters all required filed or not
    // check whether user already exits
    // check coverImage, avatar
    // upload on cloudinary
    // create user object
    // remove password and refreshToken from response
    // check for user creation
    // return response

    const {username,
            email,
            fullName,
            avatar,
            coverImage,
            password,
            watchHistory,
            refreshTokens} = req.body;
    
    
        //// this is one the method to for validatation:
    // if(!username){ 
    //     console.log("userName is required");
    //     return res.status(400).json({
    //         success:false,
    //         message:"Username is required",
    //     });
    // }

        /// this is another method and short:
    
    if(
        [username,email,fullName,password].some((field)=>
            field?.trim() === "")
    ){
        throw new ApiError(400,"All fields are required");
    }
    
    const existedUser = User.findOne({
        $or: [{ username }, { email }]
    })

    if(existedUser){
        throw new ApiError(409,
            "User with email or username already exists");
    }

    const avatarFilePath = req.files?.avatar[0]?.path;
    const coverFilePath = req.files?.coverImage[0]?.path;

    if(!avatarFilePath){
        throw new ApiError(400,"Avatar file is required");
    }
    // if(!coverFilePath){
    //     throw new ApiError(400,"CoverImage file is required");
    // }

    const avatarUpload = await uploadOnCloudinary(avatarFilePath);
    const fileUpload = await uploadOnCloudinary(coverFilePath);

    const user = await User.create({
        username,
        email,
        fullName,
        avatar:avatarUpload.url,
        coverImage:fileUpload?.url || "",
        password,
    });

    const userCreated = await User.findOne(user._id)
                                .select(
                                    "-password",
                                    "-refreshTokens"
                                );

    if(!userCreated){
        throw new ApiError(500,
            "Something went wrong file registering the user");
    }

    return res.status(201).json(
        new ApiResponse(200,userCreated,
            "User registered Successfully")
    );

})

export {registerUser};