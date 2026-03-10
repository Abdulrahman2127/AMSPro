const mongoose = require("mongoose");
const schema = mongoose.Schema;

const usersSchema = new schema({
    username: String,
    password: String,
    email: String,
    bio: {
    type: String,
    default: ""
},
    avatar: { 
        type: String, 
        default: 'default.png' 
    },
    cover: {
    type: String,
    default: null
}
});

module.exports = mongoose.model("User", usersSchema);