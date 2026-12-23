import axios from "axios"


export const signUp = async(credentials) =>{
  console.log(credentials);
  
  const res = await axios.post('/api/v1/signupAuthar',credentials)

  return res.data
}

export const Login = async(credentials) =>{
  console.log(credentials);
  
  const res = await axios.post('/api/v1/loginAuthar',credentials)

  return res.data
}