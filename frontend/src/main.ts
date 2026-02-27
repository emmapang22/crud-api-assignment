import type { Product } from "./models/Product";
import { createProduct, getProducts } from "./services/productService";
import "./style.css";
import { createProductHtml } from "./utils/createProductHtml";

document
  .getElementById("createProductForm")
  ?.addEventListener("submit", async (e) => {
    e.preventDefault();

    const productNameText = (
      document.getElementById("product-name") as HTMLInputElement
    ).value;

    const priceText = (
      document.getElementById("product-price") as HTMLInputElement
    ).value;

    const categoryText = (
      document.getElementById("product-category") as HTMLSelectElement
    ).value;

    const image = "No image";

    const product: Product = {
      productNameText,
      priceText,
      image,
      categoryText,
    };

    await createProduct(product);

    (document.getElementById("product-name") as HTMLInputElement).value = "";
    (document.getElementById("product-price") as HTMLInputElement).value = "";
    (document.getElementById("product-category") as HTMLInputElement).value =
      "";

    const products = await getProducts();

    createProductHtml(products);
  });

const products = await getProducts();

createProductHtml(products);
