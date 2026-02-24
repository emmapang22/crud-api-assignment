import { convertDbOrderToDto } from "../models/order/convertDbOrderToDto.mjs";
import { Order } from "../models/order/OrderSchema.mjs";

export const getOrders = async () => {
  const ordersFromDb = await Order.find();

  return ordersFromDb.map((ordersFromDb) => convertDbOrderToDto(ordersFromDb));
};
