import express from "express";
import { CustomerDTO } from "../models/customer/CustomerDTO.mjs";
import {
  createCustomer,
  deleteCustomer,
  getCustomer,
  getCustomers,
  updateCustomer,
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

customerRouter.get("/:customerId", async (req, res) => {
  try {
    const { customerId } = req.params;

    const foundCustomer = await getCustomer(customerId);

    if (customerId) {
      res.status(200).json(foundCustomer);
    } else {
      res.status(400).json({ message: "No customer with id: " + customerId });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json(error);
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

customerRouter.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { customerId, firstName, lastName, email, address, phoneNumber } =
      req.body;

    const customer: CustomerDTO = {
      customerId,
      firstName,
      lastName,
      email,
      address,
      phoneNumber,
    };

    if (+id !== customerId) {
      res.status(400).json({ message: "Parameter and body does not match" });
      return;
    }

    const foundCustomer = await updateCustomer(customer);

    if (foundCustomer) {
      res.status(200).json(foundCustomer);
    } else {
      res.status(404).json({ message: "Could not find the customer" });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json(error);
  }
});

customerRouter.delete("/:customerId", async (req, res) => {
  try {
    const { customerId } = req.params;
    const success = await deleteCustomer(customerId);

    if (success) {
      res.status(204).json();
    } else {
      res
        .status(400)
        .json({ message: "Cannot find customer with id: " + customerId });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error });
  }
});
