import express from "express";
import { OrderDTO } from "../models/order/OrderDTO.mjs";
import { getOrders } from "../controllers/orderController.mjs";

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
