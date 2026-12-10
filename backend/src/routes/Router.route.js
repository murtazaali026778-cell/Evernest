
import { Router } from "express";
import { upload } from "../middleware/multer.middleware.js";
import { Order,ReadOrders,DeleteCompletedOrder,CompleteOrder} from "../controller/Order.controller.js";
import { ReadProduct,AddProduct,updateData,DeleteData } from "../controller/Product.controller.js";

let router = Router()

//Product
router.route('/addProduct').post(upload.single('pic'), AddProduct);
router.route('/product').get(ReadProduct)
router.route('/update/:id').patch(upload.single('pic'),updateData)
router.route('/DeleteProduct/:id').delete(DeleteData)


//Orders

router.route('/readOrders').get(ReadOrders)
router.route('/order').post(Order)
router.route('/updateRoute/:id').patch(CompleteOrder)
router.route('/deleteOrder').delete(DeleteCompletedOrder)



export {router};