import type { ProductResponse } from "../models/ProductResponse";

export const createProductHtml = (products: ProductResponse[]) => {
  const productSection = document.getElementById("productSection");

  if (productSection) {
    productSection.innerHTML = "";
  }

  products.forEach((product) => {
    const productContainer = document.createElement("div");
    const image = document.createElement("img");
    const productTitle = document.createElement("h4");
    const price = document.createElement("p");
    const category = document.createElement("p");

    productContainer.id = "productContainer";
    image.src = product.image;
    console.log(product.image);
    productTitle.textContent = product.name;
    price.innerHTML = product.price;
    category.textContent = product.category;

    productContainer.append(image, productTitle, price, category);
    productSection?.appendChild(productContainer);
  });
};
