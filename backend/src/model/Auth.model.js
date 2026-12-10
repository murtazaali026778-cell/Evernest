import mongoose, { Schema } from "mongoose";

const AuthSchema = new Schema({
  password:{
    type:String,
    required:true
  },email:{
    type:String,
    required:true,
    trim:true,
    lowerCase:true
  }
})

export const AuthModel = mongoose.model('AuthModel',AuthSchema,'AutherRegistrations')