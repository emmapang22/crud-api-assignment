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

    if (!products) {
      res.status(404).json({ message: "No product found" });
      return;
    }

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
      res.status(404).json({ message: "No product found with id: " + id });
      return;
    }
  } catch (error) {
    console.error(error);
    res.status(500).json(error);
  }
});

productRouter.post("/", async (req, res) => {
  try {
    const product = req.body as ProductDTO;

    if (product) {
      const newProduct: ProductDTO = await createProduct(product);

      res.status(201).json(newProduct);
    } else {
      res.status(400).json({
        message:
          "Body does not contain property name, price, image and category",
      });
      return;
    }
  } catch (error) {
    console.error(error);
    res.status(500).json(error);
  }
});

productRouter.put("/:productid", async (req, res) => {
  try {
    const { productid } = req.params;

    const product = req.body as ProductDTO;

    if (+productid !== product.id) {
      res.status(400).json({ message: "Parameter and body does not match" });
      return;
    }

    const foundProduct = await updateProduct(product);

    if (foundProduct) {
      res.status(200).json(foundProduct);
      return;
    } else {
      res.status(404).json({ message: "Could not find the product" });
      return;
    }
  } catch (error) {
    console.error(error);
    res.status(500).json(error);
    return;
  }
});

productRouter.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const success = await deleteProduct(id);

    if (success) {
      res.status(204).json();
    } else {
      res.status(404).json({ message: "Cannot find product with id: " + id });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error });
  }
});
