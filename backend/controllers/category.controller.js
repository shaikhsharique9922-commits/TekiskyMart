import Category from "../models/category.model.js";

export const addCategory = async (req, res) => {
  res.json(await Category.create(req.body));
};

export const getCategories = async (req, res) => {
  res.json(await Category.find());
};
