const mongoose = require("mongoose");
const schema = mongoose.Schema;
const blogschema = new schema({
    title:{
        type : String,
        require: true
    },
    body:{
        type : String,
        require: true
    },
    createdAt : {
        type : Date,
        default : Date.now
    },
    updatedAt : {
        type : Date ,
        default : Date.now
    }
});

module.exports = mongoose.model("blog" , blogschema);