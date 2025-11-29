const express  = require("express");
const app = express();


app.use("/test",(req,res)=>{
    res.send("Welcome to test page");
});

app.use("/hello",(request,res)=>{
    res.send("Hello from Hello page");
});

app.listen(3000,()=>{
    console.log("Server running on port 3000");
});