import express from "express";
import { ProductDTO } from "../models/ProductDTO.mjs";
import {
  createProduct,
  getProducts,
} from "../controllers/productController.mjs";
import { PostProductType } from "../models/PostProductType.mjs";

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

    const product: PostProductType = { name, price, image, category };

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
