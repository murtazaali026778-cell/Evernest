import JWT from "jsonwebtoken"

const Authmiddle = (req,res,next) =>{
  const authorization = req.headers.authoriation || req.headers.Authoriation
  const Token = authorization.split(' ')[1]

  if(!authorization || !Token){
    return res.status(404).json({
      message:"Headers and Tokens not found",
      success:false
    })
  }


  const decoded = JWT.verify(Token,process.env.SECRET)
   if(!decoded){
     return res.status(402).json({
      message:"Your Token  not  matched",
      success:false
    })
   

  }

  next()

}