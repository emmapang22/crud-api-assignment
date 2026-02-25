import { OrderItemDTO } from "../models/orderItem/OrderItemDTO.mjs";
import { OrderItem } from "../models/orderItem/OrderItemSchema.mjs";

export const getOrderItems = async () => {
  const orderItemsFromDb = await OrderItem.find();

  const dtos: OrderItemDTO[] = orderItemsFromDb.map((orderItemsFromDb) => {
    return {
      orderItemId: orderItemsFromDb.orderItemId,
      quantity: orderItemsFromDb.quantity,
      product: orderItemsFromDb.product,
    } satisfies OrderItemDTO;
  });

  return dtos;
};

export const getOrderItem = async (id: string) => {
  return await OrderItem.findOne({ orderItemId: +id });
};

export const createOrderItem = async (orderItem: OrderItemDTO) => {
  const newOrderItem = {
    orderItemId: orderItem.orderItemId,
    quantity: orderItem.quantity,
    product: orderItem.product,
  };

  const createdOrderItem = await OrderItem.create(newOrderItem);

  return {
    orderItemId: createdOrderItem.orderItemId,
    quantity: createdOrderItem.quantity,
    product: orderItem.product,
  } satisfies OrderItemDTO;
};
