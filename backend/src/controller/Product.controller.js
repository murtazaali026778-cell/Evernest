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

  const IsPresentPic = await ProductModel.findOne({ pic: Link }).lean();

  if (IsPresentPic) {
    return res.status(400).json({
      message: "Product Image already exist Plz try another one",
      success: false,
    });
  }
  const Product = await ProductModel.create({
   name: String(name).trim(),
    type: String(type).trim(),
    id: Date.now(),
    price: Number(price),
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
  const { type, id, IsNewArrival, search, all,limit=20,page=1 } = req.query ?? {};
  let filter = {};
  let sort = {}
  let Product = {};
  const skip = (Number(page)-1)*Number(limit)
if (all!= 'true') {
  if (id) filter.id = Number(id);
  if (IsNewArrival == 'true' ) filter.IsNewArrival = true;
   if (IsNewArrival == 'false' ) filter.IsNewArrival = false;
  if (type) filter.type = type;
  
}
  

 let  query =  ProductModel.find(filter).limit(Number(limit)).skip(skip);

  if (search?.trim().toLowerCase() === "lowtohigh") {
     query = query.sort({price:1});
     sort.price = 1
  }

  if (search?.trim().toLowerCase() === "hightolow") {
     query = query.sort({price:-1});
      sort.price = -1
  }

  if (all === "true") {
    Product = await ProductModel.find().limit(Number(limit)).skip(skip).sort(sort);
    return res.status(200).json({
      message: "Here",
      Product,
    });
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
  const image = req.file
  let  newURL;
   let PublicPicId;
   
    try {
      console.log('Entered');
         const product = await ProductModel.findOne({id})
      if(!product){
        return res.status(404).json({
          message:"Product not found",
          success:false
        })
      }
    if(product.PublicPicId)  await cloudinary.uploader.destroy(product.PublicPicId)
       const Image = await cloudinary.uploader.upload(image?.path)
    // UpdatedFields.image = Image
    
     newURL = Image?.secure_url
     PublicPicId = Image?.public_id
     UpdatedFields.pic = newURL
     UpdatedFields.PublicPicId = PublicPicId
    } catch (error) {
      console.log('Error aagaya ',error);
      
    } finally {
      if(image.path){
        fs.unlinkSync(image.path)
      }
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
  
  if (!Product) {
    return res.status(404).json({
      message:"ProductNotFound",
      success:false
    })
  }
  if (Product.PublicPicId) {
     await cloudinary.uploader.destroy(Product.PublicPicId)
  }
 


  return res.status(200).json({
    message:"Product Deleted Successfully",
    success:true
  })
})




export { AddProduct,ReadProduct,updateData,DeleteData };
