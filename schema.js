const Joi = require('joi');
const review = require('./models/review');

module.exports.listingschema = Joi.object({
    listing: Joi.object({
        title: Joi.string().required(),
        description: Joi.string().required(),
        image: Joi.string().uri().allow("", null), 
        location: Joi.string().required(),
        country: Joi.string().required().min(2),
        price: Joi.number().allow("", null)
    }).required()
});

module.exports.reviewSchema = Joi.object({
    review: Joi.object({
        rating: Joi.number().required().min(1).max(10),
        comment: Joi.string().required(),
    }).required()
});
