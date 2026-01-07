const Product = require("../models/Product");

exports.getAll = async (req, res) => {
  res.json(await Product.find());
};

exports.create = async (req, res) => {
  res.json(await new Product(req.body).save());
};
