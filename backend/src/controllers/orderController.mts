import { CustomerDTO } from "../models/customer/CustomerDTO.mjs";
import { Customer } from "../models/customer/CustomerSchema.mjs";
import { convertDbOrderToDto } from "../models/order/convertDbOrderToDto.mjs";
import { OrderDTO } from "../models/order/OrderDTO.mjs";
import { Order } from "../models/order/OrderSchema.mjs";
import type QueryString from "qs";
import { OrderItemDTO } from "../models/orderItem/OrderItemDTO.mjs";

export const getOrders = async (
  q:
    | string
    | QueryString.ParsedQs
    | (string | QueryString.ParsedQs)[]
    | undefined,
  sort:
    | string
    | QueryString.ParsedQs
    | (string | QueryString.ParsedQs)[]
    | undefined,
) => {
  const ordersFromDb = await Order.find();

  let filteredOrders = [...ordersFromDb];

  // Sök order id
  if (q) {
    filteredOrders = filteredOrders.filter((o) =>
      o.orderId.toString().startsWith(q as string),
    );
  }

  // Ändra ordning utifrån order id
  if (sort) {
    if ((sort as string) === "asc") {
      filteredOrders.sort((a, b) => {
        if (a.orderId.toString() < b.orderId.toString()) return -1;
        if (b.orderId.toString() < a.orderId.toString()) return 1;
        return 0;
      });
    } else if ((sort as string) === "desc") {
      filteredOrders.sort((a, b) => {
        if (a.orderId.toString() < b.orderId.toString()) return 1;
        if (b.orderId.toString() < a.orderId.toString()) return -1;
        return 0;
      });
    }
  }

  return filteredOrders.map((ordersFromDb) =>
    convertDbOrderToDto(ordersFromDb),
  );
};

export const getOrder = async (id: string) => {
  return await Order.findOne({ orderId: +id });
};

export const createOrder = async (
  customer: string,
  orderItems: OrderItemDTO[],
) => {
  const theCustomer: CustomerDTO = (await Customer.findOne({
    customerId: +customer,
  })) as CustomerDTO;

  const orderId: number = Date.now();

  const time: number = new Date().getTime();
  const orderCreatedAt: Date = new Date(time);

  const newOrder: OrderDTO = {
    orderId: orderId,
    orderCreatedAt: orderCreatedAt,
    customer: theCustomer,
    products: orderItems,
  };

  const createdOrder = await Order.create(newOrder);

  return convertDbOrderToDto(createdOrder);
};

export const updateOrder = async (order: OrderDTO) => {
  await Order.findOneAndUpdate({ orderId: +order.orderId }, order);

  return order;
};

export const deleteOrder = async (orderId: string) => {
  const deletedOrder = await Order.findOneAndDelete({ orderId: +orderId });

  if (deletedOrder) {
    return true;
  }

  return false;
};
