import mongoose, { Schema } from "mongoose";




const InformationSchema = new mongoose.Schema({
  email:{
    type:String,
    required:[true,"Email is missing"],
    lowerCase:true,
    trim:true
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
    type:Number,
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
  Quantity:{
    type:Number,
    required:true
  },
    id:{
    type:Number,
    unique:true
  },
  Product:{
    type:mongoose.Schema.Types.ObjectId,
    ref:'ProductModel',
  },
  price:{ type:Number},
  name:{ type:String},
  Shipping:{
    type:String,
    default:'pending'
  },
  Information:InformationSchema
  },{timestamps: true}
  
)
const AddtoCartSchema = new Schema({
  items:[{
   Product: {
      type:mongoose.Schema.Types.ObjectId,
      ref:'ProductModel'
    },
    Quantity:{
      type:Number,
      required:true,
      min:1
    },
    price:{
      type:String
    }}
  ],
  Information:InformationSchema,
  TotalAmount:{
    type:Number,
    required:true
  }
  
})
export const OrderModel = mongoose.model('OrderModel',Order,'Orders')
export const AddtoCartModel = mongoose.model('AddtoCartModel',AddtoCartSchema,"CartOrders")