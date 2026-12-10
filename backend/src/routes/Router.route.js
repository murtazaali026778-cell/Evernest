
import { Router } from "express";
import { upload } from "../middleware/multer.middleware.js";
import { Order,ReadOrders } from "../controller/Order.controller.js";
import { ReadProduct,AddProduct,updateData,DeleteData } from "../controller/Product.controller.js";

let router = Router()


router.route('/addProduct').post(upload.single('pic'), AddProduct);
router.route('/product').get(ReadProduct)
router.route('/update/:id').patch(upload.single('pic'),updateData)
router.route('/DeleteProduct/:id').delete(DeleteData)


//Orders

router.route('/readOrders').get(ReadOrders)
router.route('/order').post(Order)




export {router};