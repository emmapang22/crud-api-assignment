import { CustomerDTO } from "../models/customer/CustomerDTO.mjs";
import { Customer } from "../models/customer/CustomerSchema.mjs";
import { convertDbOrderToDto } from "../models/order/convertDbOrderToDto.mjs";
import {
  OrderDTO,
  OrderType,
  OrderUpdateType,
} from "../models/order/Order.mjs";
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
    customerId: +order.customer,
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

export const updateOrder = async (order: OrderUpdateType) => {
  const theOrder: OrderDTO = (await Order.findOne({
    orderId: +order.orderId,
  })) as OrderDTO;

  if (!theOrder) {
    throw new Error("Cannot find the order");
  }

  const theCustomer: CustomerDTO[] = await Customer.find({
    customerId: +order.customer,
  });

  const newOrder: OrderDTO = {
    orderId: +order.orderId,
    orderCreatedAt: theOrder.orderCreatedAt,
    customer: theCustomer,
    products: order.products,
  };

  await Order.findOneAndUpdate({ orderId: +order.orderId }, newOrder);

  return newOrder;
};

export const deleteOrder = async (orderId: string) => {
  const deletedOrder = await Order.findOneAndDelete({ orderId: +orderId });

  if (deletedOrder) {
    return true;
  }

  return false;
};
