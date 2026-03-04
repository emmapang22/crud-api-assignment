import express from "express";
import { OrderItemDTO } from "../models/orderItem/OrderItemDTO.mjs";
import {
  createOrderItem,
  deleteOrderItem,
  getOrderItem,
  getOrderItems,
  updateOrderItem,
} from "../controllers/orderItemController.mjs";

export const orderItemRouter = express.Router();

orderItemRouter.get("/", async (_, res) => {
  try {
    const orderItems: OrderItemDTO[] = await getOrderItems();

    if (!orderItems || orderItems.length === 0) {
      return res.status(404).json({ message: "No order items found" });
    }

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
      return res
        .status(404)
        .json({ message: "No order item found with id: " + id });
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

    if (!quantity && !product) {
      return res.status(400).json({
        message: "Body does not contain property quantity and/or products",
      });
    }

    const newOrderItem: OrderItemDTO = await createOrderItem(quantity, product);

    res.status(201).json(newOrderItem);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error });
  }
});

orderItemRouter.put("/:orderItemId", async (req, res) => {
  try {
    const { orderItemId } = req.params;
    const orderItem = req.body as OrderItemDTO;

    if (+orderItemId !== orderItem.orderItemId) {
      return res.status(400).json({
        message: "Order ID in the parameter and body must match",
      });
    }

    const foundOrderItem: OrderItemDTO = await updateOrderItem(orderItem);

    if (!foundOrderItem) {
      return res.status(400).json({ message: "Could not find the order item" });
    }

    res.status(200).json(foundOrderItem);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error });
  }
});

orderItemRouter.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const success = await deleteOrderItem(id);

    if (!success) {
      return res
        .status(400)
        .json({ message: "Cannot find the order item with id: " + id });
    }

    res.status(204).json();
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error });
  }
});
