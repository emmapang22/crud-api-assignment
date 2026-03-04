import { convertDbOrderItemToDto } from "../models/orderItem/convertDbOrderItemToDto.mjs";
import { OrderItemDTO } from "../models/orderItem/OrderItemDTO.mjs";
import { OrderItem } from "../models/orderItem/OrderItemSchema.mjs";
import { ProductDTO } from "../models/product/ProductDTO.mjs";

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

export const createOrderItem = async (
  quantity: string,
  product: ProductDTO[],
) => {
  const newOrderItem: OrderItemDTO = {
    orderItemId: Date.now(),
    quantity: +quantity,
    product: product,
  };

  const createdOrderItem = await OrderItem.create(newOrderItem);

  return convertDbOrderItemToDto(createdOrderItem);
};

export const updateOrderItem = async (orderItem: OrderItemDTO) => {
  await OrderItem.findOneAndUpdate(
    { orderItemId: +orderItem.orderItemId },
    orderItem,
  );

  return orderItem;
};

export const deleteOrderItem = async (id: string) => {
  const deletedOrderItem = await OrderItem.findOneAndDelete({
    orderItemId: +id,
  });

  if (deletedOrderItem) {
    return true;
  }

  return false;
};
