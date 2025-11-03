import Product from "../models/Product.js";

export async function getProducts(_req, res, next) {
  try {
    const products = await Product.find().lean();
    res.json(products);
  } catch (error) {
    next(error);
  }
}

export async function createProduct(req, res, next) {
  try {
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (error) {
    next(error);
  }
}
