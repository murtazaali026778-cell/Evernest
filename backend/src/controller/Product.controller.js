import { asyncHandler } from "../utils/AsyncHandler.js";
import { v2 as cloudinary } from "cloudinary";
import { ProductModel } from "../model/Product.moodel.js";
import fs from 'fs'
const AddProduct = asyncHandler(async (req, res) => {
  const { name, type, price, IsNewArrival } = req.body;
  const pic = req.file.path;

  if (
    !name ||
    !type ||
    !price ||
    !IsNewArrival ||
    [name, type, price, IsNewArrival].some((f) => {
      f.trim === "";
    })
  ) {
    return res.status(400).json({
      message: "Plz provide Full details",
      success: false,
    });
  }
  const Pic = await cloudinary.uploader.upload(pic);
  fs.unlinkSync(pic)
  const Link = Pic.secure_url;
  const PublicPicId = Pic.public_id;

  const IsPresentPic = await ProductModel.findOne({ pic: Link });

  if (IsPresentPic) {
    return res.status(400).json({
      message: "Product Image already exist Plz try another one",
      success: false,
    });
  }
  const Product = await ProductModel.create({
    name,
    type,
    id:Date.now(),
    price,
    PublicPicId,
    IsNewArrival,
    pic: Link,
  });

  res.status(200).json({
    message: "Product added Successfully",
    Product,
    success: true,
  });
});

const ReadProduct = asyncHandler(async (req, res) => {
  const { type, id, IsNewArrival, search, all,limit,page } = req.query ?? {};
  let filter = {};
  let Product = {};
  const skip = (Number(page)-1)*Number(limit)
  if (all === "true") {
    Product = await ProductModel.find().limit(Number(limit)).skip(skip);
    return res.status(200).json({
      message: "Here",
      Product,
    });
  }

  if (id) filter.id = Number(id);
  if (IsNewArrival == 'true' ) filter.IsNewArrival = true;
   if (IsNewArrival == 'false' ) filter.IsNewArrival = false;
  if (type) filter.type = type;

 let  query =  ProductModel.find(filter).limit(Number(limit)).skip(skip);

  if (search?.trim().toLowerCase() === "lowtohigh") {
     query = query.sort({price:1});
  }

  if (search?.trim().toLowerCase() === "hightolow") {
     query = query.sort({price:-1});
  }
  Product = await query
  res.status(200).json({
    message: "here aere your products",
    Product,
  });
});


const updateData = asyncHandler(async(req,res)=>{
  const UpdatedFields = {}
  const {id}  = req.params
   const { name, type, price, IsNewArrival } = req.body;
 
  for(const data in req.body){
   if(data != undefined) UpdatedFields[data] = req.body[data] ;
  }
  const {image} = req.file
   let PublicPicId;
   
    if(image){
      const product = await ProductModel.findOne({id})
      await cloudinary.uploader.destroy(product.PublicPicId)
      cloudinary.uploader.destroy
    const Image = await cloudinary.uploader.upload(image?.path)
    UpdatedFields.pic = Image
     newURL = Image?.secure_url
     PublicPicId = Image?.public_id
     UpdatedFields.PublicPicId = PublicPicId
    fs.unlinkSync(image.path)
  }
   const Product = await ProductModel.findOneAndUpdate({id},
   { $set:UpdatedFields}
   );
   

   if(!Product){
    res.status(404).json({
      success:false,
      message:"Data not found"
    })
   }


   return res.status(200).json({
    message:"Updated Successfully",
    Product,
    success:true
   })
})



const DeleteData = asyncHandler(async(req,res)=>{
  const {id} = req.params


  let Product = await ProductModel.findOneAndDelete({id})
  if (Product.PublicPicId) {
     await cloudinary.uploader.destroy(Product.PublicPicId)
  }
 
  if (!Product) {
    return res.status(404).json({
      message:"ProductNotFound",
      success:false
    })
  }


  return res.status(200).json({
    message:"Product Deleted Successfully",
    success:true
  })
})




export { AddProduct,ReadProduct,updateData,DeleteData };
