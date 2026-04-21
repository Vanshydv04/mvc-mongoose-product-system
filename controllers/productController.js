const Product = require("../models/Product");

// CREATE
exports.createProduct = async (req, res) => {
const product = await Product.create(req.body);
res.json(product);
};

// READ
exports.getProducts = async (req, res) => {
const products = await Product.find();
res.json(products);
};

// UPDATE STOCK
exports.updateStock = async (req, res) => {
const product = await Product.findByIdAndUpdate(
req.params.id,
{ stock: req.body.stock },
{ new: true }
);
res.json(product);
};

// DELETE
exports.deleteProduct = async (req, res) => {
await Product.findByIdAndDelete(req.params.id);
res.json({ message: "Product Deleted" });
};

// AGGREGATION (Average Rating)
exports.getAvgRating = async (req, res) => {
const result = await Product.aggregate([
{ $unwind: "$reviews" },
{ $group: { _id: "$name", avgRating: { $avg: "$reviews.rating" } } }
]);
res.json(result);
};
