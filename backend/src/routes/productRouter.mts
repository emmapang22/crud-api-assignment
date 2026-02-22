import express from "express";
import { ProductDTO } from "../models/ProductDTO.mjs";
import { getProducts } from "../controllers/productController.mjs";

export const productRouter = express.Router();

productRouter.get("/", async (_, res) => {
  try {
    const products: ProductDTO[] = await getProducts();

    res.status(200).json(products);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error });
  }
});
