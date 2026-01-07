const Category = require("../models/Category");

exports.getAll = async (req, res) => {
  res.json(await Category.find());
};

exports.create = async (req, res) => {
  res.json(await new Category(req.body).save());
};
