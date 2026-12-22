import axios from "axios"



export const HandleDatafromForm = async(payload) =>{
  console.log(payload);
  
 const res =  await axios.post('/api/v1/order',payload)
 if (!res.ok) {
  throw new Error(res.data.message|| "Something went wrong")
  
 }
 return res.data
} 