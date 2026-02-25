import { Customer } from "../models/customer/CustomerSchema.mjs";
import { convertDbOrderToDto } from "../models/order/convertDbOrderToDto.mjs";
import { OrderDTO, OrderType } from "../models/order/OrderDTO.mjs";
import { Order } from "../models/order/OrderSchema.mjs";

export const getOrders = async () => {
  const ordersFromDb = await Order.find();

  return ordersFromDb.map((ordersFromDb) => convertDbOrderToDto(ordersFromDb));
};

export const createOrder = async (order: OrderType) => {
  const customer = await Customer.findOne({ customerId: +order.customerId });

  const newOrder = {
    orderId: order.orderId,
    orderCreationDate: order.orderCreationDate,
    customer: [customer],
    products: order.products,
  };

  const createdOrder = await Order.create(newOrder);

  return convertDbOrderToDto(createdOrder);
};
