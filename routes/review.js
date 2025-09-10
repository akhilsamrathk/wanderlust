const express= require("express");
const router= express.Router({mergeParams:true});
const wrapasync=require("../utils/wrapasync.js");
const expresserror=require("../utils/expresserror.js");
const Review=require("../models/review.js");
const Listing = require("../models/listing.js");
const {validateReview, isLoggedIn,isrevauthor}=require("../middleware.js");
const reviewcontroller=require("../controller/reviews.js");

router.post("/",isLoggedIn, validateReview, wrapasync(reviewcontroller.createreview));
router.delete("/:reviewId",isLoggedIn,isrevauthor, wrapasync(reviewcontroller.deletereview));
module.exports=router;
