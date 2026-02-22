import { ProductDTO } from "../models/ProductDTO.mjs";
import { Product } from "../models/ProductSchema.mjs";

export const getProducts = async () => {
  const productsFromDb = await Product.find();

  const dtos: ProductDTO[] = productsFromDb.map((productsFromDb) => {
    return {
      id: productsFromDb.id,
      name: productsFromDb.name,
      price: productsFromDb.price,
      image: productsFromDb.image,
      category: productsFromDb.category,
    } satisfies ProductDTO;
  });
  return dtos;
};
