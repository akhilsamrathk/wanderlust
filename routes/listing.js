const express= require("express");
const router= express.Router();
const wrapasync=require("../utils/wrapasync.js");
const listingcontroller = require("../controller/listings.js");
const multer  = require('multer')
const {storage}=require("../cloudconfig.js")
const upload = multer({ storage })

const Listing = require("../models/listing");
const{isLoggedIn,isowner,validatelisting}=require("../middleware.js");  

router.route("/")
//index route
.get(wrapasync(listingcontroller.index))
//create route
.post(isLoggedIn,upload.single('listing[image]'),validatelisting,wrapasync(listingcontroller.createlisting));

 //new route
router.get("/new",isLoggedIn,listingcontroller.rendernewform);

router.route("/:id")
 //show route
 .get(wrapasync(listingcontroller.showlisting))
 //update route
 .put(isLoggedIn,isowner,upload.single('listing[image]'),validatelisting, wrapasync(listingcontroller.updatelisting))
 //delete route
 .delete(isowner,isLoggedIn,wrapasync(listingcontroller.deletelisting));


//edit route
router.get("/:id/edit", isLoggedIn,isowner,wrapasync(listingcontroller.rendereditform));


module.exports= router;