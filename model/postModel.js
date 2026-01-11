const mongoose=require("mongoose");

const postSchema = new mongoose.Schema({
    title:{
        type: String,
        required: true,
    },
    user:{
        type: String,
        required: true,
    },
    likes:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Like"
    },
    comment:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "comment"
    }
});

module.exports = mongoose.model("Post", postSchema);