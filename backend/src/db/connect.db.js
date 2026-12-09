import mongoose from "mongoose";
import { databaseName } from "../../Constant.js";
const db = async() =>{
try {
  await mongoose.connect(process.env.DB_STRING, {
  dbName: databaseName
});

  console.log(`Connected successfullty`);
  
} catch (error) {
  throw error('Failed to connect Plx Check your intewrnet')
  
}
}

export {db}