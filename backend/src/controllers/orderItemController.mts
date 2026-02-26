import {
  OrderItemDTO,
  OrderItemType,
} from "../models/orderItem/OrderItemDTO.mjs";
import { OrderItem } from "../models/orderItem/OrderItemSchema.mjs";
import { ProductDTO } from "../models/product/ProductDTO.mjs";
import { Product } from "../models/product/ProductSchema.mjs";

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

export const createOrderItem = async (orderItem: OrderItemType) => {
  const theProduct: ProductDTO[] = await Product.find({
    id: +orderItem.product,
  });

  const newOrderItem: OrderItemDTO = {
    orderItemId: orderItem.orderItemId,
    quantity: +orderItem.quantity,
    product: theProduct,
  };

  const createdOrderItem = await OrderItem.create(newOrderItem);

  return {
    orderItemId: createdOrderItem.orderItemId,
    quantity: createdOrderItem.quantity,
    product: theProduct,
  } satisfies OrderItemDTO;
};

export const updateOrderItem = async (orderItem: OrderItemType) => {
  const theProduct: ProductDTO[] = await Product.find({
    id: +orderItem.product,
  });

  const newOrderItem: OrderItemDTO = {
    orderItemId: +orderItem.orderItemId,
    quantity: +orderItem.quantity,
    product: theProduct,
  };

  await OrderItem.findOneAndUpdate(
    { orderItemId: +orderItem.orderItemId },
    newOrderItem,
  );

  return newOrderItem;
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
