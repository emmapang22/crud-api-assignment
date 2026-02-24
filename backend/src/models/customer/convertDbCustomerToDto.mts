import { InferSchemaType } from "mongoose";
import { customerSchema } from "./CustomerSchema.mjs";
import { CustomerDTO } from "./CustomerDTO.mjs";

type CustomerFromDb = InferSchemaType<typeof customerSchema>;

export const convertDbCustomerToDto = (
  customer: CustomerFromDb,
): CustomerDTO => {
  return {
    customerId: customer.customerId,
    firstName: customer.firstName,
    lastName: customer.lastName,
    email: customer.email,
    address: customer.address,
    phoneNumber: customer.phoneNumber,
  } satisfies CustomerDTO;
};
