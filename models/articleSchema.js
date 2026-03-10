const mongoose = require("mongoose");
const schema = mongoose.Schema;
const usersSchema = new schema({
    title: String,
    summary: String,
    author: String,
    authorId: String,
    content: String,
    likes: {
    type: Number,
    default: 0
},
likedBy: [{
        type: String  
    }]
},{ timestamps: true});
module.exports = mongoose.model("Article", usersSchema);