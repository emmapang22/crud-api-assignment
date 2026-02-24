import { convertDbCustomerToDto } from "../models/customer/convertDbCustomerToDto.mjs";
import { CustomerDTO } from "../models/customer/CustomerDTO.mjs";
import { Customer } from "../models/customer/CustomerSchema.mjs";

export const getCustomers = async () => {
  const customersFromDb = await Customer.find();

  return customersFromDb.map((customerFromDb) =>
    convertDbCustomerToDto(customerFromDb),
  );
};

export const getCustomer = async (customerId: string) => {
  return await Customer.findOne({ customerId: +customerId });
};

export const createCustomer = async (customer: CustomerDTO) => {
  const newCustomer = {
    customerId: customer.customerId,
    firstName: customer.firstName,
    lastName: customer.lastName,
    email: customer.email,
    address: customer.address,
    phoneNumber: customer.phoneNumber,
  } satisfies CustomerDTO;

  const createdCustomer = await Customer.create(newCustomer);

  return convertDbCustomerToDto(createdCustomer);
};

export const updateCustomer = async (customer: CustomerDTO) => {
  await Customer.findOneAndUpdate(
    { customerId: customer.customerId },
    customer,
  );

  return customer;
};

export const deleteCustomer = async (customerId: string) => {
  const deletedCustomer = await Customer.findOneAndDelete({
    customerId: +customerId,
  });

  if (deletedCustomer) return true;

  return false;
};
