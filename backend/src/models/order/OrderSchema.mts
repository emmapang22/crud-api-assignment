import { model, Schema } from "mongoose";
import { customerSchema } from "../customer/CustomerSchema.mjs";
import { productSchema } from "../product/ProductSchema.mjs";

export const orderSchema = new Schema({
  orderId: { type: Number, required: true },
  orderPlacedDate: { type: Number, required: true },
  customer: [customerSchema],
  products: [productSchema],
});

export const Order = model("order", orderSchema);
