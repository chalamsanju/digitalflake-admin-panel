const SubCategory = require("../models/SubCategory");

exports.getAll = async (req, res) => {
  res.json(await SubCategory.find());
};

exports.create = async (req, res) => {
  res.json(await new SubCategory(req.body).save());
};
