const router = require("express").Router();
const SubCategory = require("../models/SubCategory");
const auth = require("../middleware/auth");

router.get("/", auth, async (req, res) => {
  const data = await SubCategory.find({ userId: req.userId });
  res.json(data);
});

router.post("/", auth, async (req, res) => {
  const sub = new SubCategory({
    name: req.body.name,
    categoryId: req.body.categoryId, // 🔥 IMPORTANT
    userId: req.userId
  });
  await sub.save();
  res.json(sub);
});

router.delete("/:id", auth, async (req, res) => {
  await SubCategory.deleteOne({ _id: req.params.id, userId: req.userId });
  res.json({ message: "Deleted" });
});

module.exports = router;
