const router = require("express").Router();
const Category = require("../models/Category");
const SubCategory = require("../models/SubCategory");
const Product = require("../models/Product");
const auth = require("../middleware/auth");

// GET
router.get("/", auth, async (req, res) => {
  const data = await Category.find({ userId: req.userId });
  res.json(data);
});

// POST
router.post("/", auth, async (req, res) => {
  const category = new Category({
    name: req.body.name,
    userId: req.userId
  });
  await category.save();
  res.json(category);
});

// DELETE (🔥 CASCADE DELETE 🔥)
router.delete("/:id", auth, async (req, res) => {
  const { id } = req.params;

  await SubCategory.deleteMany({ categoryId: id, userId: req.userId });
  await Product.deleteMany({ categoryId: id, userId: req.userId });
  await Category.deleteOne({ _id: id, userId: req.userId });

  res.json({ message: "Category & related data deleted" });
});

module.exports = router;
