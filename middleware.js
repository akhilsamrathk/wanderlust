const Listing=require("./models/listing")
const expresserror=require("./utils/expresserror.js");
const Review=require("./models/review");
const {listingschema,reviewSchema}= require("./schema.js");

module.exports.isLoggedIn=(req,res,next)=>{
    req.session.redirectUrl=req.originalUrl;
    if(!req.isAuthenticated()){
        req.flash("error","Login to Add Listings!");
        return res.redirect('/login');
    }
    next();
}


module.exports.saveredirecturl=(req,res,next)=>{
    if(req.session.redirectUrl){
        res.locals.redirectUrl=req.session.redirectUrl;
    }
    next();
}

module.exports.isowner=async(req,res,next)=>{
     let {id}=req.params;
    let listing=await Listing.findById(id);
    if (!listing.owner.equals(res.locals.curuser._id)) {
    req.flash("error", "Only Owner Can Edit");
    return res.redirect(`/listings/${id}`);
    }
    next();
}

module.exports.validatelisting=(req,res,next)=>{
    let {error}=listingschema.validate(req.body); 
    if(error){
        let errmsg =   error.details.map((el)=>el.message).join(",");
        throw new expresserror(400,errmsg);
    }else{
        next();
    }
}

module.exports.validateReview=(req,res,next)=>{
    let {error}=reviewSchema.validate(req.body); 
    if(error){
        let errmsg =   error.details.map((el)=>el.message).join(",");
        console.log("error");
        throw new expresserror(400,errmsg);
        
    }else{
        next();
    }
}


module.exports.isrevauthor=async(req,res,next)=>{
     let {id,reviewId}=req.params;
    let review=await Review.findById(reviewId);
    if (!review.author.equals(res.locals.curuser._id)) {
    req.flash("error", "Only Author can Delete");
    return res.redirect(`/listings/${id}`);
    }
    next();
}
