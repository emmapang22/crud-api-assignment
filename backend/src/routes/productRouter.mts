import express from "express";
import { ProductDTO } from "../models/product/ProductDTO.mjs";
import {
  createProduct,
  deleteProduct,
  getProduct,
  getProducts,
  updateProduct,
} from "../controllers/productController.mjs";

export const productRouter = express.Router();

productRouter.get("/", async (req, res) => {
  try {
    const { q, sort } = req.query;
    const products: ProductDTO[] = await getProducts(q, sort);

    res.status(200).json(products);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error });
  }
});

productRouter.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const foundProduct = await getProduct(id);

    if (foundProduct) {
      res.status(200).json(foundProduct);
    } else {
      res.status(400).json({ message: "No product found with id: " + id });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json(error);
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

productRouter.put("/:productid", async (req, res) => {
  try {
    const { productid } = req.params;
    const { id, name, price, image, category } = req.body;

    const product: ProductDTO = { id, name, price, image, category };

    if (+productid !== id) {
      res.status(400).json({ message: "Parameter and body does not match" });
      return;
    }

    const foundProduct = await updateProduct(product);

    if (foundProduct) {
      res.status(200).json(foundProduct);
    } else {
      res.status(404).json({ message: "Could not find the product" });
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
