import QueryString from "qs";
import { ProductDTO } from "../models/product/ProductDTO.mjs";
import { Product } from "../models/product/ProductSchema.mjs";

export const getProducts = async (
  q:
    | string
    | QueryString.ParsedQs
    | (string | QueryString.ParsedQs)[]
    | undefined,
  sort:
    | string
    | QueryString.ParsedQs
    | (string | QueryString.ParsedQs)[]
    | undefined,
) => {
  const productsFromDb = await Product.find();

  let filteredProducts = [...productsFromDb];

  // Sök produktkategori
  if (q) {
    filteredProducts = filteredProducts.filter((p) =>
      p.category.toLowerCase().startsWith(q as string),
    );
  }

  // Ändra ordning utifrån pris
  if (sort) {
    if ((sort as string) === "asc") {
      filteredProducts.sort((a, b) => {
        if (a.price.toString() < b.price.toString()) return -1;
        if (b.price.toString() < a.price.toString()) return 1;
        return 0;
      });
    } else if ((sort as string) === "desc") {
      filteredProducts.sort((a, b) => {
        if (a.price.toString() < b.price.toString()) return 1;
        if (b.price.toString() < a.price.toString()) return -1;
        return 0;
      });
    }
  }

  return filteredProducts.map((productsFromDb) => {
    return {
      id: productsFromDb.id,
      name: productsFromDb.name,
      price: productsFromDb.price,
      image: productsFromDb.image,
      category: productsFromDb.category,
    } satisfies ProductDTO;
  });
};

export const getProduct = async (id: string) => {
  return await Product.findOne({ id: +id });
};

export const createProduct = async (product: ProductDTO) => {
  const newProduct = {
    id: Date.now(),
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
