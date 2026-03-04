import { InferSchemaType } from "mongoose";
import { OrderItemDTO } from "./OrderItemDTO.mjs";
import { orderItemSchema } from "./OrderItemSchema.mjs";

type OrderItemFromDb = InferSchemaType<typeof orderItemSchema>;

export const convertDbOrderItemToDto = (
  orderItem: OrderItemFromDb,
): OrderItemDTO => {
  return {
    orderItemId: orderItem.orderItemId,
    quantity: orderItem.quantity,
    product: orderItem.product,
  } satisfies OrderItemDTO;
};
