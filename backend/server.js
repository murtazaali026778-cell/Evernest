import express from "express";
import cookieParser from "cookie-parser";
import cors from 'cors'
import {v2 as cloudinary} from 'cloudinary'
import { configDotenv } from "dotenv";
const app = express()

app.use(express.json())
configDotenv({
  path:'./.env'
})
cloudinary.config({
  api_key:process.env.CLOUDINARY_API_KEY,
  api_secret:process.env.CLOUDINARY_API_SECRET,
  secure:true,
  cloud_name:process.env.CLOUD_NAME
})
app.use(express.urlencoded({extended:true}))
app.use(cookieParser())
app.use(cors({
  origin:"https://evernest-gqqxm6dh2-murtazaali026778-cells-projects.vercel.app/"
}))
app.use(express.static('public'))

export {app}
