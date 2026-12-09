import { app } from "../../server.js";
import { Router } from "express";
import { upload } from "../middleware/multer.middleware.js";
import { AddProduct } from "../controller/image.controller.js";

let router = Router()


router.route('/addProduct').post(upload.single('pic'), AddProduct);




export {router};