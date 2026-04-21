const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema({
user: String,
rating: Number
});

const productSchema = new mongoose.Schema({
name: String,
price: Number,
stock: Number,
category: String,
reviews: [reviewSchema] // Nested Schema
});

module.exports = mongoose.model("Product", productSchema);
