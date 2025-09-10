const Listing = require("../models/listing.js");
const Review=require("../models/review.js");

module.exports.createreview =async (req, res) => {
    const { id } = req.params;
    const listing = await Listing.findById(id);

    if (!listing) {
        throw new expresserror(404, "Listing not found");
    }

    const newReview = new Review(req.body.review);
    newReview.author=req.user._id;
    await newReview.save();

    listing.reviews.push(newReview._id);   // 👈 store only ObjectId
    await listing.save();
    req.flash("success","New review Created Successfully!");
    res.redirect(`/listings/${listing._id}`);
}

module.exports.deletereview =async (req, res) => {
    const { id, reviewId } = req.params;
    await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
    await Review.findByIdAndDelete(reviewId);
    req.flash("success","Review Deleted Successfully!");
    res.redirect(`/listings/${id}`);
}