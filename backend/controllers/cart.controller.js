import Cart from "../models/cart.model.js";

export const getCart = async (req, res) => {
  const cart = await Cart.findOne({ user: req.user.id })
    .populate("items.product");

  res.json(cart || { items: [] });
};

export const addToCart = async (req, res) => {
  let cart = await Cart.findOne({ user: req.user.id });
  if (!cart) cart = await Cart.create({ user: req.user.id, items: [] });

  const { product, quantity } = req.body;

  cart.items.push({ product, quantity });
  await cart.save();

  res.json(cart);
};
