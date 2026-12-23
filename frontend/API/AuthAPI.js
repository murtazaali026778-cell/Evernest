import axios from "axios"

export const refresh = async() =>{
  const res = await  axios.get('/api/v1/refresh')
  return  res.data
}
export const signUp = async(credentials) =>{
  
  
  const res = await axios.post('/api/v1/signupAuthar',credentials)

  return res.data
}

export const Login = async(credentials) =>{
 
  
  const res = await axios.post('/api/v1/loginAuthar',credentials)

  return res.data
}