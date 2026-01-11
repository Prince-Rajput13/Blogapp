const express=require("express");
const router=express.Router();

//import the route
const {commentCreate} = require("../controller/CommentController");



//Mapping
router.post("/comment", commentCreate);

//export
module.exports = router;