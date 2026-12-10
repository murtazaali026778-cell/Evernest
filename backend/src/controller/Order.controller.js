import { asyncHandler } from "../utils/AsyncHandler.js";
import { OrderModel } from "../model/Order.model.js";
import { ProductModel } from "../model/Product.moodel.js";





const Order = asyncHandler(async(req,res)=>{
  const {Information,Quantity,id} = req.body
 
  
  if(!Information||!Quantity||!id ){
   return  res.status(400).json({
      message:"Plz Provide Information",
      success:false
    })
  }

  const Product = await ProductModel.findOne({id})
if(!Product){
  res.status(404).json({
    message:"Product Not found",
    success:false
  })
}
 const StoreInformation = {}
 for(const data in Information){
     if(data != undefined) StoreInformation[data] = Information[data] 
 }
 const ProductOrder = OrderModel.create({
  Quantity,
  Product,
  Information:StoreInformation,
  price:Product.price,
  name:Product.name
 })
 
 

 if(!ProductOrder){
   res.status(500).json({
    message:"Internal server Error",
    success:false
  })

 }
return  res.status(200).json({
  message:"Order is Registered",
  Product

 })
})




const ReadOrders = asyncHandler(async(req,res)=>{
  const {limit,page} = req.query
  const skip = (Number(page)-1)*Number(limit)
  const Orders =await  OrderModel.find().sort({createdAt: -1}).limit(Number(limit)).skip(skip)


  res.status(200).json({
    message:"Here are your Orders",
    Orders,
  })





})

export {Order,ReadOrders}