import { CustomerDTO } from "../customer/CustomerDTO.mjs";
import { Products } from "./Products.mjs";

export type OrderDTO = {
  orderId: number;
  orderPlacedDate: number;
  customer: CustomerDTO[];
  products: Products[];
};
