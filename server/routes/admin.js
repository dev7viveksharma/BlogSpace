const express = require("express");
const router = express.Router();
const Post = require("../models/Post");
const user = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const jwtsecret = process.env.jwtsecret;
const adminlayouts = "./layouts/admin";
const path = require("path");
const details = {
        title : "welcome to blog website admin panel",
        message : "testing blog is working"
    }

const middleware = (req , res , next ) =>{
    const tokens = req.cookies.token;
    if(!tokens){
        return res.render('admin/adminlogin',{details , layout : adminlayouts});
    }

    try {
      const decode = jwt.verify(tokens , jwtsecret);
      req.userid = decode.userid;
      next();    
    } catch (error) {
        res.status(401).json({message : "unauthorised"});
    }
}

router.get("/admin",(req,res)=>{
    try {
        res.render('admin/adminlogin',{details});
    } catch (error) {
        console.log(error);
    }
});

router.post("/admin", async(req,res)=>{
    try {
        const data = req.body;

        const username = await user.findOne({ username : data.username});
        if(!username){
            return res.status(401).json({
                message : "invalid credentials"
            });
        }

        const comparepassword = await bcrypt.compare(data.password , username.password);

        if(!comparepassword){
            return res.status(401).json({
                message : "invalid credentials"
            });
        }

        const token = jwt.sign({userid : user.__id } , jwtsecret);

        res.cookie("token", token , {httpOnly : true});
        // res.render('admin/adminlogin',{details});
        res.redirect('/dashboard');
    } catch (error) {
        console.log(error);
    }
});

router.get('/dashboard', middleware , async (req,res)=>{
    try {
        const posts = await Post.find();
        res.render('admin/dashboard',{details , posts ,  layout : adminlayouts});
    } catch (error) {
        console.log(error);
    }
})


router.post("/register", async(req,res)=>{
    try {
        const data = req.body;
        const hashedpassword = await bcrypt.hash(data.password , 10);
        const userdata = await user.create({username : data.username , password : hashedpassword});

        res.status(200).json({
            status : true,
            message : "user created successfully"
        })
    } catch (error) {
        res.status(500).json({
            message: "Internal server error while registering user",
            error: error.message, // (optional: only for debugging)
          });
    }
});


router.get("/add-posts", middleware , async(req,res)=>{
    const details = {
        title : "edit Posts",
        message : "testing blog is working"
    }

    try {
        res.render('admin/add-post',{details  , layout : adminlayouts});
    } catch (error) {
        
    }
});

router.post("/add-posts", middleware , async(req,res)=>{
    const locals = {
        title : "edit Posts",
        message : "testing blog is working"
    }
    try {
        const data = req.body;
        const repost = new Post({
            title : data.title,
            body : data.body
        });

        await Post.create(repost);
        res.redirect("/dashboard");
        // res.render('admin/add-post',{details , layout : adminlayouts});
    } catch (error) {
        
    }
});


router.get("/edit-post/:id", middleware , async(req,res)=>{
    const details = {
        title : "edit Posts",
        message : "testing blog is working"
    }
    try {
        const post = await Post.findById(req.params.id);
        console.log(post)

        res.render("admin/edit-post" , {details , post , layout : adminlayouts})
    } catch (error) {
        
    }
});


router.put("/edit-post/:id", middleware , async(req,res)=>{
    const locals = {
        title : "edit Posts",
        message : "testing blog is working"
    }
    try {
        await Post.findByIdAndUpdate(req.params.id , {
            title : req.body.title,
            body : req.body.body,
            updatedAt : Date.now()
        });

        res.redirect(`/edit-post/${req.params.id}`);
    } catch (error) {
        
    }
});

router.delete("/delete-post/:id", middleware , async (req,res)=>{
    const id = req.params.id;
    await Post.deleteOne({_id : id});
    res.redirect("/dashboard");
});

router.get("/logout",middleware,(req,res)=>{
    res.clearCookie('token');
    res.redirect("/admin")
})

module.exports = router;