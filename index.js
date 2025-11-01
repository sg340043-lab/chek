const express=require("express");
const app=express();

app.use(express.json());

const List=[{
    "name":"sonu",
    "age":22,
    "address":"kaituka lachhi",
    "pincode":841460
}]

app.get("/get_user",(req,res)=>{
 res.status(200).json({message:List})   
})

app.listen(4000,()=>{
    console.log("server is running on port:3000")
})