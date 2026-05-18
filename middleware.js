const express= require("express");
const app=express();
app.use(express.json());

const logginmiddleware=function(req,res,next){
  console.log("auth krra hu");
  next();
}
app.use(logginmiddleware)
const validationMiddleware=function(req,res,next){
  console.log("validation kara hu");
  next();
}
app.use(validationMiddleware);

app.get('/',""(req,res)=>{
   console.log(req.body);
   res.send("heelo word");
}
)
app.get("/product/:id" , (req, res)=>{
    const {id} = req.params
    const {pid} = req.query
    res.json({
        myProductId : id,
        pid : pid
    })
})
app.listen(3000,()=>{
  console.log("server is running");
})