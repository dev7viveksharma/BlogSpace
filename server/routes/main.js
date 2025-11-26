const express = require("express");
const router = express.Router();
const Post = require("../models/Post");
const details = {
        title : "welcome to blog website",
        message : "testing blog is working"
    }
router.get("/",async (req,res)=>{
    try {
       

        let perpage = 4 ;
        let page = req.query.page || 1;
        const data = await Post.aggregate([{$sort : {createdAt : -1}}])
        .skip(perpage * page - perpage)
        .limit(perpage)
        .exec();

        const count = await Post.countDocuments();
        const nextpage = parseInt(page)+1;
        const hasnextpage = nextpage <= Math.ceil(count / perpage)
        res.render('home',{details , data , currentpage : page , nextpage : hasnextpage ? nextpage : null ,  currentroute :'/' });
    } catch (error) {
        console.log(error);
    }
});

// function insertdata(){
//     Post.insertMany([
//         {
//             title : "first Blog",
//             body : "this is the main body of my first blog"
//         },
//         {
//             title : "second Blog",
//             body : "this is the main body of my blog"
//         },
//         {
//             title : "third Blog",
//             body : "this is the main body of my third blog"
//         },
//         {
//             title : "fourth Blog",
//             body : "this is the main body of my fourth blog"
//         },
//     ]);
// }

router.get("/post/:id",async (req,res)=>{
    try {

        const ids = req.params.id;
        const data = await Post.findById({_id : ids})
        const details = {
            title : data.title,
            message : "testing blog is working",
            
        }
        console.log(data);
        res.render('post/post',{details , data , currentroute : `/post/${ids}`} );
    } catch (error) {
        console.log(error);
    }
});
router.get("/about",(req,res)=>{
    res.render('about' , {details , currentroute : `/about`});
});

router.get("/contact",(req,res)=>{
    res.render('contact' , {details , currentroute : `/contact`});
});


router.post("/search",async(req , res)=>{
  try {
      const details = {
          title : "searched result",
          message : "testing blog is working"
      }
      const searchterm = req.body.searchterm;
      const nospeacialterms = searchterm.replace(/[^a-zA-Z0-9]/g,"");

      const data = await Post.find({
        $or:[{ title : {$regex : new RegExp(nospeacialterms,"i")}},
            {body : {$regex : new RegExp(nospeacialterms,"i")}}]
        });
      res.render('search',{details, data})
  } catch (error) {
    console.log(error);
  }
});


module.exports = router;