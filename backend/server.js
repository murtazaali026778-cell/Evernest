import express from "express";
import cookieParser from "cookie-parser";
import cors from 'cors'
import { configDotenv } from "dotenv";
const app = express()

app.use(express.json())
configDotenv({
  path:'./.env'
})
app.use(express.urlencoded())
app.use(cookieParser())
app.use(cors())
app.use(express.static('public'))

export {app}