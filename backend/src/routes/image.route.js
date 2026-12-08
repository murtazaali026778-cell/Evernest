import { app } from "../../server.js";
import { Router } from "express";
import { upload } from "../middleware/multer.middleware.js";
import { uploaadController } from "../controller/image.controller.js";
let router = Router()


router.route('/upload').post(upload.single('image'), uploaadController);




export {router};