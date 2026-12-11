
import { Router } from "express";
import { upload } from "../middleware/multer.middleware.js";
import { Order,ReadOrders,DeleteCompletedOrder,CompleteOrder} from "../controller/Order.controller.js";
import { ReadProduct,AddProduct,updateData,DeleteData } from "../controller/Product.controller.js";
import { AuthLogin, AuthSignUp, Logout, Refresh } from "../controller/Auth.controller.js";
import { Authmiddle } from "../middleware/Auth.middleware.js";

let router = Router()

//Product
router.route('/addProduct').post(upload.single('pic'), AddProduct);
router.route('/product').get(ReadProduct)
router.route('/update/:id').patch(upload.single('image'),updateData)
router.route('/DeleteProduct/:id').delete(DeleteData)


//Orders

router.route('/readOrders').get(Authmiddle,ReadOrders)
router.route('/order').post(Order)
router.route('/updateOrder/:id').patch(Authmiddle,CompleteOrder)
router.route('/deleteOrder/:id').delete(Authmiddle,DeleteCompletedOrder)

//
router.route('/loginAuthar').post(AuthLogin)
router.route('/signupAuthar').post(AuthSignUp)
router.route('/refresh').get(Refresh)
router.route('/logout').post(Logout)


//addTocart
export {router};