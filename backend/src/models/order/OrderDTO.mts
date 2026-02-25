import { CustomerDTO } from "../customer/CustomerDTO.mjs";
import { OrderItemDTO } from "../orderItem/OrderItemDTO.mjs";

export type OrderDTO = {
  orderId: number;
  orderCreationDate: Date;
  customer: CustomerDTO[];
  products: OrderItemDTO[];
};

export type OrderType = {
  orderId: number;
  orderCreationDate: Date;
  customerId: string;
  products: OrderItemDTO[];
};
