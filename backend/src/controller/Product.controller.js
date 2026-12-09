import { asyncHandler } from "../utils/AsyncHandler.js";
import { v2 as cloudinary } from "cloudinary";
import { ProductModel } from "../model/Product.moodel.js";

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
  const Link = Pic.secure_url;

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
  const { type, id, IsNewArrival, search, all } = req.query ?? {};
  let filter = {};
  let Product = {};
  if (all === "true") {
    Product = await ProductModel.find();
    return res.status(200).json({
      message: "Here",
      Product,
    });
  }

  if (id) filter.id = Number(id);
  if (IsNewArrival == 'true' ) filter.IsNewArrival = true;
   if (IsNewArrival == 'false' ) filter.IsNewArrival = false;
  if (type) filter.type = type;

 let  query =  ProductModel.find(filter);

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
  const {id}  = req.param
   const { name, type, price, IsNewArrival } = req.body;
  const {image} = req.file

    const Image = await cloudinary.uploader.upload(image.path)
    let newURL = Image.secure_url

   const Product = ProductModel.findOneAndUpdate({id},
   { $set:{
      name,
      type,
      price,
      IsNewArrival,
      newURL
    }}
   );

   if(!Product){
    res.status(404).json({
      success:false,
      message:"Picture not founf"
    })
   }



  
})


export { AddProduct };
