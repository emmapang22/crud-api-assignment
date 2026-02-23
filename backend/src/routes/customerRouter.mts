import express from "express";
import { CustomerDTO } from "../models/customer/CustomerDTO.mjs";
import {
  createCustomer,
  getCustomers,
} from "../controllers/customerController.mjs";

export const customerRouter = express.Router();

customerRouter.get("/", async (_, res) => {
  try {
    const customers: CustomerDTO[] = await getCustomers();

    res.status(200).json(customers);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error });
  }
});

customerRouter.post("/", async (req, res) => {
  try {
    const { firstName, lastName, email, address, phoneNumber } = req.body;

    const customerId: number = Date.now();

    const customer: CustomerDTO = {
      customerId,
      firstName,
      lastName,
      email,
      address,
      phoneNumber,
    };

    if (firstName && lastName && email && address && phoneNumber) {
      const newCustomer: CustomerDTO = await createCustomer(customer);

      res.status(201).json(newCustomer);
    } else {
      res.status(400).json({
        message:
          "Body does not contain property first name, last name, email, address, phone number",
      });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json(error);
  }
});
