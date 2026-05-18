/*const express =require("express");
const app= express();
const fs= require("fs");
app.use(express.json());
 
app.post("/create",async(req,res)=>{
  const{filename,content}=req.body
  try{
      await fs.writeFile(filename,content,()=>{
        console.log("file created sucess")
       })
       return res.json({message:"file created"})
  }
  catch(error){
    console.error(error)
    res.json({message:"server error"});
  }
});
app.get("/read",async(req,res)=>{
  try{
    await fs.readFile("test.txt","utf8",(err,data)=>{
      try{
        res.json({data})
      }
      catch(error){
        res.json({error})
      }
    })
  }
  catch (error) {
        console.error(error);
        res.json({message: "server error"})
    }
})


app.listen(3000, () => {
  console.log("server running");
});*/
const os =require("os");
console.log(os.arch());
console.log(os.cpus())
console.log(os.freemem())