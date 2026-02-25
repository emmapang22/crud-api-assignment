import { ProductDTO } from "../product/ProductDTO.mjs";

export type OrderItemDTO = {
  orderItemId: number;
  quantity: number;
  product: ProductDTO[];
};
