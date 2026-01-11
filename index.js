const express= require("express");
const app = express();
require("dotenv").config();

const PORT = process.env.PORT || 4000 ;

//middleware
app.use(express.json());

//routes
const blog=require("./routes/blog");
//mount
app.use("/app/v1",blog);

app.listen(PORT,()=>{
    console.log(`server is running on port ${PORT}`);
})

const DBconnect = require("./config/database");
DBconnect();

app.get("/", (req,res)=>{
    res.send(`<h1> This is HomePage</h1>`)
});

