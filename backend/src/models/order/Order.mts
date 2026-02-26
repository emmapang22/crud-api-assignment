import { CustomerDTO } from "../customer/CustomerDTO.mjs";
import { OrderItemDTO } from "../orderItem/OrderItemDTO.mjs";

export type OrderDTO = {
  orderId: number;
  orderCreatedAt: Date;
  customer: CustomerDTO[];
  products: OrderItemDTO[];
};

export type OrderType = {
  orderId: number;
  orderCreatedAt: Date;
  customer: string;
  products: OrderItemDTO[];
};

export type OrderUpdateType = {
  orderId: string;
  customer: string;
  products: OrderItemDTO[];
};
