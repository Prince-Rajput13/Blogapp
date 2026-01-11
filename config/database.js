const mongoose= require("mongoose");
require("dotenv").config();

const DBconnect = () =>{
    try{
        mongoose.connect(process.env.DATABASE_URL),
        console.log("DB connected successfully")
        }
    catch(error){
        console.log("DB error");
        console.log(error);
        process.exit(1);
    }
};

module.exports = DBconnect ;