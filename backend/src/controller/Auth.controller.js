import JWT from 'jsonwebtoken'
import { asyncHandler } from '../utils/AsyncHandler.js'
import { AuthModel } from '../model/Auth.model.js'
import Bcrypt from 'bcrypt'
const GenerateToken = (email) =>{

  const Token =  JWT.sign({
    email
  },process.env.SECRET,{
    expiresIn:'1h'
  })

  return Token
}
const GenerateRefreshToken = (email) =>{

  const Token =  JWT.sign({
    email
  },process.env.SECRET,{
    expiresIn:'15d'
  })

  return Token
}
const AuthSignUp = asyncHandler(async(req,res)=>{
  const {password,email} = req.body

    if(!password || !email){
   return res.status(400).json({
      message:"Name and Password is required",
      success:false
    })
  }

  const AlreadyExist = await AuthModel.findOne({email})
  if(AlreadyExist){
      return res.status(400).json({
      message:"Already exist login to continue",
      success:false
    })
  }
  

  const bcryptedPassword = await Bcrypt.hash(password,12)
  if (password !== process.env.OWNER_PASSWORD|| email !== process.env.OWNER_EMAIL) {
      return res.status(400).json({
      message:"Incorrect Details",
      success:false
    })
    }


    const AccessToken = GenerateToken(email)
    const RefreshToken = GenerateRefreshToken(email)
    if(!AccessToken || !RefreshToken) {
       return res.status(500).json({
      message:"Internal Server Error",
      success:false
    })
    }
    const Details = await AuthModel.create({
      email,
      password:bcryptedPassword
    })


    return res.cookie('RefreshToken', RefreshToken, {
    httpOnly: true,  
    secure: true,    
    sameSite: 'lax', 
    maxAge:15 * 24 * 60 * 60 * 1000
  }).status(201).json({
      message:"Owner Confirmed successfully",
        AccessToken,
      
    })


})

const AuthLogin = asyncHandler(async(req,res)=>{
  const {password,email} = req.body
    if(!password || !email){
   return res.status(400).json({
      message:"Name and Password is required",
      success:false
    })
  }
    const Data = await AuthModel.findOne({email})
  if(!Data){
      return res.status(400).json({
      message:"Wrong credentials,",
      success:false
    })
  }
   const bcryptedPassword = await Bcrypt.compare(password,Data.password)
   if(!bcryptedPassword){
       return res.status(400).json({
      message:"Incorrect Details",
      success:false
    })
   }
   
  
    const AccessToken = GenerateToken(email)
    const RefreshToken = GenerateRefreshToken(email)

     if(!AccessToken || !RefreshToken) {
       return res.status(500).json({
      message:"Internal Server Error",
      success:false
    })
    }

      return res.cookie('RefreshToken', RefreshToken, {
    httpOnly: true,  
    secure: true,    
    sameSite: 'lax', 
    maxAge:15 * 24 * 60 * 60 * 1000
  }).status(200).json({
      message:"Owner Confirmed successfully",
        AccessToken,
      
    })

})

const Refresh = asyncHandler(async(req,res)=>{
  const {RefreshToken} = req.cookies
  console.log(RefreshToken);
  
  if(!RefreshToken){
       return res.status(404).json({
      message:"Cookie Not Found",
      success:false
    })
  }
  const decoded = JWT.verify(RefreshToken,process.env.SECRET)
  if(!decoded){
     return res.status(402).json({
      message:"Your Cookies not  matched",
      success:false
    })
   

  }

   
    const AccessToken = GenerateToken(decoded.email)
    const refresh = GenerateRefreshToken(decoded.email)

     if(!AccessToken || !refresh) {
       return res.status(500).json({
      message:"Internal Server Error",
      success:false
    })
    }

      return res.cookie('RefreshToken', refresh, {
    httpOnly: true,  
    secure: true,    
    sameSite: 'lax', 
    maxAge:15 * 24 * 60 * 60 * 1000
  }).status(200).json({
      message:"Owner Confirmed successfully",
        AccessToken,
      
    })
})


const Logout = asyncHandler(async(req,res)=>{
   const {RefreshToken} = req.cookies
  if(!RefreshToken){
       return res.status(404).json({
      message:"Cookie Not Found",
      success:false
    })
  }

    res.clearCookie("RefreshToken", {
    httpOnly: true,
    sameSite: "strict",
    path: "/", 
  });

  return res.status(200).json({
    message: "Logged out successfully",
    success: true
  })
})


export {AuthLogin,AuthSignUp,Refresh,Logout}