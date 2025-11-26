require("dotenv").config();
const express = require("express");
const expresslayout = require("express-ejs-layouts");
const methodOveride = require("method-override");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const cookie = require("cookie-parser");
const Expresssession = require("express-session");
const mongostore = require("connect-mongo");
const session = require("express-session");
const { IsActiveRoute } = require("./server/helpers/routehelpers");


app.use(express.urlencoded({extended : true}));
app.use(express.json());
app.use(express.static('public'));
app.set("views",path.join(__dirname , "views"));
app.set("view engine" , "ejs" );
app.locals.IsActiveRoute = IsActiveRoute;
app.use(expresslayout);
app.set("layout","./layouts/main");

app.use(cookie());
app.use(methodOveride("_method"));
app.use(session({
    secret : "blog",
    resave : false,
    saveUninitialized : true,
    store : mongostore.create({
        mongoUrl : "mongodb://127.0.0.1:27017/blog"
    })
}));
main().then(()=>{
    console.log("mongoose is working ");
}).catch((err)=>{
    console.log(err);
});


async function main(){
    await mongoose.connect("mongodb://127.0.0.1:27017/blog")
}

app.use("/", require("./server/routes/main"));
app.use("/", require("./server/routes/admin"));

app.listen( 8080 ,()=>{
    console.log("server is live");
})