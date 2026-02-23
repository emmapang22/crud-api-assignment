import { ProductDTO } from "../models/product/ProductDTO.mjs";
import { Product } from "../models/product/ProductSchema.mjs";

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

export const getProduct = async (id: string) => {
  return await Product.findOne({ id: +id });
};

export const createProduct = async (product: ProductDTO) => {
  const newProduct = {
    id: product.id,
    name: product.name,
    price: product.price,
    image: product.image,
    category: product.category,
  };

  const createdProduct = await Product.create(newProduct);

  return {
    id: createdProduct.id,
    name: createdProduct.name,
    price: createdProduct.price,
    image: createdProduct.image,
    category: createdProduct.category,
  } satisfies ProductDTO;
};

export const updateProduct = async (product: ProductDTO) => {
  await Product.findOneAndUpdate({ id: product.id }, product);

  return product;
};

export const deleteProduct = async (id: string) => {
  const deletedProduct = await Product.findOneAndDelete({ id: +id });

  if (deletedProduct) {
    return true;
  }

  return false;
};
