// //client will send the token and verify the token
// const jwt=require('jsonwebtoken')
// let auth=async(req,res,next)=>{
//     let token=req.headers.authorization.split(' ')[1]
//     try{
//         if(!token){
//         return res.json({msg:"Token is missing"})
//          next();
//     req.user=await jwt.verify(token,process.env.JWT_SECRET)
        
// }catch(error){
//            msg.status(401).json({msg:"Token is invalid"})
//     }
// }

// module.exports=auth
//clinet will send the token verify the token
const jwt=require('jsonwebtoken')
let auth=async (req,res,next)=>{
let token=req.headers.authorization.split(' ')[1]
try {
    if(!token) return res.status(401).json({msg:"token is required"})
        req.user= await jwt.verify(token,process.env.JWT_SECRET)
    next();
} catch (error) {
    res.status(401).json({
        msg:"authentication failed"
    })
}
}
module.exports=auth