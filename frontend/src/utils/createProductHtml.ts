import type { ProductResponse } from "../models/ProductResponse";

export const createProductHtml = (products: ProductResponse[]) => {
  const productSection = document.getElementById("productSection");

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

    productDetails.append(category, productTitle, price);
    imageContainer.appendChild(image);
    productContainer.append(imageContainer, productDetails);
    productSection?.appendChild(productContainer);
  });
};
