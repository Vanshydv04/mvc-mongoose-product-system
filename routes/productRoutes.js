const express = require("express");
const router = express.Router();
const controller = require("../controllers/productController");

router.post("/", controller.createProduct);
router.get("/", controller.getProducts);
router.put("/:id", controller.updateStock);
router.delete("/:id", controller.deleteProduct);
router.get("/aggregate", controller.getAvgRating);

module.exports = router;
