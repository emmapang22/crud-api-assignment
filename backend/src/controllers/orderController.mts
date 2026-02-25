import { CustomerDTO } from "../models/customer/CustomerDTO.mjs";
import { Customer } from "../models/customer/CustomerSchema.mjs";
import { convertDbOrderToDto } from "../models/order/convertDbOrderToDto.mjs";
import { OrderDTO, OrderType } from "../models/order/OrderDTO.mjs";
import { Order } from "../models/order/OrderSchema.mjs";

export const getOrders = async () => {
  const ordersFromDb = await Order.find();

  return ordersFromDb.map((ordersFromDb) => convertDbOrderToDto(ordersFromDb));
};

export const getOrder = async (id: string) => {
  return await Order.findOne({ orderId: +id });
};

export const createOrder = async (order: OrderType) => {
  const customer: CustomerDTO[] = await Customer.find({
    customerId: +order.customerId,
  });

  const newOrder: OrderDTO = {
    orderId: order.orderId,
    orderCreatedAt: order.orderCreatedAt,
    customer: customer,
    products: order.products,
  };

  const createdOrder = await Order.create(newOrder);

  return convertDbOrderToDto(createdOrder);
};
