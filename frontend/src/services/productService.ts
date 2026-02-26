import type { ProductResponse } from "../models/ProductResponse";
import { get } from "./serviceBase";

const BASE_URL = "http://localhost:3000/";

export const getProducts = async () => {
  try {
    const response = await get<ProductResponse[]>(`${BASE_URL}products`);

    return response;
  } catch (error) {
    console.error("Could not get data from api");

    return [];
  }
};
