import axios from "axios"



export const HandleDatafromForm = async(payload) =>{

  
 const res =  await axios.post('/api/v1/order',payload)
 return res.data
} 