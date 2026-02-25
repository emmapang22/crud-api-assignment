import { ProductDTO } from "../product/ProductDTO.mjs";

export type OrderItemDTO = {
  orderItemId: number;
  quantity: number;
  product: ProductDTO[];
};

export type OrderType = {
  orderItemId: string;
  quantity: string;
  product: string;
};
