import { InferSchemaType } from "mongoose";
import { OrderDTO } from "./OrderDTO.mjs";
import { orderSchema } from "./OrderSchema.mjs";

type OrderFromDb = InferSchemaType<typeof orderSchema>;

export const convertDbOrderToDto = (order: OrderFromDb): OrderDTO => {
  return {
    orderId: order.orderId,
    orderCreatedAt: order.orderCreatedAt,
    customer: order.customer,
    products: order.products,
  } satisfies OrderDTO;
};
