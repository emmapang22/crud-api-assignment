import express from "express";
import { OrderItemDTO, OrderItemType } from "../models/orderItem/OrderItem.mjs";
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
      res.status(404).json({ message: "No order items found" });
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
      res.status(404).json({ message: "No order item found with id: " + id });
    }

    res.status(200).json(foundOrderItem);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error });
  }
});

orderItemRouter.post("/:quantity/:product", async (req, res) => {
  try {
    const { quantity, product } = req.params;

    const orderItemId = Date.now();

    const orderItem: OrderItemType = {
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

orderItemRouter.put(
  "/:orderItemIdParam/:quantity/:product",
  async (req, res) => {
    try {
      const { orderItemIdParam, quantity, product } = req.params;

      if (!orderItemIdParam && !quantity && !product) {
        res.status(400).json({
          message:
            "Parameter does not include order item id, product quantity or the product id",
        });
        return;
      }

      const orderItemId: number = +orderItemIdParam;

      const orderItem: OrderItemType = {
        orderItemId,
        quantity,
        product,
      };

      const foundOrderItem: OrderItemDTO = await updateOrderItem(orderItem);

      if (foundOrderItem) {
        return res.status(200).json(foundOrderItem);
      } else {
        res.status(400).json({ message: "Could not find the product" });
      }
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: error });
    }
  },
);

orderItemRouter.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const success = await deleteOrderItem(id);

    if (success) {
      res.status(204).json();
    } else {
      res
        .status(400)
        .json({ message: "Cannot find the order item with id: " + id });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error });
  }
});
