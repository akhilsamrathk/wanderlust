const Listing=require("../models/listing");

// module.exports.index=async (req,res)=>{
//     const alllistings=await Listing.find({});
//     res.render("./listings/index.ejs",{alllistings});
//  }
module.exports.index = async (req, res) => {
  const { q } = req.query;
  let alllistings = [];

  if (q && q.trim() !== "") {
    // Search across title, description, and location
    alllistings = await Listing.find({
      $or: [
        { title: new RegExp(q, "i") },
        { description: new RegExp(q, "i") },
        { location: new RegExp(q, "i") }
      ]
    });
  } else {
    // Show all listings if no search query
    alllistings = await Listing.find({});
  }

  res.render("./listings/index.ejs", { alllistings, q });
};


 module.exports.rendernewform=(req,res)=>{
     res.render("listings/new.ejs");
 }

 module.exports.showlisting=async (req,res)=>{
     let {id}=req.params;
     const listing= await Listing.findById(id).
         populate({path:"reviews",
             populate:{
             path:"author",
          },
     }).
     populate("owner");
     if(!listing){
          req.flash("error","Listing Does Not Exist!");
          res.redirect("/listings");
    
     }
     res.render("listings/show.ejs",{listing});
 }

 module.exports.createlisting=async (req,res,next)=>{
    let url=req.file.path;
    let filename=req.file.filename;
     const newListing=new Listing(req.body.listing);
     newListing.owner=req.user._id;
      newListing.image={url,filename};
     await newListing.save();
     req.flash("success","new listing created Successfully!");
     res.redirect("/listings");
 }

 module.exports.rendereditform=async (req,res)=>{
     let {id}=req.params;
     const listing= await Listing.findById(id);
       if(!listing){
          req.flash("error","Listing Does Not Exist!");
          res.redirect("/listings");
    
     }
     let originalimageurl=listing.image.url;
     originalimageurl= originalimageurl.replace("/upload","/upload/h_300,w_250")
     res.render("listings/edit.ejs",{listing,originalimageurl});
 }

 module.exports.updatelisting=async(req,res)=>{
     let {id}=req.params;
     let listing =await Listing.findByIdAndUpdate(id,{ ...req.body.listing });
    
    if(typeof req.file !=="undefined"){
        let url=req.file.path;
        let filename=req.file.filename;
        listing.image={url,filename};
        await listing.save();
    }
        req.flash("success","Listing Updated Successfully!");
        res.redirect(`/listings/${id}`);
 }

 module.exports.deletelisting=async(req,res)=>{
     let {id}=req.params;
     let deletedlisting=await Listing.findByIdAndDelete(id);
     console.log(deletedlisting);
     req.flash("success","Listing Deleted Successfully!");
     res.redirect("/listings");
 }