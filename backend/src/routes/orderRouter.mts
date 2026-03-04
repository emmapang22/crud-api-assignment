import express from "express";
import {
  OrderDTO,
  OrderType,
  OrderUpdateType,
} from "../models/order/Order.mjs";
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

    if (!orders) {
      res.status(404).json({ message: "No orders found" });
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
      res.status(404).json({ message: "No order found with id: " + id });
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

    const orderId: number = Date.now();

    const time: number = new Date().getTime();
    const orderCreatedAt: Date = new Date(time);

    const order: OrderType = {
      orderId,
      orderCreatedAt,
      customer,
      products,
    };

    if (customer && products) {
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

orderRouter.put("/:orderId/:customer", async (req, res) => {
  try {
    const { orderId, customer } = req.params;
    const { products } = req.body;

    if (!products && !orderId && !customer) {
      res.status(400).json({
        message:
          "Order id and customer id needs to be in the url and the product items needs to be in body",
      });
    }

    const order: OrderUpdateType = {
      orderId,
      customer,
      products,
    };

    const foundOrder: OrderDTO = await updateOrder(order);

    if (foundOrder) {
      return res.status(200).json(foundOrder);
    } else {
      res.status(400).json({ message: "Could not find the order" });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json(error);
  }
});

orderRouter.delete("/:orderId", async (req, res) => {
  try {
    const { orderId } = req.params;
    const success = await deleteOrder(orderId);

    if (success) {
      res.status(204).json();
    } else {
      res
        .status(404)
        .json({ message: "Could not find the order with id: " + orderId });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error });
  }
});
