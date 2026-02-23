import { Address } from "../address/Address.mjs";

export type CustomerDTO = {
  customerId: number;
  firstName: string;
  lastName: string;
  email: string;
  address: Address[];
  phoneNumber: string;
};
