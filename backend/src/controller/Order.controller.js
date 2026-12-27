import { asyncHandler } from "../utils/AsyncHandler.js";
import { OrderModel } from "../model/Order.model.js";
import { ProductModel } from "../model/Product.moodel.js";


const Order = asyncHandler(async (req, res) => {
  const { Information, id } = req.body;
  
  
  
  if (!Array.isArray(id) || id.length === 0) {
    return res.status(400).json({
      message: "Give Product ids",
      success: false,
    });
  }
  if (!Information || typeof Information !== "object" || Array.isArray(Information) ) {
    return res.status(400).json({
      message: "Plz Provide Information",
      success: false,
    });
  }
  let ProductIds = [];

  for (let ProductId of id) {
    const Quantity = Number(ProductId?.Quantity);

    if (!Quantity || !isFinite(Quantity) || Quantity < 1) {
      return res.status(400).json({
        message: "Quantity must be valid ",
        success: false,
      });
     
    }
     ProductIds.push(Number(ProductId.id));
  }
  
  

  const FoundProducts = await ProductModel.find({ id: { $in: ProductIds } });
  


  const OrderedProduct = new Map();
  for (const Product of FoundProducts) {
    OrderedProduct.set(Product.id, Product);
  }

  
  
  const Products = [];
  let TotalAmount = 0;
  for (const Tanzeela of id) {
    const FoundProduct = OrderedProduct.get(Tanzeela.id);

    if (!FoundProduct) {
      return res.status(404).json({
        message: `Product not Found${Tanzeela.id}`,
        success: false,
      });
    }

    TotalAmount += FoundProduct.price * Tanzeela.Quantity;
    Products.push({
     Product: FoundProduct._id,
      price: FoundProduct.price,
      Quantity: Tanzeela.Quantity,
      pic:FoundProduct.pic,
      name: FoundProduct.name,
    });
  }
 
  



  let StoreInformation = {};
  for (const data in Information) {
    if (data != undefined) StoreInformation[data] = Information[data];
  }
  console.log(`StoredInformation:${StoreInformation}`);
  
  const ProductOrder = await OrderModel.create({
    id: Date.now(),
    Products,
    TotalAmount:TotalAmount,
    Shipping: "pending",
    Information: StoreInformation,
  });

  if (!ProductOrder) {
    return res.status(500).json({
      message: "Internal server Error",
      success: false,
    });
  }
  return res.status(200).json({
    message: "Order is Registered",
    ProductOrder,

  });
});




const ReadOrders = asyncHandler(async (req, res) => {
  console.log("I am here");
  
  const { limit, page } = req.query;
  const skip = (Number(page) - 1) * Number(limit);
  const Orders = await OrderModel.find()
    .sort({ createdAt: -1 })
    .limit(Number(limit))
    .skip(skip);

  res.status(200).json({
    message: "Here are your Orders",
    Orders,
  });
});

let DeleteCompletedOrder = asyncHandler(async (req, res) => {
  const { id } = req.params;
 
  
  const Order = await  OrderModel.findOneAndDelete({
    id,
  });
  
  if (!Order) {
    return res.status(404).json({
      message: "Not found",
      success: false,
    });
  }

  return res.status(200).json({
    message: "Order Completed SuccessFully",
    success: true,
  });
});

let CompleteOrder = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { Shipping } = req.body;

  
  if (!id) {
    return res.status(400).json({
      message: "Pl Provide Id",
      success: false,
    });
  }
  const updateOrder = await OrderModel.findOneAndUpdate(
    {
      id,
    },
    {
      $set: { Shipping },
    },
  );
  
  
  if (!updateOrder) {
    return res.status(404).json({
      message: "Product not Found",
      success: false,
    });
  }
  return res.status(200).json({
    message: "Order State  Updated Successfully",
    success: true,
  });
});

export { Order, ReadOrders, DeleteCompletedOrder, CompleteOrder };
