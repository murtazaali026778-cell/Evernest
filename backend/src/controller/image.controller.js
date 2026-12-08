import { asyncHandler } from "../utils/AsyncHandler.js";
import {v2 as cloudinary} from 'cloudinary'
import fs from 'fs'
export const uploaadController = asyncHandler(async(req,res)=>{
   if(!req.file){
    res.status(400).json({
      message:"Upload Your Image ",
      success:false
    })
   }


   const Link = await cloudinary.uploader.upload(req.file.path)
    fs.unlinkSync(req.file.path)
   res.status(200).json({
    Link:Link.secure_url
   })
  
   
})
