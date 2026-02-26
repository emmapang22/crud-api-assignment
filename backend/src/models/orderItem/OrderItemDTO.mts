import { ProductDTO } from "../product/ProductDTO.mjs";

export type OrderItemDTO = {
  orderItemId: number;
  quantity: number;
  product: ProductDTO[];
};

export type OrderItemType = {
  orderItemId: number;
  quantity: string;
  product: string;
};
