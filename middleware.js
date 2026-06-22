const listing=require("./models/listing.js");
const {reviewSchema,listingSchema}=require("./Schema.js");
const review=require("./models/review.js");
const express=require("express");




module.exports.isloggedin=(req,res,next)=>{if(!req.isAuthenticated()){
  req.session.redirectUrl=req.originalUrl;
         req.flash("error","you must be logged in to access the listing!")
       return res.redirect("/login")
    }
    next();
}


module.exports.saveredirectUrl=(req,res,next)=>{
  if(req.session.redirectUrl){
    res.locals.redirectUrl=req.session.redirectUrl;
  }
next();
}


module.exports.isowner=async(req,res,next)=>{
  let{id}=req.params;
    let post=await listing.findById(id);
   if(!post.owner.equals(res.locals.currentUser._id)){
        req.flash("error","you are not owner of this listing!!")
        return res.redirect(`/listings/${id}`)
    }
    next();
}


module.exports.validatereview=(req,res,next)=>{
    let{ error}=reviewSchema.validate(req.body);
    if(error){
        let errMsg=error.details.map((el)=>el.message).join(",");
        throw new ExpressError(400, errMsg);
        }else{
            next();
        }
}; 


module.exports.validatelisting=(req,res,next)=>{
    let{ error}=listingSchema.validate(req.body);
    if(error){
        let errMsg=error.details.map((el)=>el.message).join(",");
        throw new ExpressError(400, errMsg);
        }else{
            next();
        }
};


module.exports.isauthor=async(req,res,next)=>{
  let{id,reviewid}=req.params;
    let rev=await review.findById(reviewid);
   if(!rev.author.equals(res.locals.currentUser._id)){
        req.flash("error","you are not author of this review!!")
        return res.redirect(`/listings/${id}`)
    }
    next();
}