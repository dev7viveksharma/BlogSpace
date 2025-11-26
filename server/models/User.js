const mongoose = require("mongoose");
const schema = mongoose.Schema;
const userschema = new schema({
    username:{
        type : String,
        require: true,
        unique : true
    },
    password:{
        type : String,
        require: true
    }
});

module.exports = mongoose.model("User" , userschema);