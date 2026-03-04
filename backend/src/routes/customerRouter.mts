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

    if (!customers) {
      return res.status(404).json({ message: "No customers found" });
    }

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

    if (foundCustomer) {
      res.status(200).json(foundCustomer);
    } else {
      return res
        .status(404)
        .json({ message: "No customer with id: " + customerId });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error });
  }
});

customerRouter.post("/", async (req, res) => {
  try {
    const customer = req.body as CustomerDTO;

    if (customer) {
      const newCustomer: CustomerDTO = await createCustomer(customer);

      res.status(201).json(newCustomer);
    } else {
      return res.status(400).json({
        message:
          "Body does not contain property first name, last name, email, address, phone number",
      });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error });
  }
});

customerRouter.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const customer = req.body as CustomerDTO;

    if (+id !== customer.customerId) {
      return res
        .status(400)
        .json({ message: "Parameter and body does not match" });
    }

    const foundCustomer = await updateCustomer(customer);

    if (foundCustomer) {
      res.status(200).json(foundCustomer);
    } else {
      return res.status(404).json({ message: "Could not find the customer" });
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
      return res
        .status(404)
        .json({ message: "Cannot find customer with id: " + customerId });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error });
  }
});
