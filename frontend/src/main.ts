import type { Product } from "./models/Product";
import {
  createProduct,
  getProducts,
  updateProduct,
} from "./services/productService";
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

    let image = (document.getElementById("image-url") as HTMLInputElement)
      .value;

    if (!image) {
      image = "https://placehold.co/400";
    }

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
    (document.getElementById("image-url") as HTMLInputElement).value = "";

    const products = await getProducts();

    createProductHtml(products);
  });

document
  .getElementById("updateProductForm")
  ?.addEventListener("submit", async (e) => {
    e.preventDefault();

    const updateForm = document.getElementById("updateProductForm");
    const productId = updateForm?.getAttribute("data-product-id");

    if (!productId) {
      console.error("No product ID found");
      return;
    }

    const productNameText = (
      document.getElementById("update-product-name") as HTMLInputElement
    ).value;

    const priceText = (
      document.getElementById("update-product-price") as HTMLInputElement
    ).value;

    let image = (
      document.getElementById("update-image-url") as HTMLInputElement
    ).value;

    if (!image) {
      image = "https://placehold.co/400";
    }

    const categoryText = (
      document.getElementById("update-product-category") as HTMLSelectElement
    ).value;

    const updatedProduct: Product = {
      productNameText,
      priceText,
      image,
      categoryText,
    };

    const success = await updateProduct(+productId, updatedProduct);

    if (success) {
      (
        document.getElementById("update-product-name") as HTMLInputElement
      ).value = "";

      (
        document.getElementById("update-product-price") as HTMLInputElement
      ).value = "";

      (document.getElementById("update-image-url") as HTMLInputElement).value =
        "";

      (
        document.getElementById("update-product-category") as HTMLSelectElement
      ).value = "";

      updateForm?.removeAttribute("data-product-id");

      const modal = document.getElementById("updateModal");
      if (modal) {
        modal.classList.remove("open");
        modal.setAttribute("aria-hidden", "true");
      }

      const products = await getProducts();
      createProductHtml(products);
    } else {
      console.error("Could not update product");
    }
  });

const products = await getProducts();

createProductHtml(products);
