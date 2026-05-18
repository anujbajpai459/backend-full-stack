const jwt = require("jsonwebtoken");
const profile =(req,res,next)=>{
  try{
     const token =req.cookies.token;
     if(!token){
      return res.status(401).json({message:"please Login First"});
     }
     const decoded = jwt.verify(token,"secretkey");
     req.user =decoded;
     next();
  }catch(error){
    res.status(401).json({message:"inavalid"});
  }
};
module.exports =profile;