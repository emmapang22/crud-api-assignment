import express from "express";
import { ProductDTO } from "../models/ProductDTO.mjs";
import {
  createProduct,
  deleteProduct,
  getProducts,
} from "../controllers/productController.mjs";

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

productRouter.post("/", async (req, res) => {
  try {
    const { name, price, image, category } = req.body;

    const id = Date.now();

    const product: ProductDTO = { id, name, price, image, category };

    if (name && price && image && category) {
      const newProduct: ProductDTO = await createProduct(product);

      res.status(201).json(newProduct);
    } else {
      res.status(400).json({
        message:
          "Body does not contain property name, price, image and category",
      });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json(error);
  }
});

productRouter.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const success = await deleteProduct(id);

    if (success) {
      res.status(204).json();
    } else {
      res.status(400).json({ message: "Cannot find product with id: " + id });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error });
  }
});
