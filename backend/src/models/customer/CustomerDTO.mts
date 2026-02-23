import { AddressDTO } from "../address/AddressDTO.mjs";

export type CustomerDTO = {
  customerId: number;
  firstName: string;
  lastName: string;
  email: string;
  address: AddressDTO[];
  phoneNumber: string;
};
