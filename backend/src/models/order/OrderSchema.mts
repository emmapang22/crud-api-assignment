import { model, Schema } from "mongoose";
import { customerSchema } from "../customer/CustomerSchema.mjs";
import { orderItemSchema } from "../orderItem/OrderItemSchema.mjs";

export const orderSchema = new Schema({
  orderId: { type: Number, required: true },
  orderCreatedAt: { type: Date, required: true },
  customer: { type: customerSchema, required: true },
  products: [orderItemSchema],
});

export const Order = model("order", orderSchema);
