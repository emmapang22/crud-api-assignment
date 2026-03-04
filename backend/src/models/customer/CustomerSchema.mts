import { model, Schema } from "mongoose";
import { addressSchema } from "../address/AddressSchema.mjs";

export const customerSchema = new Schema({
  customerId: { type: Number, required: true },
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: { type: String, required: true },
  address: { type: addressSchema, required: true },
  phoneNumber: { type: String, required: true },
});

export const Customer = model("customer", customerSchema);
