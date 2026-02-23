import { Schema } from "mongoose";

export const addressSchema = new Schema({
  street: { type: String, required: true },
  zip: { type: String, required: true, maxlength: 5 },
  city: { type: String, required: true },
});
