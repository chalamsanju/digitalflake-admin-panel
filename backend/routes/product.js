const router = require("express").Router();
const Product = require("../models/Product");
const auth = require("../middleware/auth");

router.get("/", auth, async (req, res) => {
  const data = await Product.find({ userId: req.userId });
  res.json(data);
});

router.post("/", auth, async (req, res) => {
  const product = new Product({
    name: req.body.name,
    price: req.body.price,
    categoryId: req.body.categoryId, // 🔥 IMPORTANT
    userId: req.userId
  });
  await product.save();
  res.json(product);
});

router.delete("/:id", auth, async (req, res) => {
  await Product.deleteOne({ _id: req.params.id, userId: req.userId });
  res.json({ message: "Deleted" });
});

module.exports = router;
