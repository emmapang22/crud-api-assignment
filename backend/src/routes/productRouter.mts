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
      return res.status(404).json({ message: "No product found" });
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

    if (!foundProduct) {
      return res
        .status(404)
        .json({ message: "No product found with id: " + id });
    }

    res.status(200).json(foundProduct);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error });
  }
});

productRouter.post("/", async (req, res) => {
  try {
    const product = req.body as ProductDTO;

    if (!product) {
      return res.status(400).json({
        message:
          "Body does not contain property name, price, image and category",
      });
    }

    const newProduct: ProductDTO = await createProduct(product);

    res.status(201).json(newProduct);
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
      return res
        .status(400)
        .json({
          message: "Product ID in the parameter and body does not match",
        });
    }

    const foundProduct = await updateProduct(product);

    if (!foundProduct) {
      return res.status(404).json({ message: "Could not find the product" });
    }

    res.status(200).json(foundProduct);
  } catch (error) {
    console.error(error);
    res.status(500).json(error);
  }
});

productRouter.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const success = await deleteProduct(id);

    if (!success) {
      return res
        .status(404)
        .json({ message: "Cannot find product with id: " + id });
    }

    res.status(204).json();
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error });
  }
});
