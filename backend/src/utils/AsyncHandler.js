export const asyncHandler = (fn)  =>async (req,res,next)=>{
 return   Promise.resolve(fn(req,res,next)).catch((er)=>{
  console.log('Error',er);
  next(er)
 })
 
}