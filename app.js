const express=require("express");
const app=express();
const mongoose=require("mongoose");
const path=require("path");
const methodOverride=require("method-override");
const ejsmate=require("ejs-mate");
const reviews=require("./routes/review.js");
const listings=require("./routes/listing.js");
const users=require("./routes/users.js");
const session=require("express-session");
const flash=require("connect-flash");
const passport=require("passport");
const Localstrategy=require("passport-local");
const user=require("./models/user.js");
const multer=require("multer");
const upload=multer({dest:'uploads/'})

const sessionoptions=
{secret:"superone",
    resave:false,
    saveUninitialized:true,
    cookie:{
        expires:Date.now()+7*24*60*60*1000,
        maxAge:7*24*60*60*1000,
    }
}


main()
.then((res)=>{
    console.log("connected succesfully");
})
.catch((err)=>console.log(err));
async function main(){
   await mongoose.connect("mongodb://127.0.0.1:27017/wanderlust");
}

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "/views"));
app.use(express.static(path.join(__dirname,"public")));
app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));
app.engine("ejs",ejsmate);

app.use(session(sessionoptions));
app.use(flash());
app.use(passport.initialize());
app.use(passport.session());
passport.use(new Localstrategy(user.authenticate()));
passport.serializeUser(user.serializeUser());
passport.deserializeUser(user.deserializeUser());


app.use((req,res,next)=>{
res.locals.success=req.flash("success");
res.locals.error=req.flash("error");
res.locals.currentUser=req.user;
next();
})




app.use("/listings",listings);
app.use("/listings/:id/reviews",reviews)
app.use("/",users);

//root route
// app.get("/",(req,res)=>{
    
//     res.send("welcome to root page")
// })




// app.get("/demo", async(req,res)=>{
    

//         let saveduser= await user.register(new user({
//         email:"nishant@gmail.com",
//         username:"nishant",
//         }),"password");
//         res.send(saveduser);
//     })

 



//privacy route
app.get("/privacy",(req,res)=>{
    res.render("privacy.ejs");
})

//help
app.get("/help",(req,res)=>{
    res.render("help.ejs");
})



app.use((err,req,res,next)=>{
    let{status=500, message="something went wrong"}=Error;
    if(err){res.status(status).render("error.ejs",{message})
        console.log(err);}
    
    next();
});

//listening
app.listen(3000,()=>{
    console.log("listening on port 3000")
})

