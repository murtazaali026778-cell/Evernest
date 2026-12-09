import mongoose, { Schema } from 'mongoose'

const ProductScheema = new Schema({
  name:{
    type:String,
    required:[true,'Naame is Required'],
  },
  id:{
    type:Number,
    unique:true
  },
  type:{
    type:String,
    required:[true,'Type is Required'],
  },
  price:{
    type:Number,
    required:[true,'Price is Required'],
  },
  pic:{
    type:String,
    required:[true,'Pic is Required'],
  },
  IsNewArrival:{
    type:Boolean,
    default:false
  }
})

export const ProductModel = mongoose.model('ProductModel',ProductScheema,"Products")