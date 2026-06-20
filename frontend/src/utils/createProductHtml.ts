import type { ProductResponse } from "../models/ProductResponse";
import { deleteProduct, getProducts } from "../services/productService";

export const createProductHtml = (products: ProductResponse[]) => {
  const productSection = document.getElementById("productSection");
  const updateForm = document.getElementById("updateProductForm");

  if (productSection) {
    productSection.innerHTML = "";
  }

  products.forEach((product) => {
    const productContainer = document.createElement("div");
    const imageContainer = document.createElement("div");
    const image = document.createElement("img");
    const productDetails = document.createElement("div");
    const productTitle = document.createElement("h4");
    const price = document.createElement("p");
    const category = document.createElement("p");
    const buttonsContainer = document.createElement("div");
    const updateProductBtn = document.createElement("div");
    const updateProductText = document.createElement("p");
    const deleteProductBtn = document.createElement("div");
    const deleteProductText = document.createElement("p");

    productContainer.className = "product-container";
    imageContainer.className = "image-container";
    image.src = product.image;
    image.alt = product.name;
    image.className = "product-image";
    image.onerror = () => {
      image.onerror = null;
      image.src = "https://placehold.co/400";
    };

    productDetails.className = "product-details";
    productTitle.textContent = product.name;
    price.innerHTML = `${product.price} kr`;
    price.className = "product-price";
    category.textContent = product.category;
    category.className = "product-category";
    buttonsContainer.className = "buttons-container";
    updateProductBtn.className = "update-product-btn";

    updateProductBtn.addEventListener("click", async () => {
      const nameInput = document.getElementById(
        "update-product-name",
      ) as HTMLInputElement;

      const priceInput = document.getElementById(
        "update-product-price",
      ) as HTMLInputElement;

      const imageInput = document.getElementById(
        "update-image-url",
      ) as HTMLInputElement;

      const categorySelect = document.getElementById(
        "update-product-category",
      ) as HTMLSelectElement;

      if (nameInput && priceInput && imageInput && categorySelect) {
        nameInput.value = product.name;
        priceInput.value = product.price.toString();
        imageInput.value = product.image;
        categorySelect.value = product.category;
      }

      if (updateForm) {
        updateForm.setAttribute("data-product-id", product.id.toString());
      }

      const modal = document.getElementById("updateModal");
      if (modal) {
        modal.classList.add("open");
        modal.setAttribute("aria-hidden", "false");

        if (!modal.dataset.listenerAttached) {
          modal.addEventListener("click", (e) => {
            if (e.target === modal) {
              modal.classList.remove("open");
              modal.setAttribute("aria-hidden", "true");
              updateForm?.removeAttribute("data-product-id");
            }
          });

          const handleKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
              modal.classList.remove("open");
              modal.setAttribute("aria-hidden", "true");
              updateForm?.removeAttribute("data-product-id");
            }
          };

          window.addEventListener("keydown", handleKey);

          modal.dataset.listenerAttached = "true";
        }
      }
    });

    updateProductText.innerHTML = "Uppdatera produkt";
    deleteProductBtn.className = "delete-product-btn";

    deleteProductBtn.addEventListener("click", async () => {
      if (confirm("Radera produkt") === false) {
        return;
      }

      const success = await deleteProduct(product.id);

      if (success) {
        const products = await getProducts();

        createProductHtml(products);
      } else {
        console.error("Could not find and delete product");
      }
    });

    deleteProductText.innerHTML = "Ta bort produkt";

    deleteProductBtn.appendChild(deleteProductText);
    updateProductBtn.appendChild(updateProductText);
    buttonsContainer.append(updateProductBtn, deleteProductBtn);
    productDetails.append(category, productTitle, price);
    imageContainer.appendChild(image);
    productContainer.append(imageContainer, productDetails, buttonsContainer);
    productSection?.appendChild(productContainer);
  });
};
