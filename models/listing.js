const mongoose= require("mongoose");
const Review = require("./review.js");
const schema= mongoose.Schema;

const listingschema = new schema({
    title:{
        type:String,
        required:true,
    },
    description:String,
    image:{
       url:String,
       filename:String,
    },
    price:Number,
    location:String,
    country:String,
    reviews: [
        {
            type:schema.Types.ObjectId,
            ref:"Review",
        },
    ],
    owner:{
        type:schema.Types.ObjectId,
        ref:"User"
    }
});

listingschema.post("findOneAndDelete",async(listing)=>{
    if(listing){
    await Review.deleteMany({_id :{$in: listing.reviews}})
    }
});

const listing= mongoose.model("listing",listingschema);
module.exports=listing;

