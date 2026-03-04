import express from "express";
import { OrderDTO } from "../models/order/Order.mjs";
import {
  createOrder,
  deleteOrder,
  getOrder,
  getOrders,
  updateOrder,
} from "../controllers/orderController.mjs";

export const orderRouter = express.Router();

orderRouter.get("/", async (req, res) => {
  try {
    const { q, sort } = req.query;

    const orders: OrderDTO[] = await getOrders(q, sort);

    if (!orders || orders.length === 0) {
      return res.status(404).json({ message: "No orders found" });
    }

    res.status(200).json(orders);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error });
  }
});

orderRouter.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const foundOrder = await getOrder(id);

    if (!foundOrder) {
      return res.status(404).json({ message: "No order found with id: " + id });
    }

    res.status(200).json(foundOrder);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error });
  }
});

// create a new order with an existing customer
orderRouter.post("/:customer", async (req, res) => {
  try {
    const { customer } = req.params;
    const { products } = req.body;

    if (customer && products) {
      const newOrder: OrderDTO = await createOrder(customer, products);
      res.status(201).json(newOrder);
    } else {
      return res.status(400).json({
        message: "Body does not contain property customer and/or products",
      });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error });
  }
});

orderRouter.put("/:orderId", async (req, res) => {
  try {
    const { orderId } = req.params;
    const order = req.body as OrderDTO;

    if (+orderId !== order.orderId) {
      return res.status(400).json({
        message:
          "Order id and customer id needs to be in the url and the product items needs to be in body",
      });
    }

    const foundOrder: OrderDTO = await updateOrder(order);

    if (foundOrder) {
      return res.status(200).json(foundOrder);
    } else {
      res.status(404).json({ message: "Could not find the order to update" });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error });
  }
});

orderRouter.delete("/:orderId", async (req, res) => {
  try {
    const { orderId } = req.params;
    const success = await deleteOrder(orderId);

    if (success) {
      return res.status(204).json();
    } else {
      return res
        .status(404)
        .json({ message: "Could not find the order with id: " + orderId });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error });
  }
});
