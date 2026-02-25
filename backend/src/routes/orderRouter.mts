import express from "express";
import { OrderDTO, OrderType } from "../models/order/OrderDTO.mjs";
import { createOrder, getOrders } from "../controllers/orderController.mjs";

export const orderRouter = express.Router();

orderRouter.get("/", async (_, res) => {
  try {
    const orders: OrderDTO[] = await getOrders();

    res.status(200).json(orders);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error });
  }
});

// create a new order with an existing customer
orderRouter.post("/:customerId", async (req, res) => {
  try {
    const { customerId } = req.params;
    const { products } = req.body;

    const orderId: number = Date.now();

    const time: number = new Date().getTime();
    const orderCreationDate: Date = new Date(time);
    // const orderCreationDate: number = Date.now();

    const order: OrderType = {
      orderId,
      orderCreationDate,
      customerId,
      products,
    };

    if (customerId && products) {
      const newOrder: OrderDTO = await createOrder(order);
      res.status(201).json(newOrder);
    } else {
      res.status(400).json({
        message: "Body does not contain property customer and/or products",
      });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json(error);
  }
});
