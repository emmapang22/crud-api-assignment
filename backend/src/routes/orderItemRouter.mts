import express from "express";
import { OrderItemDTO } from "../models/orderItem/OrderItemDTO.mjs";
import {
  createOrderItem,
  getOrderItem,
  getOrderItems,
} from "../controllers/orderItemController.mjs";

export const orderItemRouter = express.Router();

orderItemRouter.get("/", async (_, res) => {
  try {
    const orderItems: OrderItemDTO[] = await getOrderItems();

    res.status(200).json(orderItems);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error });
  }
});

orderItemRouter.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const foundOrderItem = await getOrderItem(id);
    if (!foundOrderItem) {
      res.status(400).json({ message: "No order item found with id: " + id });
    }

    res.status(200).json(foundOrderItem);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error });
  }
});

orderItemRouter.post("/", async (req, res) => {
  try {
    const { quantity, product } = req.body;

    const orderItemId = Date.now();

    const orderItem: OrderItemDTO = {
      orderItemId,
      quantity,
      product,
    };

    if (quantity && product) {
      const newOrderItem: OrderItemDTO = await createOrderItem(orderItem);
      res.status(201).json(newOrderItem);
    } else {
      res.status(400).json({
        message: "Body does not contain property quantity and/or products",
      });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json(error);
  }
});
