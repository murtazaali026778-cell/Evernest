import mongoose, { Schema } from "mongoose";




const InformationSchema = new mongoose.Schema({
  email:{
    type:String,
    required:[true,"Email is missing"],
    lowerCase:true,
    trim:true,
    
  },
  name:{
    type:String,
    lowerCase : true,
    required:[true,"Name is missing"],
  },
  address:{
    type:String,
    required:true,
  },
 
  city:{
    type:String,
    required:true
  },
  whatsAppNumber:{
    type:String,
    required:true
  },
  PostalCode:{
    type:String,
    trim:true
  },
  Locality:{
    type:String,
  }
})
const Order = new mongoose.Schema({
 
    id:{
    type:Number,
    unique:true
  },
  TotalAmount:{
    type:Number
  },
  Products:[{
   Product: {
    type:mongoose.Schema.Types.ObjectId,
    ref:'ProductModel',
  },price:{ type:Number},
  Quantity:{type:Number},
  name:{ type:String},
  pic:{type:String}
  }],
 
  Shipping:{
    type:String,
    default:'pending'
  },
  Information:InformationSchema
  },{timestamps: true}
  
)

export const OrderModel = mongoose.model('OrderModel',Order,'Orders')
