const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
    Image : String ,
    Caption : String
})

const postModel = new mongoose.model("post" , postSchema);

module.exports = postModel;