import axios from "axios";
import type { ProductResponse } from "../models/ProductResponse";
import type { Product } from "../models/Product";

const BASE_URL = "http://localhost:3000/";

export const getProducts = async () => {
  try {
    const response = await axios.get<ProductResponse[]>(`${BASE_URL}products`);

    return response.data;
  } catch (error) {
    console.error("Could not get data from api", error);

    return [];
  }
};

export const createProduct = async (product: Product) => {
  try {
    const response = await axios.post(`${BASE_URL}products`, {
      name: product.productNameText,
      price: product.priceText,
      image: product.image,
      category: product.categoryText,
    });

    return response.data;
  } catch (error) {
    console.error("Could not create product: ", error);

    return;
  }
};

export const updateProduct = async (id: number, product: Product) => {
  try {
    const response = await axios.put(`${BASE_URL}products/${id}`, {
      id: id,
      name: product.productNameText,
      price: +product.priceText,
      image: product.image,
      category: product.categoryText,
    });

    return response.data;
  } catch (error) {
    console.error("Could not update product: ", error);

    return;
  }
};

export const deleteProduct = async (id: number) => {
  try {
    const response = await axios.delete(`${BASE_URL}products/${id}`);

    return response;
  } catch (error) {
    console.error("Could not delete product: ", error);
    return false;
  }
};
