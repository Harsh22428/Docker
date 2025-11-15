const express=require("express");
const app =express();

const PORT=process.env.PORT||8000

app.get('/',(req,res)=>{
    res.json({
        msg:"hey this is from docker container v2"
    })
})
app.listen(PORT,()=>{ console.log(`Server is running on port:${PORT}`)})
