import { model, Schema } from "mongoose";
import { productSchema } from "../product/ProductSchema.mjs";

export const orderItemSchema = new Schema({
  orderItemId: { type: Number, required: true },
  quantity: { type: Number, required: true },
  product: [productSchema],
});

export const OrderItem = model("orderItem", orderItemSchema);
